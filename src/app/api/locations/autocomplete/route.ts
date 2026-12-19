import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const input = (request.nextUrl.searchParams.get("input") ?? "").trim();
  const state = (request.nextUrl.searchParams.get("state") ?? "").trim();
  const city = (request.nextUrl.searchParams.get("city") ?? "").trim();

  if (input.length < 3) return NextResponse.json({ suggestions: [] });
  if (input.length > 140 || state.length > 2 || city.length > 100) {
    return NextResponse.json({ suggestions: [] }, { status: 400 });
  }

  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) {
    return NextResponse.json({ error: "Address lookup is not configured" }, { status: 503 });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const query = [input, city, state].filter(Boolean).join(", ");
    const upstream = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "suggestions.placePrediction.text.text",
      },
      body: JSON.stringify({ input: query, includedRegionCodes: ["us"], languageCode: "en" }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!upstream.ok) {
      return NextResponse.json({ error: "Address suggestions are temporarily unavailable" }, { status: 502 });
    }
    const data = (await upstream.json()) as {
      suggestions?: Array<{ placePrediction?: { text?: { text?: string } } }>;
    };
    const suggestions = [...new Set((data.suggestions ?? [])
      .map((entry) => entry.placePrediction?.text?.text?.trim())
      .filter((value): value is string => Boolean(value)))].slice(0, 6);
    return NextResponse.json({ suggestions }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Address suggestions are temporarily unavailable" }, { status: 502 });
  } finally {
    clearTimeout(timeout);
  }
}
