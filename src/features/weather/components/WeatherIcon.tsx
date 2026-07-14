import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

type WeatherIconName =
  | "clear"
  | "partly-cloudy"
  | "overcast"
  | "fog"
  | "drizzle"
  | "rain"
  | "snow"
  | "thunderstorm";

const ICON_BY_NAME: Record<WeatherIconName, { day: LucideIcon; night: LucideIcon }> = {
  clear: { day: Sun, night: Moon },
  "partly-cloudy": { day: CloudSun, night: CloudMoon },
  overcast: { day: Cloud, night: Cloud },
  fog: { day: CloudFog, night: CloudFog },
  drizzle: { day: CloudDrizzle, night: CloudDrizzle },
  rain: { day: CloudRain, night: CloudRain },
  snow: { day: CloudSnow, night: CloudSnow },
  thunderstorm: { day: CloudLightning, night: CloudLightning },
};

function getIconName(weatherCode: number): WeatherIconName {
  if (weatherCode <= 1) return "clear";
  if (weatherCode === 2) return "partly-cloudy";
  if (weatherCode === 3) return "overcast";
  if (weatherCode === 45 || weatherCode === 48) return "fog";
  if ([51, 53, 55, 56, 57].includes(weatherCode)) return "drizzle";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(weatherCode)) return "rain";
  if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) return "snow";
  if ([95, 96, 99].includes(weatherCode)) return "thunderstorm";
  return "overcast";
}

const ANIMATION_BY_NAME: Record<WeatherIconName, string> = {
  clear: "motion-safe:animate-[spin_18s_linear_infinite]",
  "partly-cloudy": "motion-safe:animate-[float_4s_ease-in-out_infinite]",
  overcast: "motion-safe:animate-[float_5s_ease-in-out_infinite]",
  fog: "motion-safe:animate-[float_5s_ease-in-out_infinite]",
  drizzle: "motion-safe:animate-[float_3s_ease-in-out_infinite]",
  rain: "motion-safe:animate-[float_3s_ease-in-out_infinite]",
  snow: "motion-safe:animate-[float_4s_ease-in-out_infinite]",
  thunderstorm: "motion-safe:animate-[float_2.5s_ease-in-out_infinite]",
};

interface WeatherIconProps {
  weatherCode: number;
  isDay?: boolean;
  animated?: boolean;
  className?: string;
}

export function WeatherIcon({ weatherCode, isDay = true, animated = false, className }: WeatherIconProps) {
  const name = getIconName(weatherCode);
  const Icon = isDay ? ICON_BY_NAME[name].day : ICON_BY_NAME[name].night;

  return (
    <Icon
      aria-hidden="true"
      className={cn(animated && ANIMATION_BY_NAME[name], className)}
      strokeWidth={1.75}
    />
  );
}
