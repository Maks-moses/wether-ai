"use client";

import { Loader2, SearchIcon, X } from "lucide-react";
import { useId, useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { PlaceSummary } from "@/types/location";
import { useDebouncedValue } from "@/hooks/use-debounced-value";

import { useRecentSearches } from "../hooks/useRecentSearches";
import { useSearchCities } from "../hooks/useSearchCities";
import { SearchResultsList } from "./SearchResultsList";

const DEBOUNCE_MS = 300;

interface SearchBarProps {
  onSelect: (place: PlaceSummary) => void;
  placeholder?: string;
  size?: "default" | "lg";
  className?: string;
}

export function SearchBar({ onSelect, placeholder = "Search for a city…", size = "default", className }: SearchBarProps) {
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const debouncedQuery = useDebouncedValue(query, DEBOUNCE_MS);
  const { data: results = [], isFetching, isError } = useSearchCities(debouncedQuery);
  const { recentSearches, addRecentSearch } = useRecentSearches();

  const showRecent = debouncedQuery.trim().length < 2;
  const visibleResults = showRecent ? recentSearches : results;

  function handleSelect(place: PlaceSummary) {
    addRecentSearch(place);
    onSelect(place);
    setQuery("");
    setIsOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) => Math.min(index + 1, visibleResults.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter") {
      const selected = visibleResults[activeIndex];
      if (selected) {
        event.preventDefault();
        handleSelect(selected);
      }
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  }

  const isLarge = size === "lg";

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div className="relative">
        <SearchIcon
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground",
            isLarge ? "left-5 size-5" : "left-3 size-4"
          )}
        />
        <Input
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={isOpen && visibleResults[activeIndex] ? `${listboxId}-option-${activeIndex}` : undefined}
          aria-label="Search for a city"
          value={query}
          placeholder={placeholder}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setTimeout(() => setIsOpen(false), 120)}
          onKeyDown={handleKeyDown}
          className={cn(
            isLarge
              ? "h-14 rounded-2xl pl-13 pr-11 text-base shadow-sm ring-1 ring-border/80 focus-visible:ring-3"
              : "h-10 rounded-xl pl-9 pr-9"
          )}
        />
        <div className={cn("absolute top-1/2 -translate-y-1/2", isLarge ? "right-4" : "right-2.5")}>
          {isFetching && !showRecent ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin text-muted-foreground" />
          ) : query.length > 0 ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="rounded-full p-0.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </div>
      </div>

      {isOpen ? (
        <div className="glass-surface absolute z-50 mt-2 w-full overflow-hidden rounded-2xl shadow-lg">
          <SearchResultsList
            id={listboxId}
            results={visibleResults}
            isLoading={isFetching && !showRecent}
            isError={isError}
            query={showRecent ? "" : debouncedQuery}
            activeIndex={activeIndex}
            onSelect={handleSelect}
            onHoverIndex={setActiveIndex}
            emptyLabel={recentSearches.length > 0 ? "Recent searches" : "Start typing to find a city"}
          />
        </div>
      ) : null}
    </div>
  );
}
