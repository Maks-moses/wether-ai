export const DEFAULT_UNITS = "metric" as const;
export const DEFAULT_FORECAST_DAYS = 7;
export const DEFAULT_LANGUAGE = "en";

export const TEMPERATURE_UNIT_SYMBOL: Record<"metric" | "imperial", string> = {
  metric: "°C",
  imperial: "°F",
};

export const WIND_SPEED_UNIT_SYMBOL: Record<"metric" | "imperial", string> = {
  metric: "km/h",
  imperial: "mph",
};
