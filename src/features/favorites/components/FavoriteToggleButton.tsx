"use client";

import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PlaceSummary } from "@/types/location";

import { useFavorites } from "../hooks/useFavorites";

interface FavoriteToggleButtonProps {
  place: PlaceSummary;
  className?: string;
}

export function FavoriteToggleButton({ place, className }: FavoriteToggleButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(place.id);

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("rounded-full", className)}
      aria-pressed={active}
      aria-label={active ? `Remove ${place.name} from favorites` : `Add ${place.name} to favorites`}
      onClick={() => toggleFavorite(place)}
    >
      <Heart
        aria-hidden="true"
        className={cn("size-4.5 transition-colors", active && "fill-destructive text-destructive")}
        strokeWidth={1.75}
      />
    </Button>
  );
}
