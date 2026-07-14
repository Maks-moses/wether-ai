import type { TooltipContentProps } from "recharts";
import type { NameType, ValueType } from "recharts/types/component/DefaultTooltipContent";

interface TemperatureChartTooltipProps extends TooltipContentProps<ValueType, NameType> {
  unitSymbol: string;
}

export function TemperatureChartTooltip({ active, payload, label, unitSymbol }: TemperatureChartTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="glass-surface rounded-lg px-3 py-2 text-xs shadow-md">
      <p className="text-muted-foreground">{label}</p>
      <p className="font-heading text-sm font-semibold tabular-nums text-foreground">
        {payload[0]?.value}
        {unitSymbol}
      </p>
    </div>
  );
}
