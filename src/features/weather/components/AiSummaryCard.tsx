import { Sparkles } from "lucide-react";

interface AiSummaryCardProps {
  summary: string;
}

export function AiSummaryCard({ summary }: AiSummaryCardProps) {
  return (
    <div className="glass-surface flex gap-3 rounded-2xl p-4">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Sparkles aria-hidden="true" className="size-4" strokeWidth={1.75} />
      </div>
      <div>
        <p className="text-xs font-medium tracking-wide text-primary uppercase">AI Insight</p>
        <p className="mt-0.5 text-sm text-foreground/90">{summary}</p>
      </div>
    </div>
  );
}
