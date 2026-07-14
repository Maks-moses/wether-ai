import { Skeleton } from "@/components/ui/skeleton";
import { formatHour } from "@/lib/format";

import { TEMPERATURE_UNIT_SYMBOL } from "../constants/units";
import type { HourlyForecast } from "../types/weather.types";
import { WeatherIcon } from "./WeatherIcon";

const VISIBLE_HOURS = 24;

interface HourlyForecastListProps {
  hourly: HourlyForecast[];
  units: "metric" | "imperial";
}

export function HourlyForecastList({ hourly, units }: HourlyForecastListProps) {
  const unitSymbol = TEMPERATURE_UNIT_SYMBOL[units];

  return (
    <div className="scrollbar-none -mx-1 flex gap-3 overflow-x-auto px-1 pb-2" role="list">
      {hourly.slice(0, VISIBLE_HOURS).map((hour, index) => (
        <div
          key={hour.time}
          role="listitem"
          className="glass-surface flex shrink-0 flex-col items-center gap-2 rounded-2xl px-4 py-3.5"
        >
          <span className="text-xs font-medium text-muted-foreground">{index === 0 ? "Now" : formatHour(hour.time)}</span>
          <WeatherIcon weatherCode={hour.weatherCode} className="size-6 text-primary" />
          <span className="font-heading text-sm font-semibold tabular-nums text-foreground">
            {Math.round(hour.temperature)}
            {unitSymbol}
          </span>
        </div>
      ))}
    </div>
  );
}

export function HourlyForecastListSkeleton() {
  return (
    <div className="scrollbar-none -mx-1 flex gap-3 overflow-x-auto px-1 pb-2" aria-hidden="true">
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index} className="glass-surface flex shrink-0 flex-col items-center gap-2 rounded-2xl px-4 py-3.5">
          <Skeleton className="h-3 w-8" />
          <Skeleton className="size-6 rounded-full" />
          <Skeleton className="h-4 w-6" />
        </div>
      ))}
    </div>
  );
}
