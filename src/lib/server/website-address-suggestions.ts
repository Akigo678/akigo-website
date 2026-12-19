import { createHash, randomBytes } from "node:crypto";
import type { Firestore } from "firebase-admin/firestore";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
export const SESSION_TTL = 5 * MINUTE;
const PER_SESSION = 24;
const MAX_ACTIVE = 120;
const SESSIONS = [["sm", MINUTE, 15], ["sh", HOUR, 90], ["sd", DAY, 500]] as const;
const LOOKUPS = [["lm", MINUTE, 45], ["lh", HOUR, 240], ["ld", DAY, 1000]] as const;

type Session = { expiry: number; used: number; origin: string; proof: string };
type GateResult = "ok" | "invalid" | "limit" | "replay";
const hash = (value: string) => createHash("sha256").update(value).digest("hex");
export const newAddressSession = () => randomBytes(24).toString("base64url");

export function addressOrigin(request: Request) {
  const origin = request.headers.get("origin") ?? "";
  return (origin === "https://akigo.org" || origin === "https://www.akigo.org") &&
    request.headers.get("sec-fetch-site") === "same-origin" ? origin : "";
}

export type AddressPayload = { verify: string } | { input: string; session: string };

export async function readAddressPayload(request: Request): Promise<AddressPayload | null> {
  const declared = request.headers.get("content-length");
  if (declared && (!/^\d+$/.test(declared) || Number(declared) > 4096)) return null;
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let raw = "";
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) { void reader.cancel().catch(() => {}); return null; }
      raw += decoder.decode(value, { stream: true });
    }
    const row: unknown = JSON.parse(raw + decoder.decode());
    if (!row || typeof row !== "object" || Array.isArray(row)) return null;
    const {verify, input, session} = row as Record<string, unknown>;
    const count = Object.keys(row).length;
    if (count === 1 && typeof verify === "string" && /^[\x21-\x7e]{1,2048}$/.test(verify)) return { verify };
    if (count !== 2 || typeof input !== "string" || typeof session !== "string" ||
        !/^[A-Za-z0-9_-]{32}$/.test(session) || /[\x00-\x1f\x7f]/.test(input)) return null;
    const clean = input.trim();
    return clean.length >= 4 && clean.length <= 140 ? { input: clean, session } : null;
  } catch { return null; }
  finally { reader.releaseLock(); }
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

export async function checkAddressBudget(
  db: Firestore, origin: string, session: string, proof?: string, now = Date.now()
): Promise<GateResult> {
  const ref = db.collection("websiteRateLimits").doc("public_address_autocomplete_v1");
  const fingerprint = hash(session);
  const proofHash = proof ? hash(proof) : "";
  return db.runTransaction(async tx => {
    const data = record((await tx.get(ref)).data());
    const active: Record<string, Session> = {};
    for (const [id, item] of Object.entries(record(data.sessions))) {
      const {expiry, used, origin: savedOrigin, proof: savedProof} = record(item);
      if (/^[a-f0-9]{64}$/.test(id) && typeof expiry === "number" && expiry > now &&
          Number.isSafeInteger(used) && Number(used) >= 0 &&
          typeof savedOrigin === "string" && typeof savedProof === "string") {
        active[id] = { expiry, used: Number(used), origin: savedOrigin, proof: savedProof };
      }
    }
    const saved = active[fingerprint];
    const windows = { ...record(data.windows) };
    if (proof) {
      if (Object.values(active).some(item => item.proof === proofHash)) return "replay";
      if (Object.keys(active).length >= MAX_ACTIVE || saved) return "limit";
    } else {
      if (!saved || saved.origin !== origin) return "invalid";
      if (saved.used >= PER_SESSION) return "limit";
    }
    for (const [key, period, max] of proof ? SESSIONS : LOOKUPS) {
      const window = record(windows[key]);
      const bucket = Math.floor(now / period);
      if (typeof window.bucket === "number" && window.bucket > bucket) return "limit";
      const used = window.bucket === bucket ? window.count : 0;
      if (!Number.isSafeInteger(used) || Number(used) < 0 || Number(used) >= max) return "limit";
      windows[key] = { bucket, count: Number(used) + 1 };
    }
    active[fingerprint] = proof
      ? { expiry: now + SESSION_TTL, used: 0, origin, proof: proofHash }
      : { ...saved, used: saved.used + 1 };
    tx.set(ref, { sessions: active, windows });
    return "ok";
  }, { maxAttempts: 3 });
}

export async function googleAddressSuggestions(input: string, apiKey: string) {
  const response = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
    method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(4000),
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": "suggestions.placePrediction.text.text" },
    body: JSON.stringify({
      input, includedRegionCodes: ["us"], languageCode: "en",
      locationBias: { circle: { center: { latitude: 28.5383, longitude: -81.3792 }, radius: 40000 } },
    }),
  });
  if (!response.ok) throw new Error("Places unavailable");
  const result = await response.json() as { suggestions?: Array<{ placePrediction?: { text?: { text?: unknown } } } > };
  if (!Array.isArray(result?.suggestions)) return [];
  return [...new Set(result.suggestions.slice(0, 8).map(item => item?.placePrediction?.text?.text)
    .filter((value): value is string => typeof value === "string" && value.length <= 180 &&
      !/[\x00-\x1f\x7f]/.test(value))
    .map(value => value.trim()).filter(Boolean))].slice(0, 5);
}
