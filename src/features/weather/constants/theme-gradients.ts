import type { WeatherTheme } from "./weather-codes";

export const WEATHER_THEME_GRADIENT: Record<WeatherTheme, string> = {
  sunny: "from-weather-sunny/30 via-weather-sunny/5 to-transparent",
  cloudy: "from-weather-cloudy/30 via-weather-cloudy/5 to-transparent",
  rain: "from-weather-rain/30 via-weather-rain/5 to-transparent",
  snow: "from-weather-snow/40 via-weather-snow/5 to-transparent",
  night: "from-weather-night/40 via-weather-night/10 to-transparent",
};
