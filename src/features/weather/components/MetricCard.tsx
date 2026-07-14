import type { LucideIcon } from "lucide-react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string | null;
  unavailableHint?: string;
  className?: string;
}

export function MetricCard({ icon: Icon, label, value, unavailableHint, className }: MetricCardProps) {
  return (
    <div className={cn("glass-surface flex flex-col gap-2.5 rounded-2xl p-4", className)}>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
        <span className="text-xs font-medium tracking-wide uppercase">{label}</span>
      </div>

      {value ? (
        <p className="font-heading text-xl font-semibold tabular-nums text-foreground">{value}</p>
      ) : (
        <Tooltip>
          <TooltipTrigger className="w-fit text-sm text-muted-foreground/70 italic">Not available</TooltipTrigger>
          {unavailableHint ? <TooltipContent>{unavailableHint}</TooltipContent> : null}
        </Tooltip>
      )}
    </div>
  );
}
