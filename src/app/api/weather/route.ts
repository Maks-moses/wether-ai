import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const WEATHER_API_BASE_URL = process.env.WEATHER_API_URL ?? "https://api.weather-ai.co/v1";
const WEATHER_API_KEY = process.env.WEATHER_API_KEY ?? "";

const weatherQuerySchema = z.object({
  lat: z.coerce.number(),
  lon: z.coerce.number(),
  units: z.enum(["metric", "imperial"]).optional(),
  days: z.coerce.number().optional(),
  ai: z.enum(["true", "false"]).optional(),
  lang: z.string().optional(),
});

/**
 * Proxies /weather server-side so the API key never reaches the browser.
 * Mirrors the /api/weather-geo route's pattern.
 */
export async function GET(request: NextRequest) {
  const queryResult = weatherQuerySchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));

  if (!queryResult.success) {
    return NextResponse.json({ message: "Missing or invalid lat/lon." }, { status: 400 });
  }

  try {
    const url = new URL(`${WEATHER_API_BASE_URL}/weather`);
    for (const [key, value] of Object.entries(queryResult.data)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }

    const response = await fetch(url.toString(), {
      headers: { Authorization: `Bearer wai_live_${WEATHER_API_KEY}` },
      cache: "no-store",
    });

    const body = await response.json();

    if (!response.ok) {
      return NextResponse.json({ message: body?.error ?? "Failed to fetch weather." }, { status: response.status });
    }

    return NextResponse.json(body);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Unable to fetch weather." }, { status: 500 });
  }
}
