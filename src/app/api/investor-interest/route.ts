import type { NextRequest } from "next/server";
import { investorForward, isCloud, unavailable } from "@/lib/investor-cloud";
export const runtime="nodejs";
export const dynamic="force-dynamic";

export async function POST(request:NextRequest) {
  return investorForward(request,"/inquiries");
}
export async function GET(request:NextRequest) {
  return isCloud()?investorForward(request,"/ready"):unavailable();
}
