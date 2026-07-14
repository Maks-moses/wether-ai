import type { WeatherTheme } from "../constants/weather-codes";

export interface WeatherDataParams {
  lat: number;
  lon: number;
  days?: number;
  ai?: boolean;
  units?: "metric" | "imperial";
  lang?: string;
}

export interface CurrentWeather {
  time: string;
  interval: number;
  temperature: number;
  feelsLike: number;
  windSpeed: number;
  windDirection: number;
  isDay: boolean;
  weatherCode: number;
  theme: WeatherTheme;
  conditionLabel: string;
}

export interface DailyForecast {
  date: string;
  maxTemperature: number;
  minTemperature: number;
  precipitation: number;
  weatherCode: number;
  theme: WeatherTheme;
  conditionLabel: string;
  sunrise: Date | null;
  sunset: Date | null;
}

export interface HourlyForecast {
  time: string;
  temperature: number;
  precipitation: number;
  weatherCode: number;
  theme: WeatherTheme;
}

export interface Weather {
  latitude: number;
  longitude: number;
  units: "metric" | "imperial";
  current: CurrentWeather;
  daily: DailyForecast[];
  hourly: HourlyForecast[];
  aiSummary: string | null;
}
