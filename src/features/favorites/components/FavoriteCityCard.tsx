"use client";

import { X } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { formatTemperature } from "@/lib/format";
import { cn } from "@/lib/utils";

import { useWeather } from "@/features/weather/hooks/useWeather";
import { WeatherIcon } from "@/features/weather/components/WeatherIcon";
import { TEMPERATURE_UNIT_SYMBOL } from "@/features/weather/constants/units";

import type { FavoriteCity } from "../types/favorite";

interface FavoriteCityCardProps {
  favorite: FavoriteCity;
  onSelect: (favorite: FavoriteCity) => void;
  onRemove: (id: string) => void;
}

export function FavoriteCityCard({ favorite, onSelect, onRemove }: FavoriteCityCardProps) {
  const { data, isPending, isError } = useWeather({ latitude: favorite.latitude, longitude: favorite.longitude });

  return (
    <div className="group relative">
      <button
        type="button"
        onClick={() => onSelect(favorite)}
        className={cn(
          "glass-surface flex w-full flex-col gap-3 rounded-2xl p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md",
          "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-heading text-sm font-medium text-foreground">{favorite.name}</p>
            <p className="truncate text-xs text-muted-foreground">{favorite.country}</p>
          </div>
          {data ? (
            <WeatherIcon
              weatherCode={data.current.weatherCode}
              isDay={data.current.isDay}
              className="size-7 shrink-0 text-primary"
            />
          ) : null}
        </div>

        {isPending ? (
          <Skeleton className="h-8 w-16" />
        ) : isError ? (
          <p className="text-sm text-muted-foreground">Unavailable</p>
        ) : (
          data && (
            <p className="font-heading text-2xl font-semibold tabular-nums text-foreground">
              {formatTemperature(data.current.temperature, TEMPERATURE_UNIT_SYMBOL[data.units])}
            </p>
          )
        )}
      </button>

      <button
        type="button"
        aria-label={`Remove ${favorite.name} from favorites`}
        onClick={() => onRemove(favorite.id)}
        className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-background/80 text-muted-foreground opacity-0 shadow-sm ring-1 ring-border transition-opacity group-hover:opacity-100 hover:text-destructive focus-visible:opacity-100"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
