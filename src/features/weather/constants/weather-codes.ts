export type WeatherTheme = "sunny" | "cloudy" | "rain" | "snow" | "night";

interface WeatherConditionMeta {
  label: string;
  theme: Exclude<WeatherTheme, "night">;
}

/**
 * Open-Meteo / WMO weather interpretation codes.
 * https://open-meteo.com/en/docs (WMO Weather interpretation codes)
 */
const WEATHER_CODE_META: Record<number, WeatherConditionMeta> = {
  0: { label: "Clear sky", theme: "sunny" },
  1: { label: "Mainly clear", theme: "sunny" },
  2: { label: "Partly cloudy", theme: "cloudy" },
  3: { label: "Overcast", theme: "cloudy" },
  45: { label: "Fog", theme: "cloudy" },
  48: { label: "Depositing rime fog", theme: "cloudy" },
  51: { label: "Light drizzle", theme: "rain" },
  53: { label: "Moderate drizzle", theme: "rain" },
  55: { label: "Dense drizzle", theme: "rain" },
  56: { label: "Light freezing drizzle", theme: "rain" },
  57: { label: "Dense freezing drizzle", theme: "rain" },
  61: { label: "Slight rain", theme: "rain" },
  63: { label: "Moderate rain", theme: "rain" },
  65: { label: "Heavy rain", theme: "rain" },
  66: { label: "Light freezing rain", theme: "rain" },
  67: { label: "Heavy freezing rain", theme: "rain" },
  71: { label: "Slight snow fall", theme: "snow" },
  73: { label: "Moderate snow fall", theme: "snow" },
  75: { label: "Heavy snow fall", theme: "snow" },
  77: { label: "Snow grains", theme: "snow" },
  80: { label: "Slight rain showers", theme: "rain" },
  81: { label: "Moderate rain showers", theme: "rain" },
  82: { label: "Violent rain showers", theme: "rain" },
  85: { label: "Slight snow showers", theme: "snow" },
  86: { label: "Heavy snow showers", theme: "snow" },
  95: { label: "Thunderstorm", theme: "rain" },
  96: { label: "Thunderstorm with slight hail", theme: "rain" },
  99: { label: "Thunderstorm with heavy hail", theme: "rain" },
};

const FALLBACK_META: WeatherConditionMeta = {
  label: "Unknown",
  theme: "cloudy",
};

export function getWeatherConditionMeta(code: number): WeatherConditionMeta {
  return WEATHER_CODE_META[code] ?? FALLBACK_META;
}

export function getWeatherTheme(code: number, isDay: boolean): WeatherTheme {
  if (!isDay) return "night";
  return getWeatherConditionMeta(code).theme;
}

export function getWeatherLabel(code: number): string {
  return getWeatherConditionMeta(code).label;
}

export function isPrecipitationCode(code: number): boolean {
  const theme = getWeatherConditionMeta(code).theme;
  return theme === "rain" || theme === "snow";
}
