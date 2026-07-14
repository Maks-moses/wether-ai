import type { Location } from "../types/location";
import { geocodingApiClient } from "./geocoding.client";

export async function searchCities(query: string): Promise<Location[]> {
  const { data } = await geocodingApiClient.get<Location[]>("/geocode", {
    params: { q: query },
  });

  return data;
}
