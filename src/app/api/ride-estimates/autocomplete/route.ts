import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const PLACES = "https://places.googleapis.com/v1/places:autocomplete";
const loopback = new Set(["127.0.0.1:3000","127.0.0.1:3001"]);
const noStore = {"Cache-Control":"no-store"};
const attempts:number[] = [];
let inFlight=0;

function reply(suggestions:string[], source:"google"|"unavailable", status=200) {
  return NextResponse.json({suggestions,source},{status,headers:noStore});
}
async function readInput(req:NextRequest) {
  if (!req.body || req.headers.get("content-type")?.split(";")[0].trim().toLowerCase()!=="application/json") return "";
  const reader = req.body.getReader();
  const decoder = new TextDecoder("utf-8",{fatal:true});
  let bytes=0;
  let raw="";
  try {
    for (;;) {
      const {value,done}=await reader.read();
      if(done) break;
      bytes+=value.byteLength;
      if(bytes>1024) { void reader.cancel().catch(()=>{}); return ""; }
      raw+=decoder.decode(value,{stream:true});
    }
    const body=JSON.parse(raw+decoder.decode()) as {input?:unknown}|null;
    if (!body || Array.isArray(body) || typeof body!=="object" ||
        Object.keys(body).length!==1 || typeof body.input!=="string" ||
        /[\x00-\x1f\x7f]/.test(body.input)) return "";
    const value=body.input.trim();
    return value.length>=3 && value.length<=140 ? value : "";
  } catch {
    return "";
  } finally { reader.releaseLock(); }
}

export async function POST(req:NextRequest) {
  const host=req.headers.get("host")||"";
  // Development only, with exactly the ports allowed for the Mac's website preview.
  if (process.env.NODE_ENV!=="development" || process.env.K_SERVICE ||
      process.env.AKIGO_WEB_RIDE_LOCAL_PILOT_ENABLED!=="1" ||
      !["127.0.0.1","localhost"].includes(req.nextUrl.hostname) || !loopback.has(host) ||
      req.headers.get("origin")!==`http://${host}` ||
      req.headers.get("sec-fetch-site")!=="same-origin") return reply([],"unavailable",404);
  const input=await readInput(req);
  if (!input) return reply([],"unavailable",400);
  const key=(process.env.AKIGO_WEB_RIDE_PLACES_SERVER_KEY ||
    process.env.GOOGLE_PLACES_API_KEY || process.env.AKIGO_WEB_RIDE_MAPS_SERVER_KEY || "").trim();
  if (!key || key===process.env.NEXT_PUBLIC_AKIGO_WEB_MAPS_BROWSER_KEY?.trim()) {
    return reply([],"unavailable",503);
  }

  const now=Date.now();
  while(attempts.length && now-attempts[0]>=3_600_000) attempts.shift();
  if (inFlight>=2 || attempts.length>=100) return reply([],"unavailable",429);
  attempts.push(now);
  inFlight++;
  try {
    const response=await fetch(PLACES,{
      method:"POST",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(5000),
      headers:{"Content-Type":"application/json","X-Goog-Api-Key":key,
        "X-Goog-FieldMask":"suggestions.placePrediction.text.text"},
      body:JSON.stringify({input,includedRegionCodes:["us"],languageCode:"en"}),
    });
    if (!response.ok) return reply([],"unavailable",502);
    const body=await response.json() as {suggestions?:{placePrediction?:{text?:{text?:unknown}}}[]};
    const list=Array.isArray(body.suggestions)?body.suggestions:[];
    const labels=list.slice(0,8).map((item)=>item?.placePrediction?.text?.text)
      .filter((value):value is string=>typeof value==="string" &&
        value.length<=180 && !/[\x00-\x1f\x7f]/.test(value))
      .map((value)=>value.trim()).filter(Boolean);
    return reply([...new Set(labels)].slice(0,5),"google");
  } catch { return reply([],"unavailable",502); }
  finally { inFlight--; }
}
