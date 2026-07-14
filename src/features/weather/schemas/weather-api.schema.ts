import { z } from "zod";

/**
 * Validates the untrusted response from the weather-ai.co API before it
 * enters the app. Keeping this in one place means a future upstream schema
 * change fails loudly at the boundary instead of silently corrupting the UI.
 */
export const weatherApiCurrentSchema = z.object({
  time: z.string(),
  interval: z.number(),
  temperature: z.number(),
  windspeed: z.number(),
  winddirection: z.number(),
  is_day: z.union([z.literal(0), z.literal(1)]),
  weathercode: z.number(),
});

export const weatherApiDailySchema = z.object({
  date: z.string(),
  temp_max: z.number(),
  temp_min: z.number(),
  precipitation: z.number(),
  weathercode: z.number(),
});

export const weatherApiHourlySchema = z.object({
  time: z.string(),
  temp: z.number(),
  precipitation: z.number(),
  weathercode: z.number(),
});

export const weatherApiResponseSchema = z.object({
  lat: z.number(),
  lon: z.number(),
  units: z.enum(["metric", "imperial"]),
  days: z.number(),
  current: weatherApiCurrentSchema,
  daily: z.array(weatherApiDailySchema),
  hourly: z.array(weatherApiHourlySchema),
  ai_summary: z.string().nullable(),
});

export type WeatherApiResponseSchema = z.infer<typeof weatherApiResponseSchema>;
