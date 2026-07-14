import { z } from "zod";

/** Validates the geo metadata our /api/weather-geo proxy extracts from the upstream X-City/X-Region/X-Country headers. */
export const geoHeadersSchema = z.object({
  city: z.string().trim().min(1),
  region: z.string().trim(),
  countryCode: z.string().trim().length(2),
});

export type GeoHeaders = z.infer<typeof geoHeadersSchema>;

export function parseGeoHeaders(geo: unknown): GeoHeaders | null {
  const result = geoHeadersSchema.safeParse(geo);
  return result.success ? result.data : null;
}
