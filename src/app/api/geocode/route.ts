import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
const RESULT_LIMIT = 6;

const searchQuerySchema = z.string().trim().min(2).max(200);

export async function GET(request: NextRequest) {
  const queryResult = searchQuerySchema.safeParse(request.nextUrl.searchParams.get("q"));

  if (!queryResult.success) {
    return NextResponse.json(
      { message: "Query parameter 'q' must be at least 2 characters." },
      { status: 400 }
    );
  }

  try {
    const url = new URL(NOMINATIM_URL);
    url.searchParams.set("q", queryResult.data);
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("limit", String(RESULT_LIMIT));
    url.searchParams.set("addressdetails", "1");

    const response = await fetch(url.toString(), {
      headers: {
        "User-Agent": "skyline-weather-dashboard/1.0",
      },
      next: {
        revalidate: 60 * 60 * 24,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch locations.");
    }

    const data = (await response.json()) as NominatimSearchResult[];

    const locations = data.map((item) => {
      const address = item.address ?? {};
      const cityName = item.name ?? address.city ?? address.town ?? address.village ?? address.municipality ?? item.display_name.split(",")[0];

      return {
        id: String(item.place_id),
        name: cityName,
        displayName: item.display_name,
        latitude: Number(item.lat),
        longitude: Number(item.lon),
        country: address.country ?? "",
        countryCode: address.country_code ?? "",
        state: address.state ?? "",
      };
    });

    return NextResponse.json(locations);
  } catch (error) {
    console.error(error);

    return NextResponse.json({ message: "Unable to fetch locations." }, { status: 500 });
  }
}
