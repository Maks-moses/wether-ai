import { z } from "zod";

import { placeSummarySchema } from "@/types/location.schema";

export const recentSearchSchema = placeSummarySchema;
export const recentSearchesSchema = z.array(recentSearchSchema).max(8);
