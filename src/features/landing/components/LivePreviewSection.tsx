"use client";

import { createMockPlace, createMockWeather } from "@/features/weather/api/weather.mock";
import { AiSummaryCard } from "@/features/weather/components/AiSummaryCard";
import { CurrentWeatherCard, CurrentWeatherCardSkeleton } from "@/features/weather/components/CurrentWeatherCard";
import { HourlyForecastList, HourlyForecastListSkeleton } from "@/features/weather/components/HourlyForecastList";
import { useIpLocatedWeather } from "@/features/weather/hooks/useIpLocatedWeather";

export function LivePreviewSection() {
  const { data, isPending, isError } = useIpLocatedWeather({ enabled: true });

  const weather = data?.weather ?? (isError ? createMockWeather() : undefined);
  const place = data?.place ?? (isError ? createMockPlace() : undefined);

  return (
    <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 sm:pb-24">
      <div className="mb-8 text-center">
        <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          See it in action
        </h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          {isError
            ? "Live preview unavailable right now — showing sample data."
            : "Your live forecast, detected automatically — no search required."}
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {isPending || !weather || !place ? (
          <>
            <CurrentWeatherCardSkeleton />
            <HourlyForecastListSkeleton />
          </>
        ) : (
          <>
            <CurrentWeatherCard weather={weather} place={place} />
            {weather.aiSummary ? <AiSummaryCard summary={weather.aiSummary} /> : null}
            <HourlyForecastList hourly={weather.hourly} units={weather.units} />
          </>
        )}
      </div>
    </section>
  );
}
