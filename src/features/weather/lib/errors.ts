export class WeatherServiceError extends Error {
  constructor(
    message: string,
    public readonly cause?: unknown
  ) {
    super(message);
    this.name = "WeatherServiceError";
  }
}

export function toWeatherServiceError(error: unknown): WeatherServiceError {
  if (error instanceof WeatherServiceError) return error;

  if (isAxiosLikeError(error)) {
    const status = error.response?.status;
    if (status === 400) return new WeatherServiceError("This location's coordinates look invalid.", error);
    if (status === 401) return new WeatherServiceError("The weather service rejected our API key.", error);
    if (status === 429) return new WeatherServiceError("Too many requests — please try again shortly.", error);
    if (status && status >= 500) return new WeatherServiceError("The weather service is temporarily unavailable.", error);
  }

  return new WeatherServiceError("Couldn't load weather data. Please try again.", error);
}

function isAxiosLikeError(error: unknown): error is { response?: { status?: number } } {
  return typeof error === "object" && error !== null && "isAxiosError" in error;
}
