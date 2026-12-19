import { createHash } from "node:crypto";
import type { Firestore } from "firebase-admin/firestore";

const ACTION = "ride_estimate";
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
// This budget applies to the entire website, not per Cloud Run instance.
const WINDOWS = [["minute", MINUTE, 6], ["hour", HOUR, 60], ["day", DAY, 300]] as const;
const ORIGINS = new Set(["https://akigo.org", "https://www.akigo.org"]);

export function websiteEstimateConfig(env = process.env) {
  if (env.NODE_ENV !== "production" || env.AKIGO_WEB_RIDE_PUBLIC_ENABLED !== "true") return null;
  const siteKey = env.CAREERS_TURNSTILE_SITE_KEY?.trim() ?? "";
  const secret = env.CAREERS_TURNSTILE_SECRET?.trim() ?? "";
  const apiKey = env.AKIGO_WEB_RIDE_MAPS_SERVER_KEY?.trim() ?? "";
  if (!/^[a-zA-Z0-9_-]{10,100}$/.test(siteKey) || !secret ||
      !/^[a-zA-Z0-9_-]{20,100}$/.test(apiKey) ||
      apiKey === env.NEXT_PUBLIC_AKIGO_WEB_MAPS_BROWSER_KEY?.trim()) return null;
  return { siteKey, secret, apiKey };
}

export async function readPublicEstimate(request: Request) {
  const origin = request.headers.get("origin") ?? "";
  if (!ORIGINS.has(origin) || request.headers.get("sec-fetch-site") !== "same-origin") return { status: 403 } as const;
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return { status: 415 } as const;
  }
  const contentLength = request.headers.get("content-length");
  if (contentLength && (!/^\d+$/.test(contentLength) || Number(contentLength) > 4096)) return { status: 413 } as const;
  const reader = request.body?.getReader();
  if (!reader) return { status: 400 } as const;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let raw = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 4096) {
        void reader.cancel().catch(() => {});
        return { status: 413 } as const;
      }
      raw += decoder.decode(value, { stream: true });
    }
    const row: unknown = JSON.parse(raw + decoder.decode());
    if (!row || typeof row !== "object" || Array.isArray(row) || Object.keys(row).length !== 3) return { status: 400 } as const;
    const { pickup, dropoff, verification } = row as Record<string, unknown>;
    if (typeof verification !== "string" || !/^[\x21-\x7e]{1,2048}$/.test(verification)) return { status: 400 } as const;
    return { status: 200, input: { pickup, dropoff }, verification, hostname: new URL(origin).hostname } as const;
  } catch {
    return { status: 400 } as const;
  } finally {
    reader.releaseLock();
  }
}

export async function verifyWebsiteEstimate(secret: string, verification: string, hostname: string,
  action: "ride_estimate" | "ride_autocomplete" = ACTION) {
  const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", body: new URLSearchParams({ secret, response: verification }),
    cache: "no-store", redirect: "error", signal: AbortSignal.timeout(4000),
  });
  if (!result.ok) throw new Error("Verification unavailable");
  const value = await result.json();
  return value?.success === true && value.hostname === hostname && value.action === action;
}

function readWindow(row: Record<string, unknown>, now: number, period: number) {
  const bucket = Math.floor(now / period);
  if (row.bucket === bucket) {
    if (!Number.isSafeInteger(row.count) || Number(row.count) < 0) throw new Error("Invalid quota counter");
    return { bucket, count: Number(row.count) };
  }
  if (typeof row.bucket === "number" && row.bucket > bucket) throw new Error("Quota clock mismatch");
  return { bucket, count: 0 };
}
function counter(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

export async function takeWebsiteEstimateSlot(db: Firestore, token: string, now = Date.now()) {
  const ref = db.collection("websiteRateLimits").doc("public_ride_estimates_v1");
  const fingerprint = createHash("sha256").update(token).digest("hex");
  return db.runTransaction(async tx => {
    const snapshot = await tx.get(ref);
    const record = counter(snapshot.data());
    const recent = Array.isArray(record.recent) ? record.recent.filter(row =>
      row && typeof row.hash === "string" && /^[0-9a-f]{64}$/.test(row.hash) &&
      Number.isSafeInteger(row.at) && row.at >= now - 10 * MINUTE
    ) : [];
    if (recent.some(row => row.hash === fingerprint)) return "used" as const;
    const next: Record<string, unknown> = {};
    for (const [id, period, max] of WINDOWS) {
      const window = readWindow(counter(record[id]), now, period);
      if (window.count >= max) return "busy" as const;
      next[id] = { ...window, count: window.count + 1 };
    }
    if (recent.length >= 120) return "busy" as const;
    next.recent = [...recent, { hash: fingerprint, at: now }];
    tx.set(ref, next);
    return "ok" as const;
  }, { maxAttempts: 3 });
}
