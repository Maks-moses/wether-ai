import { useQuery } from "@tanstack/react-query";

import { getWeatherData } from "../api/weather.service";
import { DEFAULT_FORECAST_DAYS, DEFAULT_UNITS } from "../constants/units";
import { weatherQueryKeys } from "../constants/query-keys";
import type { WeatherServiceError } from "../lib/errors";

export interface UseWeatherOptions {
  latitude: number;
  longitude: number;
  units?: "metric" | "imperial";
  enabled?: boolean;
}

export function useWeather({ latitude, longitude, units = DEFAULT_UNITS, enabled = true }: UseWeatherOptions) {
  const params = { lat: latitude, lon: longitude, units, days: DEFAULT_FORECAST_DAYS };

  return useQuery({
    queryKey: weatherQueryKeys.detail(params),
    queryFn: () => getWeatherData(params),
    enabled,
  });
}

export type { WeatherServiceError };
