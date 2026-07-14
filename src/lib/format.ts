const numberFormatterCache = new Map<string, Intl.NumberFormat>();

function getNumberFormatter(options: Intl.NumberFormatOptions): Intl.NumberFormat {
  const key = JSON.stringify(options);
  let formatter = numberFormatterCache.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat("en-US", options);
    numberFormatterCache.set(key, formatter);
  }
  return formatter;
}

export function formatTemperature(value: number, unitSymbol: string): string {
  const rounded = getNumberFormatter({ maximumFractionDigits: 0 }).format(value);
  return `${rounded}${unitSymbol}`;
}

export function formatWindSpeed(value: number, unitSymbol: string): string {
  return `${getNumberFormatter({ maximumFractionDigits: 0 }).format(value)} ${unitSymbol}`;
}

export function formatPercent(value: number): string {
  return `${getNumberFormatter({ maximumFractionDigits: 0 }).format(value)}%`;
}

export function formatHour(isoTime: string): string {
  return new Date(isoTime).toLocaleTimeString("en-US", {
    hour: "numeric",
    hour12: true,
  });
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatWeekday(isoDate: string, options: { short?: boolean } = {}): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString("en-US", { weekday: options.short ? "short" : "long" });
}

export function formatDayMonth(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function isToday(isoDate: string): boolean {
  const today = new Date();
  const date = new Date(`${isoDate}T00:00:00`);
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

const countryDisplayNames = new Intl.DisplayNames(["en"], { type: "region" });

export function getCountryName(countryCode: string): string {
  try {
    return countryDisplayNames.of(countryCode.toUpperCase()) ?? countryCode;
  } catch {
    return countryCode;
  }
}

export function windDirectionToCompass(degrees: number): string {
  const directions = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  const index = Math.round(degrees / 22.5) % directions.length;
  return directions[index];
}
