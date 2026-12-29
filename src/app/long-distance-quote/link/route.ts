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
  const intro = sent ?
    `<div role="status" class="notice"><h2><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></svg> Check your inbox</h2><p>If your details match an eligible request, we’ll email you a code. Allow a few minutes and check your spam folder.</p></div>` :
    `<h2>Use your link code</h2>`;
  return new Response(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Link your website quote | AkiGO Rider</title>
<style>
:root{color-scheme:dark;--lime:#a7f30e;--ink:#f7f9f7;--muted:#b2bbb6;--border:#303633;--bg:#090d0c;--max:1176px;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Inter","Segoe UI",Arial,sans-serif}
*{box-sizing:border-box}
body{display:flex;flex-direction:column;background:radial-gradient(ellipse at 19% 60%,#111c15 0,transparent 49%),var(--bg);color:var(--ink);margin:0;min-height:100vh;min-height:100svh;-webkit-font-smoothing:antialiased}
h1,h2,p,ol,fieldset,legend{padding:0;margin:0;border:0}
a{color:inherit;text-decoration:none}
a,summary,button,.switch label{-webkit-tap-highlight-color:transparent;transition:background .15s,color .15s,box-shadow .15s}
button,summary,.switch label{cursor:pointer}
a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid var(--ink);outline-offset:5px;border-radius:8px}
.sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}
.ico{width:1.25rem;height:1.25rem;flex-shrink:0;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round;fill:none}
.wrap{width:min(var(--max),88%);margin:0 auto}
header{border-bottom:1px solid #ffffff18}
nav,nav a,footer,footer>span,footer a,.category,.switch label,summary,.primary,.hint{display:flex;align-items:center}
nav{height:86px;gap:32px}
nav a{gap:9px;font-size:15px;font-weight:600}
.logo{display:inline-block;font-size:34px;font-weight:850;line-height:1;letter-spacing:-.075em;margin-right:auto;-webkit-text-stroke:.6px}
.logo span,em,.category{color:var(--lime)}
.help{color:#e3e9e4}
.help:hover,.app:hover,footer a:hover{color:var(--lime)}
.app{border:1px solid #454a45;border-radius:999px;padding:11px 19px}
.app .ico,footer .ico{width:17px;height:17px;stroke-width:2}
main.wrap{flex:1;display:grid;grid-template-columns:minmax(0,1fr) minmax(447px,44%);gap:6%;align-items:center;padding:clamp(42px,7vh,96px) 0}
.intro{position:relative;min-width:0}
.category{gap:10px;font-weight:700;font-size:12px;letter-spacing:.16em;text-transform:uppercase;margin-bottom:21px}
.category .ico{width:22px;height:22px;stroke-width:2}
h1{font-size:clamp(52px,5.84vw,80px);font-weight:730;line-height:1.01;letter-spacing:-.062em;text-wrap:balance}
.line{display:block}
em{font-style:normal}
.lead{font-size:clamp(17px,1.45vw,20px);line-height:1.55;letter-spacing:-.014em;color:#c1c9c3;max-width:485px;margin-top:22px;text-wrap:pretty}
.scene{display:block;width:120%;height:auto;margin:9px 0 -22px -12%;overflow:visible;pointer-events:none}
.card{border:1px solid #333935;border-radius:28px;background:linear-gradient(135deg,#181d1a,#131615);padding:clamp(25px,2.8vw,40px);box-shadow:inset 0 1px 0 #ffffff05,0 28px 65px #0004;position:relative;min-width:0}
fieldset{min-width:0;position:relative}
.switch{display:flex;background:#0a0e0c;border-radius:15px;gap:4px;padding:5px;border:1px solid #2a302c}
.switch label{color:#aab4ad;flex:1;justify-content:center;gap:9px;border-radius:10px;min-height:46px;letter-spacing:-.012em;font-size:15px;font-weight:600}
.switch label:hover{background:#1b201c;color:white}
#need:checked~.switch label[for=need],#have:checked~.switch label[for=have]{color:white;background:#2a302d;box-shadow:inset 0 0 0 1px #ffffff0d,0 2px 4px #0003}
#need:checked~.switch label[for=need] .ico,#have:checked~.switch label[for=have] .ico{color:var(--lime)}
#need:focus-visible~.switch label[for=need],#have:focus-visible~.switch label[for=have]{outline:2px solid var(--lime);outline-offset:1px}
#need:checked~.use,#have:checked~.request{display:none}
.pane{padding-top:32px}
h2{font-size:clamp(29px,2.45vw,34px);line-height:1.18;letter-spacing:-.044em}
.pane>p:not(.hint){font-size:16px;line-height:1.5;color:var(--muted);margin-top:9px;letter-spacing:-.01em}
form{margin-top:28px}
.field{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:baseline;position:relative;gap:9px}
.field+.field{margin-top:22px}
.field label{font-size:15px;font-weight:600}
summary{list-style:none;font-size:13px;color:var(--lime);gap:4px;font-weight:550}
summary::-webkit-details-marker{display:none}
summary:hover,.hint a:hover{text-decoration:underline}
summary .ico{width:15px;height:15px;stroke-width:2.1}
details{grid-column:1/-1;grid-row:2}details p{overflow-wrap:anywhere}
details:not([open]){position:absolute;right:0;grid-row:1;top:2px}
details[open] summary{position:absolute;right:0;top:2px}
details[open] .ico{transform:rotate(180deg)}
details p{font-size:14px;color:#cbd5ce;padding:12px 14px;background:#232b25;border-radius:10px}
details p b{font-weight:600;color:#e4eee6}
.control{grid-column:1/-1;min-width:0;position:relative}
.control .ico{position:absolute;left:17px;top:50%;transform:translateY(-50%);color:#a2aca5;pointer-events:none}
input:not(.mode){appearance:none;display:block;width:100%;height:56px;color:#fafaf9;background:#0c100e;border:1px solid #444e47;border-radius:12px;font:inherit;font-size:16px;padding:0 15px 0 49px;outline:none}
input:not(.mode):hover{border-color:#7a897e}
input:not(.mode):focus{border-color:var(--lime);box-shadow:0 0 0 3px #a7f30e1c}
input:user-invalid:not(:focus){border-color:#ff977d}
.control:focus-within .ico{color:var(--lime)}
input::placeholder{opacity:1;color:#959f99}
#ref::placeholder{font-size:14px;letter-spacing:.014em}
.primary{gap:12px;justify-content:center;font:inherit;font-size:17px;font-weight:700;color:#101707;background:var(--lime);border:0;border-radius:12px;width:100%;min-height:58px;letter-spacing:-.015em;margin-top:28px}
.primary:hover{background:#bcff3b;box-shadow:0 4px 20px #a5fc0612}
.primary:active{background:#95dc00}
.primary .ico{stroke-width:2.4}
.hint{gap:8px;justify-content:center;font-size:14px;line-height:1.5;color:#aeb8b1;margin-top:19px}
.hint .ico{width:16px;height:16px}
.hint a{font-weight:600;color:var(--lime)}
ol{list-style:none;counter-reset:steps;display:grid;gap:19px;margin-top:24px}
li{display:flex;align-items:flex-start;color:#c7d0ca;font-size:16px;gap:14px;line-height:1.55}
li::before{counter-increment:steps;content:counter(steps);font-size:14px;line-height:28px;font-weight:700;background:#26341d;color:var(--lime);text-align:center;border-radius:50%;min-width:28px}
b{color:var(--ink);font-weight:600}
.notice{color:#deeada;padding:16px;border-radius:14px;background:#202e1d;border:1px solid #425938}
.notice h2{display:flex;align-items:center;gap:10px;font-size:23px;color:var(--ink)}
.notice .ico{color:var(--lime)}
.notice p{margin-top:8px;font-size:15px}
footer{padding:25px 0 29px;justify-content:space-between;gap:26px;border-top:1px solid #ffffff1c;font-size:14px;color:#9ea9a2}
footer>span,footer a{gap:9px}
footer a{color:#dbe2dc;font-weight:600;white-space:nowrap}
footer a .ico{color:var(--lime)}
@media(max-width:1120px){
.wrap{width:91%}main.wrap{gap:4%;grid-template-columns:minmax(0,1fr) minmax(414px,46%)}
.scene{width:115%;margin-left:-9%;margin-top:22px}
.card{padding:27px}.pane>p:not(.hint){font-size:15px}.hint{font-size:13px}
h1{font-size:5.65vw}.lead{font-size:17px}
}
@media(max-width:899px){
body{background:radial-gradient(ellipse at top,#152116 0,transparent 53%),var(--bg)}
.wrap{width:91%;max-width:680px}nav{height:72px}
main.wrap{display:flex;flex-direction:column;gap:28px;padding:40px 0;justify-content:center}
.intro,.card{width:100%;max-width:540px}
.intro{display:grid;grid-template-columns:minmax(0,54%) minmax(0,46%);align-items:center}.category{grid-column:1;grid-row:1;align-self:end;font-size:11px;letter-spacing:.125em;margin-bottom:13px;gap:7px}
h1{grid-column:1;grid-row:2;align-self:start;line-height:1.04}.lead{grid-column:1/-1;grid-row:3;font-size:17px}
.scene{grid-row:1/3;grid-column:2;width:113%;margin:0 0 0 -9%}
h1{font-size:41px}.lead{margin-top:19px;max-width:510px}.card{padding:32px}
footer{font-size:13px;padding:22px 0;gap:12px}
footer>span{align-items:flex-start}
}
@media(max-width:640px){
.wrap{width:calc(100% - 36px)}nav{gap:17px;height:68px}
.logo{font-size:28px}.app{font-size:13px;padding:9px 13px;gap:6px}.help span{position:absolute;clip-path:inset(50%);width:1px;overflow:hidden}
.help{min-width:32px;min-height:44px;justify-content:center}.app .ico{width:15px;height:15px}
main.wrap{padding:27px 0;gap:23px}
.scene{width:108%;max-width:250px;margin-left:-5%}
h1{font-size:clamp(26px,7.55vw,41px);line-height:1.05;letter-spacing:-.06em}
.category{font-size:10px;letter-spacing:.12em;margin-bottom:11px}.category .ico{width:17px;height:17px}
.lead{font-size:15px;margin-top:14px;line-height:1.45}
.card{padding:20px;border-radius:21px}.pane{padding-top:24px}
.switch{padding:4px;gap:2px;border-radius:13px}.switch label{gap:7px;font-size:14px;min-height:44px}
.switch .ico{width:17px;height:17px}
h2{font-size:27px}.pane>p:not(.hint){margin-top:6px;font-size:15px}
form{margin-top:22px}.field+.field{margin-top:17px}.field{gap:7px}
.field label{font-size:14px}summary{font-size:12px}
input:not(.mode){height:52px;padding-left:40px;padding-right:8px}
.control .ico{width:18px;left:13px}#ref::placeholder{font-size:clamp(10.5px,3.25vw,14px);letter-spacing:0}
.primary{font-size:16px;min-height:54px;margin-top:22px}
.hint{font-size:13px;margin-top:15px}.request .hint{align-items:flex-start}.hint .ico{margin-top:2px}
li{font-size:15px;gap:12px}
footer{flex-direction:column-reverse;align-items:flex-start;gap:18px}footer a{font-size:14px}
}
@media(max-width:375px){
h1{font-size:7.25vw}.scene{align-self:end;margin-bottom:3px}
.card{padding:16px}.switch label{font-size:13px;gap:5px}.switch .ico{display:none}
nav{gap:8px}.hint{font-size:12px}.app{padding:9px 10px}
}
@media(max-width:340px){
.category{letter-spacing:.05em;font-size:9px}.category .ico{width:14px}
#ref::placeholder{letter-spacing:-.02em}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
@media(forced-colors:active){#need:checked~.switch label[for=need],#have:checked~.switch label[for=have]{outline:2px solid SelectedItem}.primary{border:2px solid ButtonText}.scene{visibility:hidden}}

</style>
</head>
<body data-page="quote-link-v2">
<header>
  <nav class="wrap" aria-label="AkiGO Rider">
    <a class="logo" href="/" aria-label="AkiGO home">Aki<span>GO</span></a>
    <a class="help" href="/contact"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9.6"/><path d="M9.3 9a2.8 2.8 0 0 1 5.56.43c0 2.23-2.86 2.24-2.86 4.14M12 16.9v.15"/></svg><span>Get help</span></a>
    <a class="app" href="/ride">Get the Rider app <svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M6 5h13v13"/></svg></a>
  </nav>
</header>
<main class="wrap">
  <div class="intro">
    <p class="category"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="5" cy="18" r="2.6"/><circle cx="19" cy="6" r="2.6"/><path d="M8 18h10a3 3 0 0 0 0-6H6a3 3 0 0 1 0-6h10"/></svg> Long-distance rides</p>
    <h1>Link your <span class="line">website <em>quote</em></span></h1>
    <p class="lead">Track your request, review your fare and book your ride in the AkiGO Rider app.</p>
    <svg viewBox="0 0 760 360" xmlns="http://www.w3.org/2000/svg" class="scene" fill="none" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="glass" x1="0" y1="1" x2="1" y2=".18"><stop stop-color="#142022"/><stop offset=".55" stop-color="#304144"/><stop offset=".56" stop-color="#203033"/><stop offset=".84" stop-color="#142022"/><stop offset=".85" stop-color="#233233"/><stop offset="1" stop-color="#3f5455"/></linearGradient>
<linearGradient id="body" x1=".15" y1="0" x2=".05" y2="1"><stop stop-color="#eef2ef"/><stop offset=".39" stop-color="#fdfefd"/><stop offset=".5" stop-color="#ebefef"/><stop offset=".77" stop-color="#c6cfcf"/><stop offset="1" stop-color="#94a4a6"/></linearGradient>
<linearGradient id="front" x1=".34" y1="0" x2=".65" y2=".92"><stop stop-color="#f4f8f7"/><stop offset=".57" stop-color="#dee6e7"/><stop offset="1" stop-color="#94a6aa"/></linearGradient>
<linearGradient id="pin" x1=".2" x2=".85" y1=".3" y2="1"><stop stop-color="#c6ff47"/><stop offset=".48" stop-color="#a8f609"/><stop offset="1" stop-color="#68bc02"/></linearGradient>
<linearGradient id="city" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#2d513c"/><stop offset="1" stop-color="#12221e"/></linearGradient>
<linearGradient id="road" x1=".3" y1="0" x2=".42" y2="1"><stop stop-color="#354336"/><stop offset=".6" stop-color="#202d28"/><stop offset="1" stop-color="#090d0c"/></linearGradient>
<radialGradient id="shine"><stop stop-color="#b5f558" stop-opacity=".34"/><stop offset="1" stop-color="#83f42f" stop-opacity="0"/></radialGradient>
<radialGradient id="light"><stop stop-color="#daffe0" stop-opacity=".62"/><stop offset="1" stop-color="#ddffcd" stop-opacity="0"/></radialGradient>
<radialGradient id="fade"><stop stop-color="white" offset=".64"/><stop offset="1" stop-color="black"/></radialGradient>
<mask id="sky"><ellipse cx="380" cy="186" rx="380" ry="191" fill="url(#fade)"/></mask>
<g id="palm" fill="currentColor">
<path d="M-3 0Q-1-68 12-121Q4-69 5 0Z"/>
<g transform="translate(12 -121)">
<path d="M0 0Q-40-15-60 22L-44 14L-40 9L-41 13L-33 10L-26 4L-30 9L-19 6L-16 1L-15 5ZM0 0Q-26-36-59-14L-45-14L-41-17L-42-14L-33-14L-26-18L-30-13L-21-11L-16-13L-17-9Z"/>
<path d="M0 0Q-39-4-33 43L-27 32L-27 24L-24 28L-17 18L-18 11L-14 15L-10 10L-10 6ZM-2 0Q-6-33-35-36L-29-31L-22-29L-23-27L-18-20L-13-19L-16-16Z"/>
<path d="M-4 2Q18-42 56-26L43-24L38-26L38-23L26-20L22-22L22-18L14-14L8-15L10-11ZM-2 1Q36-19 63 12L48 7L44 1L44 6L35 4L27-2L28 3L14 1L12-3L11 1Z"/>
<path d="M-2-2Q41-6 40 41L30 29L29 20L27 26L19 17L17 9L15 14ZM0-2Q21 12 12 39L7 26L9 21L6 22ZM0 0Q-10-30 19-46L9-29L4-26L6-25Z"/>
</g></g>
<g id="wheel">
<circle r="38" fill="#050807"/><circle r="34.5" fill="#121717" stroke="#222a2a" stroke-width="2"/><circle r="27" fill="#697475"/><circle r="25" fill="#0b1011"/><circle r="20" stroke="#293032" stroke-width="5"/>
<path transform="rotate(0)" d="M-4-4L-9-23L-5-24L0-10L5-24L9-23L3-4Z" fill="url(#front)"/>
<path transform="rotate(72)" d="M-4-4L-9-23L-5-24L0-10L5-24L9-23L3-4Z" fill="url(#front)"/>
<path transform="rotate(144)" d="M-4-4L-9-23L-5-24L0-10L5-24L9-23L3-4Z" fill="url(#front)"/>
<path transform="rotate(216)" d="M-4-4L-9-23L-5-24L0-10L5-24L9-23L3-4Z" fill="url(#front)"/>
<path transform="rotate(288)" d="M-4-4L-9-23L-5-24L0-10L5-24L9-23L3-4Z" fill="url(#front)"/>
<circle r="8" fill="#141c1e" stroke="#8b999a"/><circle r="3" fill="#b5bebe"/>
</g>
<g id="fly"><path d="M0 3q5-5 10 0q3-5 9-4" stroke="#91b990" stroke-width="1.4" stroke-linecap="round"/></g>
</defs>
<g mask="url(#sky)">
<ellipse cx="412" cy="181" rx="385" ry="152" fill="url(#shine)"/>
<ellipse cx="540" cy="116" rx="115" ry="109" fill="url(#shine)" opacity=".43"/>
<g fill="#a3d098">
<circle cx="379" cy="107" r="0.6" opacity=".7"/>
<circle cx="282" cy="83" r="0.9" opacity=".6"/>
<circle cx="526" cy="103" r="1.0" opacity=".7"/>
<circle cx="528" cy="106" r="1.3" opacity=".6"/>
<circle cx="623" cy="98" r="1.0" opacity=".6"/>
<circle cx="513" cy="50" r="0.8" opacity=".3"/>
<circle cx="670" cy="130" r="0.5" opacity=".4"/>
<circle cx="477" cy="43" r="1.1" opacity=".3"/>
<circle cx="599" cy="77" r="0.6" opacity=".5"/>
<circle cx="682" cy="129" r="1.0" opacity=".4"/>
<circle cx="262" cy="103" r="0.5" opacity=".7"/>
<circle cx="531" cy="109" r="0.7" opacity=".5"/>
<circle cx="657" cy="48" r="1.3" opacity=".7"/>
<circle cx="655" cy="33" r="0.7" opacity=".5"/>
<circle cx="386" cy="76" r="0.7" opacity=".4"/>
<circle cx="226" cy="110" r="0.5" opacity=".6"/>
<circle cx="446" cy="106" r="1.3" opacity=".7"/>
<circle cx="349" cy="41" r="0.8" opacity=".3"/>
<circle cx="443" cy="39" r="1.3" opacity=".7"/>
<circle cx="253" cy="76" r="0.9" opacity=".2"/>
<circle cx="115" cy="25" r="0.9" opacity=".2"/>
<circle cx="431" cy="60" r="0.5" opacity=".4"/>
<circle cx="626" cy="88" r="0.6" opacity=".6"/>
<circle cx="557" cy="122" r="1.0" opacity=".7"/>
<circle cx="135" cy="52" r="0.8" opacity=".5"/>
<circle cx="332" cy="34" r="1.2" opacity=".3"/>
<circle cx="178" cy="129" r="0.9" opacity=".4"/>
<circle cx="170" cy="62" r="1.3" opacity=".7"/>
<circle cx="424" cy="100" r="1.1" opacity=".3"/>
<circle cx="164" cy="24" r="1.2" opacity=".7"/>
<circle cx="495" cy="55" r="0.5" opacity=".2"/>
<circle cx="132" cy="77" r="1.1" opacity=".2"/>
</g>
<path d="M189 105h80l14-3h40m-207 11h110m175-6h58m110-19h93m-40 6h54M372 151h200" stroke="#92bd82" stroke-opacity=".22"/>
<use href="#fly" transform="translate(277 61) scale(.77)"/><use href="#fly" transform="translate(302 48) scale(.52)"/><use href="#fly" transform="translate(258 49) scale(.4)"/>
<path d="M0 215V142H14V143H40V160H64V146H76V173H100V162H124V140H150V152H171V168H188V175H207V174H235V152H252V135H284V143H296V181H312V170H339V168H356V149H372V146H404V158H429V169H456V143H488V157H518V148H550V159H580V175H599V154H611V171H630V168H656V137H678V182H702V170H721V181H739V159H768V223H0Z" fill="#37604a" opacity=".62"/>
<path d="M22 125v-6h26v6" fill="#1a3026"/>
<path d="M18 212V129L55 125L70 129V212Z" fill="url(#city)"/><path d="M55 125l15 4V212H55Z" fill="#172922"/><path d="M18 129L55 125" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M22 136h3M36 136h3M29 144h3M36 144h3M36 152h3M43 152h3M50 152h3M22 160h3M50 168h3M43 176h3M50 176h3M43 184h3M43 192h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M22 152h3M50 160h3M22 176h3M43 176h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M22 160h3M50 184h3M29 192h3M43 192h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M74 212V116L97 112L106 116V212Z" fill="url(#city)"/><path d="M97 112l9 4V212H97Z" fill="#172922"/><path d="M74 116L97 112" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M78 123h3M85 139h3M78 155h3M85 171h3M92 171h3M78 195h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M92 123h3M78 131h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M85 171h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M113 212V148L131 144L138 148V212Z" fill="url(#city)"/><path d="M131 144l7 4V212H131Z" fill="#172922"/><path d="M113 148L131 144" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M117 171h3M124 171h3M117 187h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M117 179h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M117 187h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M149 106v-6h19v6" fill="#1a3026"/>
<path d="M145 212V110L173 106L184 110V212Z" fill="url(#city)"/><path d="M173 106l11 4V212H173Z" fill="#172922"/><path d="M145 110L173 106" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M156 125h3M149 133h3M163 133h3M170 133h3M149 141h3M156 141h3M149 157h3M156 157h3M170 157h3M156 165h3M170 165h3M156 181h3M170 181h3M163 189h3M170 189h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M156 165h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M156 141h3M156 157h3M156 165h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M191 133v-6h23v6" fill="#1a3026"/>
<path d="M187 212V137L220 133L234 137V212Z" fill="url(#city)"/><path d="M220 133l14 4V212H220Z" fill="#172922"/><path d="M187 137L220 133" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M198 144h3M198 152h3M198 160h3M205 160h3M212 160h3M198 168h3M205 168h3M212 168h3M191 176h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M198 152h3M191 160h3M198 168h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M191 152h3M198 152h3M212 152h3M191 168h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M229 151v-6h32v6" fill="#1a3026"/>
<path d="M225 212V155L271 151L289 155V212Z" fill="url(#city)"/><path d="M271 151l18 4V212H271Z" fill="#172922"/><path d="M225 155L271 151" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M243 162h3M257 162h3M229 170h3M264 170h3M229 178h3M250 178h3M236 186h3M250 186h3M264 186h3M236 194h3M250 194h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M257 162h3M229 170h3M243 170h3M250 170h3M257 186h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M236 162h3M257 186h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M292 212V100L316 96L326 100V212Z" fill="url(#city)"/><path d="M316 96l10 4V212H316Z" fill="#172922"/><path d="M292 100L316 96" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M296 107h3M303 107h3M296 115h3M310 115h3M303 123h3M303 139h3M310 147h3M296 155h3M310 155h3M310 187h3M303 195h3M310 195h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M296 107h3M303 123h3M303 179h3M310 187h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M310 123h3M296 139h3M310 147h3M310 179h3M310 195h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M330 212V139L344 135L350 139V212Z" fill="url(#city)"/><path d="M344 135l6 4V212H344Z" fill="#172922"/><path d="M330 139L344 135" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M341 154h3M334 170h3M334 186h3M341 186h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M341 146h3M341 162h3M334 170h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M334 170h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M359 61V49h7v-8h15v8h8v13" fill="#20382e"/><path d="M374 43V20" stroke="#577858" stroke-width="1.6"/><circle cx="374" cy="20" r="1.8" fill="#dafda4"/>
<path d="M350 212V61L386 57L400 61V212Z" fill="url(#city)"/><path d="M386 57l14 4V212H386Z" fill="#172922"/><path d="M350 61L386 57" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M368 68h3M375 68h3M382 68h3M368 76h3M382 76h3M375 84h3M354 92h3M375 92h3M382 92h3M361 100h3M375 100h3M368 108h3M382 108h3M354 116h3M375 116h3M354 124h3M382 124h3M368 132h3M361 140h3M382 140h3M361 156h3M382 156h3M375 164h3M382 164h3M375 180h3M354 188h3M368 188h3M382 188h3M354 196h3M361 196h3M368 196h3M375 196h3M382 196h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M361 76h3M382 84h3M368 100h3M354 108h3M361 116h3M375 116h3M361 140h3M354 148h3M354 156h3M375 164h3M375 172h3M382 180h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M382 68h3M354 92h3M375 100h3M368 108h3M375 132h3M375 164h3M354 172h3M375 180h3M368 196h3M375 196h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M405 120v-6h20v6" fill="#1a3026"/>
<path d="M401 212V124L430 120L442 124V212Z" fill="url(#city)"/><path d="M430 120l12 4V212H430Z" fill="#172922"/><path d="M401 124L430 120" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M412 131h3M426 139h3M412 147h3M405 155h3M426 155h3M419 163h3M412 171h3M419 171h3M426 171h3M405 179h3M419 179h3M426 187h3M412 195h3M426 195h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M419 131h3M419 139h3M405 147h3M419 147h3M412 187h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M419 171h3M405 187h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M454 212V150L474 146L482 150V212Z" fill="url(#city)"/><path d="M474 146l8 4V212H474Z" fill="#172922"/><path d="M454 150L474 146" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M458 165h3M465 165h3M458 189h3M465 189h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M465 157h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M465 189h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M477 212V135L498 131L507 135V212Z" fill="url(#city)"/><path d="M498 131l9 4V212H498Z" fill="#172922"/><path d="M477 135L498 131" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M488 142h3M488 150h3M495 158h3M488 166h3M495 166h3M488 174h3M495 174h3M481 190h3M488 190h3M495 190h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M488 142h3M481 150h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M495 158h3M488 166h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M523 159v-6h22v6" fill="#1a3026"/>
<path d="M519 212V163L550 159L563 163V212Z" fill="url(#city)"/><path d="M550 159l13 4V212H550Z" fill="#172922"/><path d="M519 163L550 159" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M537 170h3M530 178h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M544 170h3M523 186h3M523 194h3M530 194h3M537 194h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M573 123v-6h18v6" fill="#1a3026"/>
<path d="M569 212V127L594 123L605 127V212Z" fill="url(#city)"/><path d="M594 123l11 4V212H594Z" fill="#172922"/><path d="M569 127L594 123" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M580 134h3M587 134h3M587 150h3M573 182h3M587 182h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M573 158h3M573 174h3M587 174h3M573 182h3M587 190h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M573 142h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M592 101v-6h21v6" fill="#1a3026"/>
<path d="M588 212V105L618 101L631 105V212Z" fill="url(#city)"/><path d="M618 101l13 4V212H618Z" fill="#172922"/><path d="M588 105L618 101" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M599 112h3M606 112h3M613 112h3M613 120h3M592 144h3M606 144h3M592 152h3M599 152h3M592 176h3M606 176h3M613 176h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M592 128h3M613 136h3M606 144h3M592 176h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M592 112h3M599 112h3M599 128h3M613 144h3M592 152h3M606 160h3M599 176h3M606 192h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M641 144v-6h20v6" fill="#1a3026"/>
<path d="M637 212V148L665 144L677 148V212Z" fill="url(#city)"/><path d="M665 144l12 4V212H665Z" fill="#172922"/><path d="M637 148L665 144" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M641 155h3M648 155h3M648 171h3M641 195h3M655 195h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M648 155h3M648 163h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M662 155h3M648 163h3M662 179h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M684 71v-6h23v6" fill="#1a3026"/>
<path d="M680 212V75L713 71L727 75V212Z" fill="url(#city)"/><path d="M713 71l14 4V212H713Z" fill="#172922"/><path d="M680 75L713 71" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M691 82h3M705 82h3M684 90h3M691 90h3M698 90h3M691 106h3M698 106h3M705 106h3M691 114h3M705 114h3M684 122h3M698 122h3M705 122h3M691 130h3M698 130h3M698 138h3M684 146h3M691 146h3M684 154h3M691 154h3M705 154h3M698 162h3M705 162h3M698 170h3M698 178h3M705 178h3M684 186h3M691 186h3M698 186h3M698 194h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M684 82h3M698 106h3M698 114h3M698 170h3M705 186h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M691 82h3M705 82h3M684 98h3M698 106h3M691 122h3M705 122h3M684 162h3M698 170h3M705 170h3M691 194h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M728 103v-6h19v6" fill="#1a3026"/>
<path d="M724 212V107L751 103L762 107V212Z" fill="url(#city)"/><path d="M751 103l11 4V212H751Z" fill="#172922"/><path d="M724 107L751 103" stroke="#829e64" stroke-width="1.2" opacity=".62"/>
<path d="M728 122h3M742 122h3M728 138h3M735 138h3M742 138h3M728 146h3M742 146h3M735 154h3M728 186h3M735 186h3M728 194h3M742 194h3" stroke="#49664a" opacity=".54" stroke-width="2.6"/>
<path d="M735 146h3M728 154h3" stroke="#94ac6e" opacity=".54" stroke-width="2.6"/>
<path d="M735 114h3M735 130h3M728 138h3M735 138h3" stroke="#bada89" opacity=".54" stroke-width="2.6"/>
<path d="M0 204L131 183h74v-24h38v20h40v-14h46v9h44v-11h46v-22h34v43h62v-10h93v-12h95v40l85-1v35H0Z" fill="#0f201c"/>
<path d="M0 215Q375 180 760 209V240H0Z" fill="#293d2c"/>
<path d="M40 221Q340 187 745 214M75 229Q360 194 745 219" stroke="#526643" stroke-width="2"/>
<use href="#palm" transform="translate(100 208) scale(0.82 0.82)" color="#152920"/>
<use href="#palm" transform="translate(41 213) scale(0.47 0.47)" color="#152920"/>
<use href="#palm" transform="translate(475 204) scale(0.29 0.29)" color="#152920"/>
<use href="#palm" transform="translate(653 207) scale(-0.66 0.66)" color="#152920"/>
<use href="#palm" transform="translate(591 206) scale(-0.46 0.46)" color="#152920"/>
<use href="#palm" transform="translate(710 208) scale(0.9 0.9)" color="#152920"/>
<use href="#palm" transform="translate(238 202) scale(0.38 0.38)" color="#152920"/>
<path d="M0 232Q0 180 10 208Q15 192 20 207Q20 193 30 205Q35 182 40 192Q40 181 50 198Q55 199 60 194Q60 189 70 194Q75 200 80 201Q80 183 90 205Q95 198 100 198Q100 193 110 196Q115 193 120 197Q120 190 130 199Q135 193 140 201Q140 183 150 200Q155 187 160 202Q160 182 170 206Q175 189 180 194Q180 182 190 203Q195 198 200 201Q200 186 210 202Q215 200 220 203Q220 211 230 207Q235 187 240 208Q240 183 250 202Q255 193 260 205Q260 182 270 201Q275 186 280 198Q280 194 290 202Q295 192 300 201Q300 200 310 199Q315 200 320 197Q320 185 330 194Q335 183 340 193Q340 211 350 195Q355 189 360 195Q360 182 370 199Q375 190 380 192Q380 208 390 197Q395 200 400 205Q400 202 410 197Q415 194 420 205Q420 201 430 196Q435 196 440 202Q440 193 450 208Q455 187 460 205Q460 211 470 198Q475 189 480 193Q480 190 490 197Q495 182 500 205Q500 200 510 201Q515 192 520 198Q520 200 530 198Q535 180 540 197Q540 191 550 206Q555 182 560 201Q560 208 570 198Q575 197 580 193Q580 180 590 200Q595 187 600 197Q600 194 610 200Q615 192 620 205Q620 208 630 194Q635 193 640 201Q640 185 650 198Q655 183 660 201Q660 181 670 195Q675 184 680 207Q680 192 690 207Q695 192 700 194Q700 206 710 203Q715 190 720 199Q720 207 730 204Q735 196 740 203Q740 205 750 209Q755 191 760 209V237H0Z" fill="#253b28"/>
<path d="M0 232Q0 204 10 215Q15 203 20 216Q20 201 30 213Q35 206 40 222Q40 202 50 212Q55 199 60 210Q60 203 70 207Q75 214 80 221Q80 212 90 209Q95 210 100 211Q100 209 110 209Q115 211 120 214Q120 203 130 210Q135 212 140 220Q140 208 150 217Q155 214 160 211Q160 209 170 207Q175 218 180 212Q180 204 190 218Q195 201 200 215Q200 206 210 208Q215 212 220 222Q220 205 230 215Q235 212 240 216Q240 204 250 214Q255 211 260 214Q260 201 270 211Q275 204 280 210Q280 203 290 216Q295 207 300 215Q300 198 310 206Q315 206 320 210Q320 212 330 219Q335 200 340 211Q340 204 350 214Q355 208 360 211Q360 203 370 214Q375 213 380 215Q380 207 390 210Q395 207 400 220Q400 210 410 215Q415 202 420 217Q420 205 430 219Q435 210 440 217Q440 203 450 211Q455 199 460 220Q460 199 470 215Q475 205 480 211Q480 207 490 213Q495 213 500 217Q500 199 510 217Q515 199 520 221Q520 203 530 213Q535 198 540 212Q540 210 550 217Q555 216 560 217Q560 209 570 209Q575 210 580 216Q580 202 590 209Q595 215 600 216Q600 210 610 217Q615 202 620 216Q620 200 630 211Q635 217 640 223Q640 209 650 219Q655 210 660 211Q660 210 670 212Q675 216 680 215Q680 201 690 214Q695 202 700 214Q700 209 710 209Q715 204 720 218Q720 209 730 214Q735 202 740 217Q740 206 750 219Q755 216 760 221V237H0Z" fill="#101d16"/>
<path d="M0 238Q338 203 760 226V382H0Z" fill="url(#road)"/>
<path d="M0 235Q338 203 760 226" stroke="#6a8151" stroke-width="2"/>
<path d="M0 292Q131 248 282 240M660 249L750 252" stroke="#82926c" stroke-width="3" stroke-dasharray="70 32"/>
<path d="M-10 273Q122 218 444 218T760 238" stroke="#09120f" stroke-width="4"/>
<path d="M-10 270Q122 215 444 215T760 235" stroke="#697957" stroke-width="3"/>
<path d="M-22 260Q122 199 444 206T760 224" stroke="#070f0f" stroke-width="4"/>
<path d="M-22 258Q122 197 444 204T760 222" stroke="#697957" stroke-width="2"/>
<path d="M49 237v28m42-40v26m47-34v23m52-27v20m40-24v21m386-19v19m35-17v19m53-14v19" stroke="#101915" stroke-width="5"/>
<path d="M32 352L120 333L193 330L97 352M275 369L353 341L434 338L374 365M551 353L580 333L694 329L684 347" fill="#708576"/>
<path d="M460 268L793 254L796 243L462 264M460 274L775 263L783 259Z" fill="#819477"/>
<use href="#palm" color="#091310" transform="translate(126 246) scale(.89)"/>
<use href="#palm" color="#0c1613" transform="translate(41 273) scale(-1.38 1.38)"/>
<use href="#palm" color="#0a1713" transform="translate(670 230) scale(-1.16 1.16)"/>
<use href="#palm" color="#0f1f15" transform="translate(609 224) scale(-.68 .68)"/>
<path d="M183 163C266 -14 407 178 536 118" stroke="#b5fd27" stroke-width="2.8" stroke-dasharray="4 8" stroke-linecap="round"/>
<circle cx="185" cy="159" r="14" fill="#bbfb36" opacity=".22"/><circle cx="185" cy="159" r="7" fill="#aaff19" stroke="#10210c" stroke-width="3"/>
</g>
<ellipse cx="536" cy="122" rx="26" ry="6" fill="#a8f800" opacity=".24"/>
<path fill-rule="evenodd" d="M536 119Q501 80 501 58a35 35 0 1 1 70 0Q571 80 536 119ZM536 42a16 16 0 1 0 .001 32A16 16 0 0 0 536 42Z" fill="url(#pin)"/>
<path d="M505 56a31 31 0 0 1 33-30" stroke="#e0ff95" stroke-linecap="round" stroke-width="2"/>

<g transform="translate(142 132)">
<path d="M4 141Q14 128 75 131L398 146Q519 161 446 177Q405 185 305 181L71 164Q-52 156 4 141" fill="#030706" opacity=".85"/>
<ellipse cx="305" cy="175" rx="130" ry="8" fill="#030505"/>
<path d="M80 132L415 144" stroke="#070b0c" stroke-width="46"/>
<g fill="#101516"><rect x="388" y="110" width="46" height="62" rx="20"/><rect x="119" y="104" width="29" height="53" rx="13"/></g>
<path d="M16 68L41 22L98 9L221 16L417 99L433 143L396 165L356 163L290 161L103 147L33 139L7 112Z" fill="#101b1b"/>
<path d="M11 74L39 25L36 19Q70 4 154 3L219 4Q248 4 265 12L344 58L405 76Q436 82 444 95L451 105V139L458 150L445 157L362 163L349 159Q346 101 309 102Q272 102 273 154L116 143Q113 90 80 90Q49 89 48 138L13 131L6 108L9 91Z" fill="url(#body)"/>
<path d="M16 114L45 113L43 133L15 127M121 129L268 133L271 153L119 142" fill="#6a7e82"/>
<path d="M125 136L266 143L271 153L119 142Z" fill="#152121"/>
<path d="M43 23Q81 8 157 8L225 9L250 14L339 61L294 63L24 61Z" fill="#10191b"/>
<path d="M197 13L249 17L330 59L276 60L201 16M114 14Q149 10 180 12L184 56L104 55ZM52 24Q72 18 103 15L94 54L30 53Z" fill="url(#glass)"/>
<path d="M42 21L27 21L30 17L69 11L87 12Z" fill="#c8d4d2"/>
<path d="M35 54L25 60L76 59L101 19L91 47L86 53ZM185 56L180 12L195 12L205 57Z" fill="#121d1f"/>
<path d="M206 15L260 58H211ZM114 14L155 13L123 55H105Z" fill="#8ea2a0" opacity=".13"/>
<path d="M216 11Q254 10 271 18Q303 33 351 62L298 62Z" fill="#e9f1ef"/>
<path d="M231 13L270 18L348 60L302 60Z" fill="url(#glass)"/>
<path d="M251 15L264 16L342 58H327Z" fill="#87989e" opacity=".28"/>
<path d="M53 13L69 5L156 1L174 5H128L70 9L60 13M188 4L207 0L244 4L259 10L243 8L229 5" fill="#637779"/>
<path d="M28 61L195 62L280 64" stroke="#809094" stroke-width="1.8"/>
<path d="M100 63L92 81Q122 84 126 130M187 64L191 129M273 65Q285 70 279 100L263 134L125 129" stroke="#839395" stroke-width="1.25"/>
<path d="M102 72H119M197 73H214" stroke="#74858a" stroke-width="4" stroke-linecap="round"/>
<path d="M102 71H118M197 72H213" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
<path d="M123 117L270 122L263 134L126 128Z" fill="#94a7ab" opacity=".59"/>
<path d="M130 124L263 130M134 138L259 145" stroke="#d5dfdc" stroke-width="2"/>
<path d="M270 52L294 64L284 69L275 65L251 63L247 56Q249 46 270 52" fill="#10191b"/>
<path d="M252 59L251 56Q253 48 267 52L279 58L277 61Z" fill="#e7edeb"/>
<g transform="translate(138 82) skewY(1.5)" fill="#111c19">
<path d="M1 28L11 1H18L28 28H21L19 22H10L8 28ZM12 16H17L14.5 8Z" fill-rule="evenodd"/>
<path d="M29 28V1H35V15L41 8H49L41 17L49 28H41L35 20V28M50 8H56V28H50ZM50 1H56V6H50Z"/>
<path d="M81 8A11.5 11.5 0 1 0 81 22V15H73M98 3.2a10.5 11.5 0 1 1 -.1 0Z" fill="none" stroke="#529500" stroke-width="5.5"/>
</g>
<path d="M15 64L45 65L30 83L11 85L10 76Z" fill="#761916"/>
<path d="M13 66L40 67L34 72L16 73L11 81Z" fill="#fb4637"/><path d="M15 69H35" stroke="#ffb6a4" stroke-width="1.8"/>
<path d="M8 110L30 116L37 130L52 134L48 143L14 136L3 126L4 116Z" fill="#182426"/>
<path d="M8 119L29 122L32 126L9 124Z" fill="#c83821"/>
<path d="M42 136Q42 88 80 87Q114 86 120 141M268 152Q268 98 309 98Q346 98 354 158" stroke="#213033" stroke-width="8"/>
<path d="M45 111Q54 79 85 84M276 109Q296 84 331 98" stroke="#fbffff" stroke-width="2"/>
<use href="#wheel" transform="translate(80 129) scale(.78 .95)"/>
<use href="#wheel" transform="translate(309 144) scale(.86 1.04)"/>
<path d="M320 64L349 62L414 77Q437 84 447 98L451 107V141L457 151L442 160L358 165L346 148L339 107L317 93L289 85Z" fill="url(#front)"/>
<path d="M288 84L322 64L351 63L418 80L432 89L366 94Z" fill="#f5f8f6"/>
<path d="M314 66L367 90L327 80L289 84M362 65L423 81L433 88L421 84" fill="#b6c4c4"/>
<path d="M287 87L345 90L367 103L436 98L437 90L447 97L452 108L434 136L379 141L356 111L307 102Z" fill="#142024"/>
<path d="M365 105L441 100L431 129L375 134Z" fill="#070b0c"/>
<path d="M374 115L432 111M375 120L431 116M377 125L429 121M380 130L427 126" stroke="#304043" stroke-width="2.5"/>
<path d="M399 112L407 112L410 119L404 125L397 119Z" fill="#bbc3c6"/>
<path d="M301 91L343 95L356 103L328 102L312 99M440 99L440 95L448 101L449 105L441 106Z" fill="#e4f5fd"/>
<path d="M311 94L339 97L347 101L329 100M442 99L446 103" stroke="#fff" stroke-width="3"/>
<path d="M316 109L343 114L360 139L355 151L345 146L338 120Z" fill="#1a2628"/>
<path d="M339 117L349 122L356 135L351 135Z" fill="#aebdbd"/>
<path d="M349 139L378 149L436 145L452 135L456 146L462 150L452 160L360 167L345 158Z" fill="#132023"/>
<path d="M357 155L373 158L437 154L458 148L445 158L365 164Z" fill="#89989c"/><path d="M381 160L431 157" stroke="#c4d0d0" stroke-width="2"/>
<ellipse fill="url(#light)" cx="342" cy="100" rx="42" ry="12"/>
<path d="M342 98L525 119L514 130L340 101Z" fill="#d9fddd" opacity=".09"/>
</g>
</svg>
  </div>
  <section aria-label="Link a one-way quote" class="card">
    <fieldset>
      <legend class="sr">Do you have a quote link code?</legend>
      <input class="sr mode" type="radio" name="mode" id="need" autocomplete="off" ${sent ? "" : "checked"}>
      <input class="sr mode" type="radio" name="mode" id="have" autocomplete="off" ${sent ? "checked" : ""}>
      <div class="switch">
        <label for="need"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></svg> Get a code</label>
        <label for="have"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18.4h2"/></svg> I have a code</label>
      </div>
      <div class="pane request">
        <h2>Find your quote</h2>
        <p>Use the details from your original one-way request.</p>
        <form action="/long-distance-quote/link" method="post">
          <div class="field">
            <label for="ref">Quote reference</label>
            <details>
              <summary>Where to find it <svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></summary>
              <p>Look for <b>AKG-QUOTE-</b> on the confirmation screen or in your AkiGO email. Enter the full reference here. Your private link code goes in the Rider app.</p>
            </details>
            <div class="control"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 9V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3a3 3 0 0 0 0 6v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a3 3 0 0 0 0-6ZM15 5v2m0 4v2m0 4v2"/></svg><input id="ref" name="reference" required maxlength="27" autocomplete="off" spellcheck="false" autocapitalize="characters" placeholder="AKG-QUOTE-YYYYMMDD-XXXXXXXX" pattern="[Aa][Kk][Gg]-[Qq][Uu][Oo][Tt][Ee]-[0-9]{8}-[0-9A-Fa-f]{8}" title="Enter your full reference, for example AKG-QUOTE-20261231-A1B2C3D4"></div>
          </div>
          <div class="field">
            <label for="email">Email used for the request</label>
            <div class="control"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></svg><input id="email" type="email" name="email" autocomplete="email" placeholder="you@example.com" autocapitalize="none" spellcheck="false" maxlength="254" required></div>
          </div>
          <button class="primary" type="submit">Email me a code <svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></button>
        </form>
        <p class="hint"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9.5"/><path d="M12 6.8V12l3.5 2"/></svg><span>Only the latest code works. It’s valid for 24 hours.</span></p>
      </div>
      <div class="pane use">
        ${intro}
        <ol>
          <li><div>Sign in to <b>AkiGO Rider</b> and verify the email you used for the quote.</div></li>
          <li><div>Go to <b>Rides → My Quotes → Link a website quote</b>. Paste your latest code and tap <b>Link request</b>.</div></li>
          <li><div>Once the fare is approved, select <b>Book ride</b> and complete checkout to confirm your trip.</div></li>
        </ol>
        <a class="primary" href="https://apps.apple.com/us/app/akigo/id6802560351">Open AkiGO Rider <svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M6 5h13v13"/></svg></a>
        <p class="hint">Need the app? <a href="/ride">Get AkiGO Rider</a></p>
      </div>
    </fieldset>
  </section>
</main>
<footer class="wrap">
  <span><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4.6" y="10" width="14.8" height="11.4" rx="2.5"/><path d="M7.4 10V7a4.6 4.6 0 1 1 9.2 0v3M12 15v2"/></svg><span>Keep your code private. Support only needs your quote reference.</span></span>
  <a href="/long-distance-quote">Request a new quote <svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></a>
</footer>
</body>
</html>`, {headers:{...headers,"Content-Type":"text/html; charset=utf-8"}});
}
