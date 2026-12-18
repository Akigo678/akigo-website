import { createHash, randomBytes } from "node:crypto";

export const WEBSITE_QUOTE_CLAIMS = "websiteLongDistanceQuoteClaims";
export const LINK_HELP_URL = "https://akigo.org/long-distance-quote/link";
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
