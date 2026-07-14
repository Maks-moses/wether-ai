import { Skeleton } from "@/components/ui/skeleton";
import { CurrentWeatherCardSkeleton } from "@/features/weather/components/CurrentWeatherCard";
import { DailyForecastListSkeleton } from "@/features/weather/components/DailyForecastList";
import { HourlyForecastListSkeleton } from "@/features/weather/components/HourlyForecastList";
import { WeatherHighlightsSkeleton } from "@/features/weather/components/WeatherHighlights";
import { TemperatureChartSkeleton } from "@/features/charts/components/TemperatureChartSkeleton";

export function DashboardSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-8 pb-24 sm:px-6 lg:pb-8">
      <Skeleton className="h-14 w-full rounded-2xl" />
      <CurrentWeatherCardSkeleton />
      <HourlyForecastListSkeleton />
      <TemperatureChartSkeleton />
      <DailyForecastListSkeleton />
      <WeatherHighlightsSkeleton />
    </div>
  );
}
