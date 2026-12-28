import "server-only";
import { NextResponse, type NextRequest } from "next/server";

const version = "investors-3";
const role = "akigo-website";
const bridge = "https://akigo-investor-bridge-1020345244655.us-east4.run.app";
const expectedAccount = "firebase-app-hosting-compute@akigo-9ad3b.iam.gserviceaccount.com";
const metadata = "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/";
const routes: Record<string, string> = {"POST /inquiries": "/intake", "GET /ready": "/ready"};
const headers = {"Cache-Control":"private, no-store", "X-Content-Type-Options":"nosniff"};

export function reply(status:number, data:Record<string,unknown>) {
  return NextResponse.json({...data,version},{status,headers});
}
export function unavailable() {
  return reply(503,{ok:false,message:"Investor service is temporarily unavailable. Please try again later."});
}
export function denied() {
  return reply(403,{ok:false,message:"This Website Studio session cannot access investor records."});
}
export function isCloud() {
  return process.env.NODE_ENV === "production" &&
    process.env.INVESTOR_CLOUD_ENABLED === "true" && process.env.K_SERVICE === role &&
    !process.env.GOOGLE_APPLICATION_CREDENTIALS && !process.env.FIREBASE_AUTH_EMULATOR_HOST &&
    !process.env.FIRESTORE_EMULATOR_HOST && !process.env.INVESTOR_PREVIEW_SECRET;
}

async function readMeta(path:string) {
  const response = await fetch(metadata + path, {
    headers:{"Metadata-Flavor":"Google"},signal:AbortSignal.timeout(4000),
    cache:"no-store",redirect:"error"
  });
  if (!response.ok || response.headers.get("Metadata-Flavor")!=="Google") throw Error("Identity unavailable");
  return (await response.text()).trim();
}

async function limited(request:NextRequest) {
  if (request.method==="GET") return undefined;
  if (Number(request.headers.get("content-length"))>24000) throw new RangeError();
  const reader=request.body?.getReader();
  if (!reader) return "";
  const chunks:Buffer[]=[];
  let size=0;
  for (;;) {
    const {done,value}=await reader.read();
    if (done) break;
    if ((size+=value.byteLength)>24000) {
      void reader.cancel().catch(()=>{});
      throw new RangeError();
    }
    chunks.push(Buffer.from(value));
  }
  return new TextDecoder("utf-8",{fatal:true}).decode(Buffer.concat(chunks));
}

export async function investorForward(request:NextRequest, path:string, session?:string) {
  const local = process.env.NODE_ENV==="development" && !!process.env.INVESTOR_PREVIEW_SECRET;
  const key=request.method+" "+path;
  if (!Object.prototype.hasOwnProperty.call(routes,key) || (!local && !isCloud())) return unavailable();
  if (request.method!=="GET" && !/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type")||""))
    return reply(415,{ok:false,message:"Submit the form as JSON."});
  let body:string|undefined;
  try { body=await limited(request); }
  catch(e) { return reply(e instanceof RangeError?413:400,{ok:false,message:"Check your submission and try again."}); }
  try {
    const url=local ? "http://127.0.0.1:3027"+routes[key] : bridge+path;
    const outgoing:Record<string,string>={"Content-Type":"application/json"};
    if (local) {
      outgoing.Authorization="Bearer "+process.env.INVESTOR_PREVIEW_SECRET;
    } else {
      if (await readMeta("email")!==expectedAccount) return unavailable();
      if (path==="/management" || path==="/workspace") {
        if (!session?.startsWith("Bearer ")) return denied();
        outgoing["x-akigo-session"]=session.slice(7);
      }
      outgoing.Authorization="Bearer "+await readMeta("identity?audience="+encodeURIComponent(bridge));
    }
    const result=await fetch(url,{
      method:request.method,headers:outgoing,body,cache:"no-store",redirect:"error",
      signal:AbortSignal.timeout(local?6000:48000)
    });
    const value=await result.json();
    if (!local && value?.version!==version) return unavailable();
    if (!result.ok || value?.ok!==true) {
      if (![400,403,404,409,413,415,429].includes(result.status)) return unavailable();
      return reply(result.status,{ok:false,message:value?.message||"Request could not be completed."});
    }
    if (path==="/inquiries") {
      if (result.status!==201 || typeof value.referenceId!=="string") return unavailable();
      return reply(201,{ok:true,referenceId:value.referenceId});
    }
    if (path==="/ready") return reply(200,{ok:true,enabled:value.enabled===true});
    return reply(result.status,{...value,mode:local?"preview":"cloud"});
  } catch { return unavailable(); }
}
