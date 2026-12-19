import { NextRequest, NextResponse } from "next/server";
import { getApps } from "firebase-admin/app";
import { getAdminDb } from "@/lib/server/firebase-admin";
import { estimateLocalAirportRide, matchesPilotInput } from "@/lib/server/akigo-ride-pilot/index.cjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const loopback = new Set(["127.0.0.1:3000", "127.0.0.1:3001"]);
const noStore = { "Cache-Control": "private, no-store" };
let lastRequest = 0;
let active = false;
const attempts: number[] = [];

function response(body: object, status = 200) {
  return NextResponse.json(body,{status,headers:noStore});
}

async function payload(req: NextRequest) {
  if (!req.body) return null;
  const reader = req.body.getReader();
  const decoder = new TextDecoder("utf-8",{fatal:true});
  let size=0;
  let raw="";
  try {
    for (;;) {
      const {value,done}=await reader.read();
      if(done) break;
      size+=value.byteLength;
      if (size>2048) { void reader.cancel().catch(()=>{}); return null; }
      raw+=decoder.decode(value,{stream:true});
    }
    return JSON.parse(raw+decoder.decode()) as unknown;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(req: NextRequest) {
  const host = req.headers.get("host") || "";
  // No public endpoint: a production App Hosting deployment always returns 404.
  if (process.env.NODE_ENV!=="development" || process.env.K_SERVICE ||
      process.env.AKIGO_WEB_RIDE_LOCAL_PILOT_ENABLED!=="1" ||
      !["127.0.0.1","localhost"].includes(req.nextUrl.hostname) || !loopback.has(host) ||
      req.headers.get("origin")!==`http://${host}` ||
      req.headers.get("sec-fetch-site")!=="same-origin") return response({kind:"unavailable"},404);

  const mileagePath=process.env.AKIGO_WEB_RIDE_QUOTE_POLICY_PATH?.trim() || "";
  const browserKey=process.env.NEXT_PUBLIC_AKIGO_WEB_MAPS_BROWSER_KEY?.trim();
  const primary=process.env.AKIGO_WEB_RIDE_MAPS_SERVER_KEY?.trim() || process.env.GOOGLE_MAPS_SERVER_KEY?.trim();
  const places=process.env.AKIGO_WEB_RIDE_PLACES_SERVER_KEY?.trim() || process.env.GOOGLE_PLACES_API_KEY?.trim();
  const apiKey=primary || (process.env.AKIGO_WEB_RIDE_TRY_EXISTING_PLACES_KEY==="1" ? places : "");
  if(!mileagePath) return response({kind:"unavailable",reason:"quote_policy_not_loaded"},503);
  if(!apiKey || apiKey===browserKey) return response({kind:"unavailable",reason:"maps_key_not_loaded"},503);
  if(!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return response({kind:"unavailable"},415);
  }
  const input=await payload(req);
  if(!matchesPilotInput(input)) return response({kind:"unavailable",reason:"invalid_addresses"});
  const now=Date.now();
  while(attempts.length && now-attempts[0]>=3_600_000) attempts.shift();
  if(active || now-lastRequest<12000 || attempts.length>=6) return response({kind:"unavailable"},429);
  active=true;
  lastRequest=now;
  attempts.push(now);
  try {
    const db=getAdminDb();
    if(getApps()[0]?.options.projectId!=="akigo-9ad3b") return response({kind:"unavailable",reason:"pricing_read_failed"},503);
    return response(await estimateLocalAirportRide({input,db,apiKey,mileagePath}));
  } catch {
    return response({kind:"unavailable",reason:"pricing_read_failed"},503);
  } finally { active=false; }
}
