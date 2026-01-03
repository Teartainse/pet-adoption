"use client";

import * as React from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui";

interface FavoriteButtonProps {
  petId: string;
  initialFavorited: boolean;
}

export function FavoriteButton({ petId, initialFavorited }: FavoriteButtonProps) {
  const [isFavorited, setIsFavorited] = React.useState(initialFavorited);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleToggleFavorite = async () => {
    setIsLoading(true);
    const supabase = createClient();

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      if (isFavorited) {
        // Remove from favorites
        const { error } = await supabase
          .from("favorites")
          .delete()
          .eq("pet_id", petId)
          .eq("user_id", user.id);

        if (!error) {
          setIsFavorited(false);
        }
      } else {
        // Add to favorites
        const { error } = await supabase.from("favorites").insert({
          user_id: user.id,
          pet_id: petId,
        });

        if (!error) {
          setIsFavorited(true);
        }
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleToggleFavorite}
      disabled={isLoading}
      className={`h-10 w-10 ${isFavorited ? "text-red-500 border-red-500 hover:bg-red-50" : ""}`}
    >
      <svg
        className="h-5 w-5"
        fill={isFavorited ? "currentColor" : "none"}
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    </Button>
  );
}
