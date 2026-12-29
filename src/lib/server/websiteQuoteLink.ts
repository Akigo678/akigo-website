import { createHash, randomBytes } from "node:crypto";

export const WEBSITE_QUOTE_CLAIMS = "websiteLongDistanceQuoteClaims";
export const LINK_HELP_URL = "https://akigo-website--akigo-9ad3b.us-east4.hosted.app/long-distance-quote/link";
const LINK_TTL_MS = 24 * 60 * 60 * 1000;

export function prepareWebsiteQuoteLink(inquiryId: string, nowMs: number) {
  if (!/^[A-Za-z0-9]{20}$/.test(inquiryId) || !Number.isSafeInteger(nowMs) || nowMs <= 0) {
    throw Error("Invalid quote link reference.");
  }
  const code = inquiryId + "." + randomBytes(32).toString("base64url");
  const expiresAtMs = nowMs + LINK_TTL_MS;
  return {
    code,
    record: {
      formatVersion: 1,
      proofHash: createHash("sha256").update(code).digest("hex"),
      createdAtMs: nowMs, expiresAtMs, purgeAt: new Date(expiresAtMs),
    },
  };
}

// Accept a single mailbox, never a list, display name or header. Do not
// strip '+' tags or dots, infer aliases, or silently truncate an address.
export function quoteMailbox(value: unknown): string {
  if (typeof value !== "string" || value.length > 300 || /[^\x20-\x7e]/.test(value)) return "";
  const normalized = value.trim().toLowerCase();
  if (normalized.length > 254) return "";
  const parts = normalized.split("@");
  if (parts.length !== 2) return "";
  const [local, host] = parts;
  if (!local || local.length > 64 || !host || local.startsWith(".") || local.endsWith(".") ||
      local.includes("..") || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)) return "";
  const labels = host.split(".");
  return labels.length > 1 && labels.every(label =>
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) ? normalized : "";
}

// Only the private quote service has mailbox credentials. The website can
// request fixed templates and cannot provide message text, headers, or URLs.
const quoteService = "https://akigo-quote-gmail-1061645760839.us-east4.run.app";
const quoteRuntime = "firebase-app-hosting-compute@akigo-9ad3b.iam.gserviceaccount.com";
const metadataRoot = "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/";
const codeShape = /^[A-Za-z0-9]{20}\.[A-Za-z0-9_-]{43}$/;

export function quoteMailEnabled(): boolean {
  return process.env.NODE_ENV === "production" && process.env.K_SERVICE === "akigo-website" &&
    process.env.AKIGO_QUOTE_MAIL_URL === quoteService &&
    !process.env.FIRESTORE_EMULATOR_HOST && !process.env.FIREBASE_AUTH_EMULATOR_HOST;
}

async function quoteMetadata(path: string): Promise<string> {
  const response = await fetch(metadataRoot + path, {
    headers: { "Metadata-Flavor": "Google" }, redirect: "error",
    cache: "no-store", signal: AbortSignal.timeout(3_000),
  });
  if (response.status !== 200 || response.headers.get("Metadata-Flavor") !== "Google") {
    throw Error("Quote identity unavailable");
  }
  return (await response.text()).trim();
}

export async function deliverQuoteMail(kind: "receipt" | "recovery" | "admin", to: string,
  reference: string, code: string | null): Promise<void> {
  if (!quoteMailEnabled() || !["receipt","recovery","admin"].includes(kind) ||
      !to || quoteMailbox(to) !== to || !/^AKG-QUOTE-\d{8}-[A-F0-9]{8}$/.test(reference) ||
      (code !== null && !codeShape.test(code)) || (kind === "recovery" && !code) ||
      (kind === "admin" && (code !== null ||
        to !== quoteMailbox(process.env.QUOTE_ADMIN_EMAIL ?? process.env.CONTACT_ADMIN_EMAIL)))) {
    throw Error("Invalid quote delivery");
  }
  try {
    if (await quoteMetadata("email") !== quoteRuntime) throw Error("Wrong runtime");
    const token = await quoteMetadata("identity?audience=" + encodeURIComponent(quoteService) + "&format=full");
    if (!/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token) || token.length > 16384) {
      throw Error("Invalid runtime token");
    }
    const response = await fetch(quoteService + "/quote", {
      method: "POST", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(25_000),
      headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify({kind, to, reference, code}),
    });
    if (response.status !== 200 || (await response.json())?.ok !== true) throw Error("Rejected");
  } catch {
    // No automatic retry after an uncertain delivery. Never log the request or token.
    throw Error("Quote delivery unavailable");
  }
}
