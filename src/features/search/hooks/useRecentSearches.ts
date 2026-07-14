"use client";

import { useCallback } from "react";

import { useLocalStorageState } from "@/hooks/use-local-storage-state";
import { STORAGE_KEYS } from "@/lib/storage-keys";
import type { PlaceSummary } from "@/types/location";

import { recentSearchesSchema } from "../schemas/recent-search.schema";

const MAX_RECENT_SEARCHES = 5;
const EMPTY_RECENT_SEARCHES: PlaceSummary[] = [];

export function useRecentSearches() {
  const { value: recentSearches, setValue: setRecentSearches } = useLocalStorageState(
    STORAGE_KEYS.recentSearches,
    recentSearchesSchema,
    EMPTY_RECENT_SEARCHES
  );

  const addRecentSearch = useCallback(
    (place: PlaceSummary) => {
      setRecentSearches((previous) => {
        const withoutDuplicate = previous.filter((entry) => entry.id !== place.id);
        return [place, ...withoutDuplicate].slice(0, MAX_RECENT_SEARCHES);
      });
    },
    [setRecentSearches]
  );

  const clearRecentSearches = useCallback(() => setRecentSearches([]), [setRecentSearches]);

  return { recentSearches, addRecentSearch, clearRecentSearches };
}
