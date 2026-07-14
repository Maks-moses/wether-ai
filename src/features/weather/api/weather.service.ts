import { getCountryName } from "@/lib/format";
import { toPlaceId } from "@/types/location";
import type { PlaceSummary } from "@/types/location";

import { DEFAULT_FORECAST_DAYS, DEFAULT_UNITS } from "../constants/units";
import { toWeatherServiceError } from "../lib/errors";
import { mapWeatherResponse } from "../lib/utils";
import { weatherApiResponseSchema } from "../schemas/weather-api.schema";
import { parseGeoHeaders } from "../schemas/weather-geo.schema";
import type { Weather, WeatherDataParams } from "../types/weather.types";
import { weatherApiClient } from "./weather.client";

export async function getWeatherData(params: WeatherDataParams): Promise<Weather> {
  try {
    const { data } = await weatherApiClient.get("/weather", { params });
    const parsed = weatherApiResponseSchema.parse(data);
    return mapWeatherResponse(parsed);
  } catch (error) {
    throw toWeatherServiceError(error);
  }
}

export interface IpLocatedWeather {
  weather: Weather;
  place: PlaceSummary;
}

/**
 * Resolves the caller's location from their IP and returns weather for it in
 * one round trip. Goes through our own /api/weather-geo route rather than
 * calling weather-ai.co directly: the upstream API reports geo metadata via
 * response headers without exposing them for cross-origin JS, so a direct
 * browser call can read the weather body but never the city/region/country.
 */
export async function getWeatherByIp(): Promise<IpLocatedWeather> {
  try {
    const response = await fetch(`/api/weather-geo?units=${DEFAULT_UNITS}&days=${DEFAULT_FORECAST_DAYS}`);
    const body = await response.json();

    if (!response.ok) {
      throw new Error(typeof body?.message === "string" ? body.message : "Failed to detect location.");
    }

    const geo = parseGeoHeaders(body.geo);
    if (!geo) {
      throw new Error("Location metadata was missing or malformed.");
    }

    const parsed = weatherApiResponseSchema.parse(body.weather);
    const weather = mapWeatherResponse(parsed);

    const place: PlaceSummary = {
      id: toPlaceId(weather.latitude, weather.longitude),
      name: geo.city,
      displayName: [geo.city, geo.region, getCountryName(geo.countryCode)].filter(Boolean).join(", "),
      country: getCountryName(geo.countryCode),
      countryCode: geo.countryCode.toLowerCase(),
      state: geo.region,
      latitude: weather.latitude,
      longitude: weather.longitude,
    };

    return { weather, place };
  } catch (error) {
    throw toWeatherServiceError(error);
  }
}
