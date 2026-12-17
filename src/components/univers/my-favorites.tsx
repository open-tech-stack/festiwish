"use client";
import { EmptyState } from "@/components/shared/empty-state";
import { TemplateGrid } from "@/components/gallery/template-grid";
import { templates } from "@/lib/data";
import { useFavorites } from "@/stores/favorites.store";

export function MyFavorites() {
    const { ids, hydrated } = useFavorites();
    if (!hydrated) return <p className="text-slate-400">Chargement…</p>;
    const list = templates.filter((t) => ids.includes(t.id));
    if (list.length === 0) return <EmptyState text="Aucun favori. Clique sur le cœur d'un modèle pour le retrouver ici." href="/explorer" cta="Explorer les modèles" />;
    return <TemplateGrid list={list} />;
}