import { Loader2, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";
import type { PlaceSummary } from "@/types/location";

interface SearchResultsListProps {
  id: string;
  results: PlaceSummary[];
  isLoading: boolean;
  isError: boolean;
  query: string;
  activeIndex: number;
  onSelect: (place: PlaceSummary) => void;
  onHoverIndex: (index: number) => void;
  emptyLabel?: string;
}

export function SearchResultsList({
  id,
  results,
  isLoading,
  isError,
  query,
  activeIndex,
  onSelect,
  onHoverIndex,
  emptyLabel = "Recent searches",
}: SearchResultsListProps) {
  return (
    <ul id={id} role="listbox" className="max-h-80 overflow-y-auto py-1.5">
      {isLoading ? (
        <li className="flex items-center gap-2 px-4 py-3 text-sm text-muted-foreground">
          <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
          Searching…
        </li>
      ) : isError ? (
        <li className="px-4 py-3 text-sm text-muted-foreground">Couldn&apos;t load suggestions. Try again.</li>
      ) : results.length === 0 ? (
        <li className="px-4 py-3 text-sm text-muted-foreground">
          {query.length > 0 ? `No cities found for "${query}"` : emptyLabel}
        </li>
      ) : (
        results.map((place, index) => (
          <li key={place.id}>
            <button
              type="button"
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              onMouseEnter={() => onHoverIndex(index)}
              onClick={() => onSelect(place)}
              className={cn(
                "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors",
                index === activeIndex ? "bg-primary/10 text-foreground" : "text-foreground/90 hover:bg-muted"
              )}
            >
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
              <span className="flex min-w-0 flex-col">
                <span className="truncate font-medium">{place.name}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {[place.state, place.country].filter(Boolean).join(", ")}
                </span>
              </span>
            </button>
          </li>
        ))
      )}
    </ul>
  );
}
