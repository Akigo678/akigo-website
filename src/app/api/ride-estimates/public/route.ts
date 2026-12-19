import { getApps } from "firebase-admin/app";
import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/server/firebase-admin";
import { estimateLocalAirportRide, matchesPilotInput } from "@/lib/server/akigo-ride-pilot/index.cjs";
import {
  readPublicEstimate, takeWebsiteEstimateSlot, verifyWebsiteEstimate, websiteEstimateConfig,
} from "@/lib/server/website-estimate-guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;
const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
let inFlight = 0;
function unavailable(reason: string, status: number) {
  return NextResponse.json({ kind: "unavailable", reason }, { status, headers });
}

export function GET() {
  const config = websiteEstimateConfig();
  if (!config) return unavailable("public_estimates_off", 404);
  return NextResponse.json({ siteKey: config.siteKey }, { headers });
}

export async function POST(request: Request) {
  const config = websiteEstimateConfig();
  if (!config) return unavailable("public_estimates_off", 404);
  const body = await readPublicEstimate(request);
  if (body.status !== 200) return unavailable("invalid_addresses", body.status);
  if (!matchesPilotInput(body.input)) return unavailable("invalid_addresses", 400);
  if (inFlight >= 8) return unavailable("maps_rate_limited", 429);
  inFlight++;
  try {
    if (!await verifyWebsiteEstimate(config.secret, body.verification, body.hostname)) {
      return unavailable("verification_required", 403);
    }
    const db = getAdminDb();
    if (getApps()[0]?.options.projectId !== "akigo-9ad3b") return unavailable("pricing_read_failed", 503);
    const gate = await takeWebsiteEstimateSlot(db, body.verification);
    if (gate === "used") return unavailable("verification_required", 403);
    if (gate !== "ok") return unavailable("maps_rate_limited", 429);
    const result = await estimateLocalAirportRide({
      input: body.input, db, apiKey: config.apiKey, publicNoDistanceCutoff: true,
    });
    // Distance alone does not require a quote. Existing pricing, coverage, and route checks still apply.
    return NextResponse.json(result, { headers });
  } catch {
    return unavailable("temporarily_unavailable", 503);
  } finally {
    inFlight--;
  }
}
