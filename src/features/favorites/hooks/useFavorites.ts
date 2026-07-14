"use client";

import { useCallback, useMemo } from "react";

import { useLocalStorageState } from "@/hooks/use-local-storage-state";
import { STORAGE_KEYS } from "@/lib/storage-keys";
import type { PlaceSummary } from "@/types/location";

import { favoriteCitiesSchema } from "../schemas/favorite.schema";
import type { FavoriteCity } from "../types/favorite";

const EMPTY_FAVORITES: FavoriteCity[] = [];

export function useFavorites() {
  const { value: favorites, setValue: setFavorites, isHydrated } = useLocalStorageState(
    STORAGE_KEYS.favorites,
    favoriteCitiesSchema,
    EMPTY_FAVORITES
  );

  const favoriteIds = useMemo(() => new Set(favorites.map((favorite) => favorite.id)), [favorites]);

  const isFavorite = useCallback((placeId: string) => favoriteIds.has(placeId), [favoriteIds]);

  const addFavorite = useCallback(
    (place: PlaceSummary) => {
      setFavorites((previous) => {
        if (previous.some((favorite) => favorite.id === place.id)) return previous;
        const next: FavoriteCity = { ...place, addedAt: new Date().toISOString() };
        return [...previous, next];
      });
    },
    [setFavorites]
  );

  const removeFavorite = useCallback(
    (placeId: string) => {
      setFavorites((previous) => previous.filter((favorite) => favorite.id !== placeId));
    },
    [setFavorites]
  );

  const toggleFavorite = useCallback(
    (place: PlaceSummary) => {
      if (isFavorite(place.id)) {
        removeFavorite(place.id);
      } else {
        addFavorite(place);
      }
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  return { favorites, isHydrated, isFavorite, addFavorite, removeFavorite, toggleFavorite };
}
