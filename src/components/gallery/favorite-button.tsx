"use client";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/stores/favorites.store";
import { cn } from "@/lib/utils";

export function FavoriteButton({ id, variant = "icon" }: { id: string; variant?: "icon" | "full" }) {
    const { ids, toggle } = useFavorites();
    const fav = ids.includes(id);
    const label = fav ? "Retirer des favoris" : "Ajouter aux favoris";

    if (variant === "full")
        return (
            <Button variant="outline" size="lg" onClick={() => toggle(id)} aria-pressed={fav}>
                <Heart className={cn("mr-2 size-4", fav && "fill-noel-red text-noel-red")} />
                {label}
            </Button>
        );

    return (
        <button
            type="button"
            onClick={() => toggle(id)}
            aria-pressed={fav}
            aria-label={label}
            className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-night-950/70 backdrop-blur transition hover:scale-110"
        >
            <Heart className={cn("size-4", fav ? "fill-noel-red text-noel-red" : "text-white")} />
        </button>
    );
}