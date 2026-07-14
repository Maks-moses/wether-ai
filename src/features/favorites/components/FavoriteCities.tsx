"use client";

import { Heart } from "lucide-react";

import { EmptyState } from "@/components/shared/EmptyState";
import type { PlaceSummary } from "@/types/location";

import { useFavorites } from "../hooks/useFavorites";
import { FavoriteCityCard } from "./FavoriteCityCard";

interface FavoriteCitiesProps {
  onSelect: (place: PlaceSummary) => void;
}

export function FavoriteCities({ onSelect }: FavoriteCitiesProps) {
  const { favorites, isHydrated, removeFavorite } = useFavorites();

  if (isHydrated && favorites.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="No favorite cities yet"
        description="Star a city from its weather card to pin it here for quick access."
      />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {favorites.map((favorite) => (
        <FavoriteCityCard key={favorite.id} favorite={favorite} onSelect={onSelect} onRemove={removeFavorite} />
      ))}
    </div>
  );
}
