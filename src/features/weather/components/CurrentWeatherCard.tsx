import { Sunrise, Sunset } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { formatTemperature, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { FavoriteToggleButton } from "@/features/favorites/components/FavoriteToggleButton";
import type { PlaceSummary } from "@/types/location";

import { TEMPERATURE_UNIT_SYMBOL } from "../constants/units";
import { WEATHER_THEME_GRADIENT } from "../constants/theme-gradients";
import type { Weather } from "../types/weather.types";
import { WeatherIcon } from "./WeatherIcon";

interface CurrentWeatherCardProps {
  weather: Weather;
  place: PlaceSummary;
}

export function CurrentWeatherCard({ weather, place }: CurrentWeatherCardProps) {
  const { current, daily, units } = weather;
  const today = daily[0];
  const unitSymbol = TEMPERATURE_UNIT_SYMBOL[units];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl bg-gradient-to-br p-6 ring-1 ring-foreground/10 sm:p-8",
        WEATHER_THEME_GRADIENT[current.theme]
      )}
    >
      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div>
              <h2 className="font-heading text-xl font-semibold text-foreground">{place.name}</h2>
              <p className="text-sm text-muted-foreground">
                {[place.state, place.country].filter(Boolean).join(", ") || "Current location"}
              </p>
            </div>
            <FavoriteToggleButton place={place} className="ml-1" />
          </div>

          <div className="flex items-end gap-2">
            <span className="font-heading text-7xl leading-none font-semibold tabular-nums text-foreground sm:text-8xl">
              {Math.round(current.temperature)}
            </span>
            <span className="mb-2 text-3xl font-medium text-muted-foreground">{unitSymbol}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{current.conditionLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Feels like {formatTemperature(current.feelsLike, unitSymbol)}</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <WeatherIcon
            weatherCode={current.weatherCode}
            isDay={current.isDay}
            animated
            className="size-28 text-foreground/90 sm:size-32"
          />
        </div>
      </div>

      {today ? (
        <div className="relative mt-8 flex flex-wrap gap-6 border-t border-foreground/10 pt-5">
          <SunTimeStat icon={Sunrise} label="Sunrise" date={today.sunrise} />
          <SunTimeStat icon={Sunset} label="Sunset" date={today.sunset} />
        </div>
      ) : null}
    </div>
  );
}

function SunTimeStat({ icon: Icon, label, date }: { icon: typeof Sunrise; label: string; date: Date | null }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex size-9 items-center justify-center rounded-full bg-background/60 text-foreground">
        <Icon aria-hidden="true" className="size-4.5" strokeWidth={1.75} />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium tabular-nums text-foreground">{date ? formatTime(date) : "—"}</p>
      </div>
    </div>
  );
}

export function CurrentWeatherCardSkeleton() {
  return (
    <div className="rounded-3xl bg-muted/40 p-6 ring-1 ring-foreground/10 sm:p-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-4">
          <div className="space-y-2">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-28" />
          </div>
          <Skeleton className="h-20 w-48" />
          <Skeleton className="h-4 w-56" />
        </div>
        <Skeleton className="size-28 rounded-full sm:size-32" />
      </div>
    </div>
  );
}
