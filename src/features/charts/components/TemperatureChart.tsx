"use client";

import { useId, useMemo } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { formatHour } from "@/lib/format";
import type { HourlyForecast } from "@/features/weather/types/weather.types";

import { TemperatureChartTooltip } from "./TemperatureChartTooltip";

const VISIBLE_HOURS = 24;

interface TemperatureChartProps {
  hourly: HourlyForecast[];
  unitSymbol: string;
}

export function TemperatureChart({ hourly, unitSymbol }: TemperatureChartProps) {
  const gradientId = useId();

  const data = useMemo(
    () =>
      hourly.slice(0, VISIBLE_HOURS).map((hour) => ({
        time: hour.time,
        label: formatHour(hour.time),
        temperature: Math.round(hour.temperature),
      })),
    [hourly]
  );

  return (
    <div
      className="h-64 w-full"
      role="img"
      aria-label={`Hourly temperature trend for the next ${data.length} hours, ranging from ${Math.min(
        ...data.map((point) => point.temperature)
      )}${unitSymbol} to ${Math.max(...data.map((point) => point.temperature))}${unitSymbol}`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="4 8" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            interval={3}
            tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }}
          />
          <YAxis hide domain={["dataMin - 3", "dataMax + 3"]} />
          <Tooltip
            content={(props) => <TemperatureChartTooltip {...props} unitSymbol={unitSymbol} />}
            cursor={{ stroke: "var(--color-border)", strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="temperature"
            stroke="var(--color-chart-1)"
            strokeWidth={2.5}
            fill={`url(#${gradientId})`}
            activeDot={{ r: 5, strokeWidth: 2, stroke: "var(--color-background)" }}
            isAnimationActive
            animationDuration={600}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
