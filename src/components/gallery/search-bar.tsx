"use client";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";

export function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
    return (
        <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-slate-400" />
            <Input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Rechercher un mot-clé (amour, humour, bonne année…)"
                aria-label="Rechercher un modèle"
                className="bg-night-900/60 pl-9 pr-9 transition focus-visible:border-gold-400/50 focus-visible:ring-gold-400/20"
            />
            {value && (
                <button
                    type="button"
                    onClick={() => onChange("")}
                    aria-label="Effacer la recherche"
                    className="absolute right-2 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                    <X className="size-4" />
                </button>
            )}
        </div>
    );
}