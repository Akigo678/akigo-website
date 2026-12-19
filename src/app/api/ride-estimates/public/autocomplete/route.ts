import { getApps } from "firebase-admin/app";
import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/server/firebase-admin";
import { verifyWebsiteEstimate, websiteEstimateConfig } from "@/lib/server/website-estimate-guard";
import {
  addressOrigin, checkAddressBudget, googleAddressSuggestions, newAddressSession, readAddressPayload, SESSION_TTL,
} from "@/lib/server/website-address-suggestions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 15;
const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
let inFlight = 0;

function configForAddresses() {
  if (process.env.AKIGO_WEB_RIDE_PUBLIC_AUTOCOMPLETE_ENABLED !== "true") return null;
  return websiteEstimateConfig();
}
function reply(body: object, status = 200) {
  return NextResponse.json(body, { headers, status });
}
function fail(status: number) {
  return reply({ error: "suggestions_unavailable" }, status);
}

export function GET() {
  const config = configForAddresses();
  return config ? reply({ siteKey: config.siteKey }) : fail(404);
}

export async function POST(request: Request) {
  const origin = addressOrigin(request);
  if (!origin) return fail(403);
  const config = configForAddresses();
  if (!config) return fail(404);
  const body = await readAddressPayload(request);
  if (!body) return fail(400);
  if (inFlight >= 8) return fail(429);
  inFlight++;
  try {
    if ("verify" in body && !await verifyWebsiteEstimate(
      config.secret, body.verify, new URL(origin).hostname, "ride_autocomplete",
    )) return fail(403);
    const db = getAdminDb();
    if (getApps()[0]?.options.projectId !== "akigo-9ad3b") return fail(503);
    if ("verify" in body) {
      const session = newAddressSession();
      const gate = await checkAddressBudget(db, origin, session, body.verify);
      if (gate !== "ok") return fail(gate === "limit" ? 429 : 403);
      return reply({ session, ttl: SESSION_TTL });
    }
    const gate = await checkAddressBudget(db, origin, body.session);
    if (gate !== "ok") return fail(gate === "limit" ? 429 : 401);
    return reply({ source: "google", suggestions: await googleAddressSuggestions(body.input, config.apiKey) });
  } catch {
    return fail(503);
  } finally {
    inFlight--;
  }
}
