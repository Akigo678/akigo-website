import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { after } from "next/server";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/server/firebase-admin";
import { WEBSITE_QUOTE_CLAIMS, prepareWebsiteQuoteLink, quoteMailbox, quoteMailEnabled, deliverQuoteMail } from "@/lib/server/websiteQuoteLink";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const path = "/long-distance-quote/link";
const origins = new Set([
  "https://akigo.org", "https://www.akigo.org",
  "https://akigo-website--akigo-9ad3b.us-east4.hosted.app",
]);
const headers = {
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
};
const enabled = () => process.env.AKIGO_WEBSITE_QUOTE_LINK_ENABLED === "1";
const disabled = () => new Response(null, {status:303,headers:{...headers,Location:"/long-distance-quote"}});
const digest = (value: string) => createHash("sha256").update(value).digest("hex");
type Row = Record<string,unknown>;
const hour = 3_600_000;
const day = 24 * hour;
const maxBytes = 2048;

function futureTrip(row: Row, now: number) {
  const date = row.departureDate, time = row.departureTime;
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      typeof time !== "string" || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) return false;
  const local = date + "T" + time;
  const wallClock = Date.parse(local + ":00Z");
  if (!Number.isFinite(wallClock) || new Date(wallClock).toISOString().slice(0,16) !== local) return false;
  // No geocoding for recovery. For an unprepared trip reject dates outside
  // any plausible US pickup window. Admin validates the actual local time.
  return wallClock + 11 * hour > now && wallClock - 10 * hour <= now + 90 * day;
}

function eligible(row: Row, reference: string, now: number) {
  return row.referenceId === reference && row.source === "long_distance_quote_page" &&
    row.privacyConsent === true && row.tripType === "one_way" && row.status === "new" &&
    row.quoteApproved === false && row.quoteAmountMinor == null &&
    row.linkedRiderUid == null && row.riderAccountLinkedAtMs == null &&
    row.bookingId == null && row.paymentIntentId == null && row.returnDate == null && row.returnTime == null &&
    Number.isSafeInteger(row.passengers) && Number(row.passengers) >= 1 && Number(row.passengers) <= 16 &&
    typeof row.pickup === "string" && row.pickup.trim().length >= 5 &&
    typeof row.destination === "string" && row.destination.trim().length >= 5 &&
    row.pickup.trim().toLowerCase() !== row.destination.trim().toLowerCase() && futureTrip(row, now);
}

function unassigned(row: Row, quote: Row | undefined, id: string, canonical: string, now: number) {
  if (row.promotedQuoteId == null) {
    return row.reviewStatus === "unreviewed" && row.promotedAtMs == null && !quote;
  }
  if (row.promotedQuoteId !== canonical || row.reviewStatus !== "prepared" || !quote ||
      quote.websiteSource !== true || quote.websiteAwaitingLink !== true ||
      quote.websiteInquiryId !== id || quote.websiteReference !== row.referenceId ||
      quote.riderId !== null || quote.websiteLinkedAtMs != null || quote.bookingId != null || quote.paymentIntentId != null ||
      quote.checkoutTestOnly === true || !Number.isSafeInteger(quote.requestedPickupMs) ||
      Number(quote.requestedPickupMs) <= now) return false;
  if (quote.status === "pending") {
    return Number.isSafeInteger(quote.createdAtMs) && Number(quote.createdAtMs) <= now &&
      Number(quote.createdAtMs) + 7 * day > now;
  }
  return quote.status === "approved" && quote.bookingTermsVersion === 1 &&
    Number.isSafeInteger(quote.expiresAtMs) && Number(quote.expiresAtMs) > now;
}

function replaceable(claim: Row | undefined, now: number) {
  return !claim || (claim.redeemedByUid === undefined && claim.redeemedAtMs === undefined &&
    claim.formatVersion === 1 && typeof claim.proofHash === "string" && /^[0-9a-f]{64}$/.test(claim.proofHash) &&
    Number.isSafeInteger(claim.createdAtMs) && Number.isSafeInteger(claim.expiresAtMs) &&
    Number(claim.expiresAtMs) - Number(claim.createdAtMs) === day &&
    now - Number(claim.createdAtMs) >= 120_000);
}

function allowance(row: Row | undefined, now: number, maximum: number) {
  const start = row?.windowStartedAt;
  const active = start instanceof Timestamp && now - start.toMillis() < hour;
  const count = active ? row?.count : 0;
  if (typeof count !== "number" || !Number.isSafeInteger(count) || count < 0 || count >= maximum) return null;
  return {windowStartedAt:active ? start : Timestamp.fromMillis(now), count:count + 1,
    updatedAt:FieldValue.serverTimestamp(), purgeAt:new Date(now + 2 * hour)};
}

async function reissue(reference: string, entered: string, source: string) {
  if (!enabled() || !quoteMailEnabled()) return;
  const db = getAdminDb();
  const limits = db.collection("websiteRateLimits");
  // Recovery uses its own counters. A form submission must not reveal
  // whether a recovery attempt matched by changing its own rate limit.
  const client = limits.doc("quote_recovery_client_" + digest(source));
  const allowed = await db.runTransaction(async tx => {
    const data = allowance((await tx.get(client)).data(), Date.now(), 20);
    if (!data) return false;
    tx.set(client, data);
    return true;
  });
  if (!allowed) return;
  const requests = db.collection("websiteLongDistanceQuotes").where("referenceId","==",reference).limit(2);
  const delivery = await db.runTransaction(async tx => {
    const matches = await tx.get(requests);
    if (matches.size !== 1) return null;
    const inquiry = matches.docs[0];
    if (!inquiry || !/^[a-zA-Z0-9]{20}$/.test(inquiry.id)) return null;
    const row = inquiry.data(), address = quoteMailbox(row.email);
    if (!address || address !== entered || !eligible(row,reference,Date.now())) return null;
    const canonical = digest("website-quote:v1:" + inquiry.id);
    const quote = db.collection("longDistanceQuoteRequests").doc(canonical);
    const claim = db.collection(WEBSITE_QUOTE_CLAIMS).doc(inquiry.id);
    const inbox = limits.doc("quote_recovery_recipient_" + digest(address));
    const [prepared, prior, sent] = await Promise.all([tx.get(quote),tx.get(claim),tx.get(inbox)]);
    const now = Date.now(), quota = allowance(sent.data(), now, 3);
    const previous = prior.data();
    if (!quota || !unassigned(row,prepared.data(),inquiry.id,canonical,now) || !replaceable(previous,now)) return null;
    const next = prepareWebsiteQuoteLink(inquiry.id, now);
    tx.set(claim, next.record);
    tx.set(inbox, quota);
    return {address,code:next.code,hash:next.record.proofHash,claim,previous};
  });
  if (!delivery) return;
  // Deliver once after commit, even if Firestore retries the transaction.
  try {
    await deliverQuoteMail("recovery", delivery.address, reference, delivery.code);
  } catch {
    console.error("WEBSITE_QUOTE_RECOVERY_EMAIL_FAILED");
    // Restore a prior live proof only if no newer issue or redemption won.
    const old = delivery.previous;
    if (old && Number(old.expiresAtMs) > Date.now()) {
      await db.runTransaction(async tx => {
        const latest = (await tx.get(delivery.claim)).data();
        if (latest?.proofHash === delivery.hash && latest?.redeemedAtMs === undefined &&
            latest?.redeemedByUid === undefined) tx.set(delivery.claim, old);
      });
    }
  }
}

async function readForm(request: Request) {
  const type = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  const site = request.headers.get("sec-fetch-site");
  if (type !== "application/x-www-form-urlencoded" || !origins.has(request.headers.get("origin") || "") ||
      (site && site !== "same-origin") || !request.body ||
      Number(request.headers.get("content-length") || 0) > maxBytes) return null;
  const reader = request.body.getReader();
  const bytes = new Uint8Array(maxBytes);
  let offset = 0;
  try {
    for (;;) {
      const next = await reader.read();
      if (next.done) break;
      if (offset + next.value.length > maxBytes) { await reader.cancel(); return null; }
      bytes.set(next.value,offset);
      offset += next.value.length;
    }
  } finally { reader.releaseLock(); }
  const fields = new URLSearchParams(new TextDecoder("utf-8",{fatal:true}).decode(bytes.subarray(0,offset)));
  if (fields.getAll("reference").length !== 1 || fields.getAll("email").length !== 1) return null;
  let unknown = false;
  fields.forEach((_, name) => { if (name !== "reference" && name !== "email") unknown = true; });
  const reference = (fields.get("reference") || "").trim().toUpperCase();
  const address = quoteMailbox(fields.get("email"));
  return !unknown && /^AKG-QUOTE-\d{8}-[A-F0-9]{8}$/.test(reference) && address ? {reference,address} : null;
}

export async function POST(request: Request) {
  if (!enabled()) return disabled();
  try {
    const form = await readForm(request);
    if (form) {
      const first = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "";
      const source = isIP(first) ? first : "unavailable";
      // Keep match, eligibility, rate limits and email-provider latency out
      // of the response. Never return the address, claim, or reference.
      after(async () => {
        try { await reissue(form.reference, form.address, source); }
        catch { console.error("WEBSITE_QUOTE_RECOVERY_UNAVAILABLE"); }
      });
    }
  } catch { console.error("WEBSITE_QUOTE_RECOVERY_REQUEST_FAILED"); }
  return new Response(null,{status:303,headers:{...headers,Location:path+"?requested=1"}});
}

// A standalone page. Codes never appear in links, analytics, logs or HTML.
export function GET(request: Request) {
  if (!enabled()) return disabled();
  const sent = new URL(request.url).searchParams.get("requested") === "1";
  const notice = sent ? `<p role="status" class="notice">If your details match an eligible request, we’ll send a code to the email on file. Check your spam folder and allow a few minutes before trying again.</p>` : "";
  return new Response(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Link your quote | AkiGO Rider</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#080c08;color:#f9faf7;font:1rem/1.55 system-ui,sans-serif;padding:clamp(1rem,4vw,3rem)}
main{max-width:64rem;margin:3vh auto}header{margin-bottom:2rem}header a{font-size:1.5rem;letter-spacing:-.06em;text-decoration:none;font-weight:800;color:white}
span{color:#99ed05}h1,h2{line-height:1.13;letter-spacing:-.04em;margin:.35em 0}h1{font-size:clamp(2.1rem,6vw,3.75rem)}h2{font-size:1.5rem}
p,li{color:#c6cec3}strong{color:#f9faf7}a{color:#c4f984}ol{padding-left:1.4em}li{margin-bottom:.8em;padding-left:.25em}li::marker{color:#99ed05;font-weight:700}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,23rem),1fr));gap:1.1rem}
section,.notice{background:#131812;border:1px solid #363e33;border-radius:1.25rem;padding:clamp(1rem,3vw,2rem)}
.notice{background:#1c2e13;border-color:#769353;color:#e1fac0;padding:1.2rem}
label{display:block;font-weight:650;margin:1rem 0 .4rem}input,button,.action{border-radius:.7rem;font:inherit;padding:.75rem .95rem}
input{display:block;width:100%;background:#090c08;color:white;border:1px solid #6f7c66}
button,.action{display:inline-block;border:0;background:#99ed05;color:#11180a;text-decoration:none;font-weight:750;cursor:pointer}
button{width:100%;margin-top:1.25em}.action{margin:0 .7em .7em 0}
:focus-visible{outline:2px solid white;outline-offset:4px}
footer{font-size:.95rem;margin-top:1.5rem}
</style></head>
<body><main><header><a href="/">Aki<span>GO</span></a>
<h1>Link your website quote</h1><p>Track your request in AkiGO Rider. Once AkiGO approves a fare, you can review it and book in the app.</p></header>
${notice}
<div class="grid"><section><h2>Have a code?</h2><ol>
<li>Copy the full <strong>quote link code</strong> from your latest AkiGO email.</li>
<li>Sign in to AkiGO Rider and verify the email address you used for the quote.</li>
<li>Open <strong>Rides → My Quotes → Link a website quote</strong>. Paste your code and tap <strong>Link request</strong>.</li>
<li>When a fare is approved, select <strong>Book ride</strong> and complete checkout to confirm the trip.</li>
</ol><a class="action" href="akigo:///my-long-distance-quotes">Open AkiGO Rider</a>
<a href="/ride">Get the Rider app</a></section>
<section><h2>Need a code?</h2>
<p>If you never received a code or yours expired, enter your original one-way quote details. Only the latest code works for 24 hours.</p>
<form action="/long-distance-quote/link" method="post">
<label for="ref">Quote reference</label><input id="ref" name="reference" required maxlength="27" autocomplete="off" spellcheck="false" autocapitalize="characters" placeholder="AKG-QUOTE-YYYYMMDD-XXXXXXXX" pattern="[Aa][Kk][Gg]-[Qq][Uu][Oo][Tt][Ee]-[0-9]{8}-[0-9A-Fa-f]{8}">
<label for="email">Email used for the request</label><input id="email" type="email" name="email" autocomplete="email" maxlength="254" required>
<button type="submit">Email me a code</button></form></section></div>
<footer><p>Keep your code private. If you need help, <a href="/contact">contact AkiGO support</a> and share your quote reference only.</p></footer>
</main></body></html>`, {headers:{...headers,"Content-Type":"text/html; charset=utf-8"}});
}
