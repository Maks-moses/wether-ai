import { z } from "zod";

export const placeSummarySchema = z.object({
  id: z.string(),
  name: z.string(),
  displayName: z.string(),
  country: z.string(),
  countryCode: z.string(),
  state: z.string(),
  latitude: z.number(),
  longitude: z.number(),
});
