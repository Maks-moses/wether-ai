import { getSunTimes } from "@/lib/solar";
import { estimateFeelsLike } from "@/lib/thermal";
import { toPlaceId } from "@/types/location";
import type { PlaceSummary } from "@/types/location";

import { getWeatherLabel, getWeatherTheme } from "../constants/weather-codes";
import type { DailyForecast, HourlyForecast, Weather } from "../types/weather.types";

const MOCK_LATITUDE = 40.7128;
const MOCK_LONGITUDE = -74.006;
const HOURS_IN_FORECAST = 48;
const DAYS_IN_FORECAST = 7;

/** Realistic, deterministic sample data for the landing page preview and demo/storybook states. */
export function createMockWeather(): Weather {
  const now = new Date();
  const currentWeatherCode = 1;
  const currentTemperature = 23.4;
  const currentWindSpeed = 12;

  const hourly: HourlyForecast[] = Array.from({ length: HOURS_IN_FORECAST }, (_, index) => {
    const time = new Date(now.getTime() + index * 60 * 60 * 1000);
    const hourOfDay = time.getHours();
    const isDaylight = hourOfDay >= 6 && hourOfDay <= 19;
    const diurnalSwing = Math.sin(((hourOfDay - 6) / 24) * Math.PI * 2) * 5;
    const weatherCode = index % 17 === 0 ? 61 : index % 11 === 0 ? 2 : 0;

    return {
      time: time.toISOString(),
      temperature: Math.round((currentTemperature + diurnalSwing - 2) * 10) / 10,
      precipitation: weatherCode === 61 ? 1.2 : 0,
      weatherCode,
      theme: getWeatherTheme(weatherCode, isDaylight),
    };
  });

  const daily: DailyForecast[] = Array.from({ length: DAYS_IN_FORECAST }, (_, index) => {
    const date = new Date(now.getTime() + index * 24 * 60 * 60 * 1000);
    const isoDate = date.toISOString().slice(0, 10);
    const weatherCode = [1, 2, 61, 0, 3, 2, 0][index] ?? 1;
    const sunTimes = getSunTimes(date, MOCK_LATITUDE, MOCK_LONGITUDE);

    return {
      date: isoDate,
      maxTemperature: Math.round((26 - index * 0.6) * 10) / 10,
      minTemperature: Math.round((17 - index * 0.4) * 10) / 10,
      precipitation: weatherCode === 61 ? 3.4 : 0,
      weatherCode,
      theme: getWeatherTheme(weatherCode, true),
      conditionLabel: getWeatherLabel(weatherCode),
      sunrise: sunTimes.sunrise,
      sunset: sunTimes.sunset,
    };
  });

  return {
    latitude: MOCK_LATITUDE,
    longitude: MOCK_LONGITUDE,
    units: "metric",
    current: {
      time: now.toISOString(),
      interval: 900,
      temperature: currentTemperature,
      feelsLike: estimateFeelsLike(currentTemperature, currentWindSpeed),
      windSpeed: currentWindSpeed,
      windDirection: 210,
      isDay: true,
      weatherCode: currentWeatherCode,
      theme: getWeatherTheme(currentWeatherCode, true),
      conditionLabel: getWeatherLabel(currentWeatherCode),
    },
    daily,
    hourly,
    aiSummary:
      "Expect a mild, mostly sunny day with a light breeze from the southwest. A brief afternoon shower is possible — an umbrella wouldn't hurt.",
  };
}

export const MOCK_CITY_NAME = "New York";
export const MOCK_CITY_COUNTRY = "United States";

/** Place summary matching createMockWeather()'s fixed coordinates — used when a real fetch fails and sample data is shown instead. */
export function createMockPlace(): PlaceSummary {
  return {
    id: toPlaceId(MOCK_LATITUDE, MOCK_LONGITUDE),
    name: MOCK_CITY_NAME,
    displayName: `${MOCK_CITY_NAME}, ${MOCK_CITY_COUNTRY}`,
    country: MOCK_CITY_COUNTRY,
    countryCode: "us",
    state: "New York",
    latitude: MOCK_LATITUDE,
    longitude: MOCK_LONGITUDE,
  };
}
