import { Skeleton } from "@/components/ui/skeleton";

export function TemperatureChartSkeleton() {
  return (
    <div className="flex h-64 w-full items-end gap-2 px-2" aria-hidden="true">
      {Array.from({ length: 16 }, (_, index) => (
        <Skeleton
          key={index}
          className="w-full rounded-t-md"
          style={{ height: `${30 + ((index * 13) % 60)}%` }}
        />
      ))}
    </div>
  );
}
