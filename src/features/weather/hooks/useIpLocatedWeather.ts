import { useQuery } from "@tanstack/react-query";

import { getWeatherByIp } from "../api/weather.service";
import { weatherQueryKeys } from "../constants/query-keys";

const GEO_CACHE_TIME_MS = 5 * 60 * 1000;

interface UseIpLocatedWeatherOptions {
  enabled: boolean;
}

/**
 * IP geolocation bootstrap. Cached briefly (rather than gc'd instantly) so
 * that a landing-page preview and a same-session /dashboard auto-detect
 * reuse one request instead of hitting /weather-geo twice.
 */
export function useIpLocatedWeather({ enabled }: UseIpLocatedWeatherOptions) {
  return useQuery({
    queryKey: weatherQueryKeys.geoIp(),
    queryFn: getWeatherByIp,
    enabled,
    retry: 1,
    staleTime: Infinity,
    gcTime: GEO_CACHE_TIME_MS,
  });
}
