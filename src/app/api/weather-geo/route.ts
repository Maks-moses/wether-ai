import { NextRequest, NextResponse } from "next/server";

const WEATHER_API_BASE_URL = process.env.WEATHER_API_URL ?? "https://api.weather-ai.co/v1";
const WEATHER_API_KEY = process.env.WEATHER_API_KEY ?? "";

/**
 * Proxies /weather-geo server-side for two reasons:
 * 1. The upstream API returns the visitor's city/region/country as response
 *    headers (X-City, X-Region, X-Country), and it never sends
 *    Access-Control-Expose-Headers — browsers silently hide non-safelisted
 *    response headers from JS on cross-origin requests, so calling this
 *    directly from the client always resolved `geo` to nothing.
 * 2. Calling it from our own server means `ip=auto` would detect *our*
 *    server's IP, not the visitor's — so instead we forward the real client
 *    IP (from the platform's X-Forwarded-For header) explicitly.
 */
export async function GET(request: NextRequest) {
  const clientIp = getClientIp(request);
  const days = request.nextUrl.searchParams.get("days") ?? "7";
  const units = request.nextUrl.searchParams.get("units") ?? "metric";

  try {
    const url = new URL(`${WEATHER_API_BASE_URL}/weather-geo`);
    url.searchParams.set("ip", clientIp ?? "auto");
    url.searchParams.set("days", days);
    url.searchParams.set("units", units);

    const response = await fetch(url.toString(), {
      headers: { Authorization: `Bearer wai_live_${WEATHER_API_KEY}` },
      cache: "no-store",
    });

    const body = await response.json();

    if (!response.ok) {
      return NextResponse.json({ message: body?.error ?? "Failed to fetch weather." }, { status: response.status });
    }

    const geo = {
      city: response.headers.get("x-city"),
      region: response.headers.get("x-region"),
      countryCode: response.headers.get("x-country"),
    };

    return NextResponse.json({ weather: body, geo });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Unable to detect location." }, { status: 500 });
  }
}

function getClientIp(request: NextRequest): string | null {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0]?.trim() ?? null;

  return request.headers.get("x-real-ip");
}
