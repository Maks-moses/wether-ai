import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { formatWeekday, isToday } from "@/lib/format";

import { TEMPERATURE_UNIT_SYMBOL } from "../constants/units";
import type { DailyForecast } from "../types/weather.types";
import { WeatherIcon } from "./WeatherIcon";

interface DailyForecastListProps {
  daily: DailyForecast[];
  units: "metric" | "imperial";
}

export function DailyForecastList({ daily, units }: DailyForecastListProps) {
  const unitSymbol = TEMPERATURE_UNIT_SYMBOL[units];
  const highest = Math.max(...daily.map((day) => day.maxTemperature));
  const lowest = Math.min(...daily.map((day) => day.minTemperature));
  const range = Math.max(highest - lowest, 1);

  return (
    <div className="glass-surface flex flex-col divide-y divide-border/60 rounded-2xl">
      {daily.map((day) => {
        const startPercent = ((day.minTemperature - lowest) / range) * 100;
        const widthPercent = ((day.maxTemperature - day.minTemperature) / range) * 100;

        return (
          <div key={day.date} className="grid grid-cols-[4.5rem_1.75rem_1fr_auto] items-center gap-3 px-4 py-3 sm:grid-cols-[6rem_1.75rem_1fr_auto] sm:gap-4 sm:px-5">
            <span className={cn("text-sm font-medium text-foreground", isToday(day.date) && "text-primary")}>
              {isToday(day.date) ? "Today" : formatWeekday(day.date, { short: true })}
            </span>

            <WeatherIcon weatherCode={day.weatherCode} className="size-5 text-primary" />

            <div className="flex items-center gap-2">
              <span className="w-8 text-right text-xs text-muted-foreground tabular-nums">{Math.round(day.minTemperature)}°</span>
              <div className="relative h-1.5 w-full min-w-16 rounded-full bg-muted">
                <div
                  className="absolute h-full rounded-full bg-gradient-to-r from-chart-2 to-chart-1"
                  style={{ left: `${startPercent}%`, width: `${widthPercent}%` }}
                />
              </div>
            </div>

            <span className="text-sm font-semibold text-foreground tabular-nums">
              {Math.round(day.maxTemperature)}
              {unitSymbol}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function DailyForecastListSkeleton() {
  return (
    <div className="glass-surface flex flex-col divide-y divide-border/60 rounded-2xl">
      {Array.from({ length: 7 }, (_, index) => (
        <div key={index} className="grid grid-cols-[4.5rem_1.75rem_1fr_auto] items-center gap-3 px-4 py-3 sm:grid-cols-[6rem_1.75rem_1fr_auto] sm:gap-4 sm:px-5">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="size-5 rounded-full" />
          <Skeleton className="h-1.5 w-full rounded-full" />
          <Skeleton className="h-4 w-8" />
        </div>
      ))}
    </div>
  );
}
