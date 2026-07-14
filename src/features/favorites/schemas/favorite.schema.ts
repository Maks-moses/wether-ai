import { z } from "zod";

import { placeSummarySchema } from "@/types/location.schema";

export const favoriteCitySchema = placeSummarySchema.extend({
  addedAt: z.string(),
});

export const favoriteCitiesSchema = z.array(favoriteCitySchema);
