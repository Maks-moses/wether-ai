import type { z } from "zod";

import type {
  weatherApiCurrentSchema,
  weatherApiDailySchema,
  weatherApiHourlySchema,
  weatherApiResponseSchema,
} from "../schemas/weather-api.schema";

export type WeatherApiCurrent = z.infer<typeof weatherApiCurrentSchema>;
export type WeatherApiDaily = z.infer<typeof weatherApiDailySchema>;
export type WeatherApiHourly = z.infer<typeof weatherApiHourlySchema>;
export type WeatherApiResponse = z.infer<typeof weatherApiResponseSchema>;
