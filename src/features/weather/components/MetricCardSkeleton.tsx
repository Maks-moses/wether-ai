import { Skeleton } from "@/components/ui/skeleton";

export function MetricCardSkeleton() {
  return (
    <div className="glass-surface flex flex-col gap-2.5 rounded-2xl p-4">
      <Skeleton className="h-3.5 w-16" />
      <Skeleton className="h-6 w-20" />
    </div>
  );
}
