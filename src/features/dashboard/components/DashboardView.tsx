"use client";

import { CloudSun, Heart, LineChart, LocateFixed, Star } from "lucide-react";

import { BottomNav } from "@/components/layout/BottomNav";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { PageHeader } from "@/components/shared/PageHeader";
import { ErrorState } from "@/components/shared/ErrorState";
import { FavoriteCities } from "@/features/favorites/components/FavoriteCities";
import { TemperatureChart } from "@/features/charts/components/TemperatureChart";
import { TemperatureChartSkeleton } from "@/features/charts/components/TemperatureChartSkeleton";
import { SearchBar } from "@/features/search/components/SearchBar";
import { AiSummaryCard } from "@/features/weather/components/AiSummaryCard";
import { CurrentWeatherCard, CurrentWeatherCardSkeleton } from "@/features/weather/components/CurrentWeatherCard";
import { DailyForecastList, DailyForecastListSkeleton } from "@/features/weather/components/DailyForecastList";
import { HourlyForecastList, HourlyForecastListSkeleton } from "@/features/weather/components/HourlyForecastList";
import { WeatherHighlights, WeatherHighlightsSkeleton } from "@/features/weather/components/WeatherHighlights";
import { TEMPERATURE_UNIT_SYMBOL } from "@/features/weather/constants/units";
import { useSelectedLocation } from "@/features/weather/hooks/useSelectedLocation";
import { useWeather } from "@/features/weather/hooks/useWeather";
import type { PlaceSummary } from "@/types/location";

import { SectionHeading } from "./SectionHeading";

export function DashboardView() {
  const { location, setLocation, isDetectingLocation } = useSelectedLocation();
  const { data: weather, isPending, isError, refetch } = useWeather({
    latitude: location.latitude,
    longitude: location.longitude,
    enabled: !isDetectingLocation,
  });

  function handleSelectLocation(place: PlaceSummary) {
    setLocation(place);
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar searchHref="#search" />

      <div className="mx-auto flex w-full max-w-7xl flex-1">
        <Sidebar />

        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-4 py-8 pb-24 sm:px-6 lg:pb-8">
          <PageHeader title="Dashboard" description="Your live weather overview, updated in real time." />

          {isDetectingLocation ? (
            <div
              role="status"
              className="-mt-6 flex items-center gap-2 text-sm text-muted-foreground"
            >
              <LocateFixed aria-hidden="true" className="size-4 animate-pulse text-primary" />
              Detecting your location…
            </div>
          ) : null}

          <section id="search" aria-label="Search for a city" className="scroll-mt-20">
            <SearchBar size="lg" onSelect={handleSelectLocation} placeholder="Search for a city…" />
          </section>

          {isError ? (
            <ErrorState
              title="Couldn't load the forecast"
              description="We couldn't reach the weather service for this location. Please try again."
              onRetry={() => refetch()}
            />
          ) : (
            <>
              <section id="current" aria-label="Current weather" className="scroll-mt-20">
                {isPending || !weather ? (
                  <CurrentWeatherCardSkeleton />
                ) : (
                  <div className="flex flex-col gap-4">
                    <CurrentWeatherCard weather={weather} place={location} />
                    {weather.aiSummary ? <AiSummaryCard summary={weather.aiSummary} /> : null}
                  </div>
                )}
              </section>

              <section id="forecast" aria-label="Forecast" className="scroll-mt-20">
                <SectionHeading icon={CloudSun} title="Forecast" description="Hourly trend and the week ahead" />
                <div className="flex flex-col gap-6">
                  {isPending || !weather ? (
                    <HourlyForecastListSkeleton />
                  ) : (
                    <HourlyForecastList hourly={weather.hourly} units={weather.units} />
                  )}
                  {isPending || !weather ? (
                    <DailyForecastListSkeleton />
                  ) : (
                    <DailyForecastList daily={weather.daily} units={weather.units} />
                  )}
                </div>
              </section>

              <section id="trends" aria-label="Temperature trend chart" className="scroll-mt-20">
                <SectionHeading icon={LineChart} title="Trends" description="Next 24 hours, at a glance" />
                {isPending || !weather ? (
                  <TemperatureChartSkeleton />
                ) : (
                  <TemperatureChart hourly={weather.hourly} unitSymbol={TEMPERATURE_UNIT_SYMBOL[weather.units]} />
                )}
              </section>

              <section id="highlights" aria-label="Weather highlights" className="scroll-mt-20">
                <SectionHeading icon={Star} title="Highlights" description="Wind, pressure, and more" />
                {isPending || !weather ? <WeatherHighlightsSkeleton /> : <WeatherHighlights weather={weather} />}
              </section>
            </>
          )}

          <section id="favorites" aria-label="Favorite cities" className="scroll-mt-20">
            <SectionHeading icon={Heart} title="Favorites" description="Your pinned cities, saved on this device" />
            <FavoriteCities onSelect={handleSelectLocation} />
          </section>
        </main>
      </div>

      <BottomNav />
    </div>
  );
}
