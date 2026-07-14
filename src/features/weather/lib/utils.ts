import { getSunTimes } from "@/lib/solar";
import { estimateFeelsLike } from "@/lib/thermal";

import { getWeatherLabel, getWeatherTheme } from "../constants/weather-codes";
import type { WeatherApiResponse } from "../types/weather-api.types";
import type { Weather } from "../types/weather.types";

export function mapWeatherResponse(data: WeatherApiResponse): Weather {
  const isDay = data.current.is_day === 1;
  const isMetric = data.units === "metric";

  return {
    latitude: data.lat,
    longitude: data.lon,
    units: data.units,

    current: {
      time: data.current.time,
      interval: data.current.interval,
      temperature: data.current.temperature,
      feelsLike: isMetric
        ? estimateFeelsLike(data.current.temperature, data.current.windspeed)
        : data.current.temperature,
      windSpeed: data.current.windspeed,
      windDirection: data.current.winddirection,
      isDay,
      weatherCode: data.current.weathercode,
      theme: getWeatherTheme(data.current.weathercode, isDay),
      conditionLabel: getWeatherLabel(data.current.weathercode),
    },

    daily: data.daily.map((day) => {
      const sunTimes = getSunTimes(new Date(`${day.date}T12:00:00Z`), data.lat, data.lon);

      return {
        date: day.date,
        maxTemperature: day.temp_max,
        minTemperature: day.temp_min,
        precipitation: day.precipitation,
        weatherCode: day.weathercode,
        theme: getWeatherTheme(day.weathercode, true),
        conditionLabel: getWeatherLabel(day.weathercode),
        sunrise: sunTimes.sunrise,
        sunset: sunTimes.sunset,
      };
    }),

    hourly: data.hourly.map((hour) => ({
      time: hour.time,
      temperature: hour.temp,
      precipitation: hour.precipitation,
      weatherCode: hour.weathercode,
      theme: getWeatherTheme(hour.weathercode, true),
    })),

    aiSummary: data.ai_summary,
  };
}
