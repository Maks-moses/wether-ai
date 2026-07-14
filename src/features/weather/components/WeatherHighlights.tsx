import { Droplets, Eye, Gauge, Leaf, Sun, Wind } from "lucide-react";

import { formatWindSpeed, windDirectionToCompass } from "@/lib/format";

import { WIND_SPEED_UNIT_SYMBOL } from "../constants/units";
import type { Weather } from "../types/weather.types";
import { MetricCard } from "./MetricCard";
import { MetricCardSkeleton } from "./MetricCardSkeleton";

const UNAVAILABLE_HINT = "The connected weather-ai.co API doesn't report this metric yet.";

interface WeatherHighlightsProps {
  weather: Weather;
}

export function WeatherHighlights({ weather }: WeatherHighlightsProps) {
  const { current, units } = weather;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <MetricCard
        icon={Wind}
        label="Wind"
        value={`${formatWindSpeed(current.windSpeed, WIND_SPEED_UNIT_SYMBOL[units])} ${windDirectionToCompass(current.windDirection)}`}
      />
      <MetricCard icon={Droplets} label="Humidity" value={null} unavailableHint={UNAVAILABLE_HINT} />
      <MetricCard icon={Sun} label="UV Index" value={null} unavailableHint={UNAVAILABLE_HINT} />
      <MetricCard icon={Gauge} label="Pressure" value={null} unavailableHint={UNAVAILABLE_HINT} />
      <MetricCard icon={Eye} label="Visibility" value={null} unavailableHint={UNAVAILABLE_HINT} />
      <MetricCard icon={Leaf} label="Air Quality" value={null} unavailableHint="Air quality data is coming in a future release." />
    </div>
  );
}

export function WeatherHighlightsSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {Array.from({ length: 6 }, (_, index) => (
        <MetricCardSkeleton key={index} />
      ))}
    </div>
  );
}
