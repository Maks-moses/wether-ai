import type { WeatherDataParams } from "../types/weather.types";

export const weatherQueryKeys = {
  all: ["weather"] as const,
  detail: (params: WeatherDataParams) =>
    [...weatherQueryKeys.all, params.lat, params.lon, params.units ?? "metric", params.days ?? 7] as const,
  geoIp: () => [...weatherQueryKeys.all, "geo-ip"] as const,
};
