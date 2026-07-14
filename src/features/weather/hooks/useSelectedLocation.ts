"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo } from "react";

import { useLocalStorageState } from "@/hooks/use-local-storage-state";
import { STORAGE_KEYS } from "@/lib/storage-keys";
import { placeSummarySchema } from "@/types/location.schema";
import type { PlaceSummary } from "@/types/location";

import { DEFAULT_LOCATION } from "../constants/default-location";
import { weatherQueryKeys } from "../constants/query-keys";
import { DEFAULT_FORECAST_DAYS, DEFAULT_UNITS } from "../constants/units";
import { useIpLocatedWeather } from "./useIpLocatedWeather";

const lastLocationSchema = placeSummarySchema.nullable();

/**
 * The active dashboard location lives in the URL (shareable, back/forward
 * friendly) and mirrors to localStorage so a return visit without query
 * params resumes where the user left off. On a visitor's first-ever visit
 * (nothing in the URL or storage yet), it auto-detects a starting city from
 * their IP via /weather-geo instead of hardcoding one.
 */
export function useSelectedLocation() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const { value: lastLocation, setValue: setLastLocation, isHydrated } = useLocalStorageState(
    STORAGE_KEYS.lastLocation,
    lastLocationSchema,
    null
  );

  const locationFromUrl = useMemo(() => parseLocationFromParams(searchParams), [searchParams]);
  const shouldAutoDetect = isHydrated && !locationFromUrl && lastLocation === null;

  const geoQuery = useIpLocatedWeather({ enabled: shouldAutoDetect });

  const setLocation = useCallback(
    (place: PlaceSummary) => {
      setLastLocation(place);
      const params = new URLSearchParams();
      params.set("lat", place.latitude.toString());
      params.set("lon", place.longitude.toString());
      params.set("name", place.name);
      router.replace(`/dashboard?${params.toString()}`, { scroll: false });
    },
    [router, setLastLocation]
  );

  // Resolve the one-shot IP geolocation bootstrap once it settles.
  useEffect(() => {
    if (!shouldAutoDetect) return;

    if (geoQuery.data) {
      queryClient.setQueryData(
        weatherQueryKeys.detail({
          lat: geoQuery.data.place.latitude,
          lon: geoQuery.data.place.longitude,
          units: DEFAULT_UNITS,
          days: DEFAULT_FORECAST_DAYS,
        }),
        geoQuery.data.weather
      );
      setLocation(geoQuery.data.place);
    } else if (geoQuery.isError) {
      setLocation(DEFAULT_LOCATION);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldAutoDetect, geoQuery.data, geoQuery.isError]);

  // A returning visitor navigating to /dashboard with no query string yet — reflect their saved city in the URL.
  useEffect(() => {
    if (!locationFromUrl && isHydrated && lastLocation) {
      setLocation(lastLocation);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHydrated, lastLocation]);

  const location = locationFromUrl ?? lastLocation ?? DEFAULT_LOCATION;
  const isDetectingLocation = shouldAutoDetect && geoQuery.isPending;

  return { location, setLocation, isDetectingLocation };
}

function parseLocationFromParams(searchParams: URLSearchParams): PlaceSummary | null {
  const lat = Number(searchParams.get("lat"));
  const lon = Number(searchParams.get("lon"));
  const name = searchParams.get("name");

  if (!name || Number.isNaN(lat) || Number.isNaN(lon)) return null;

  return {
    id: `${lat},${lon}`,
    name,
    displayName: name,
    country: "",
    countryCode: "",
    state: "",
    latitude: lat,
    longitude: lon,
  };
}
