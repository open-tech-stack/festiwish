"use client";
import { useEffect } from "react";
import { create } from "zustand";
import { toast } from "sonner";
import { favoritesRepo } from "@/lib/storage/repositories/favorites.repo";
import { storageErrorMessage } from "@/lib/storage/errors";

interface State {
    ids: string[];
    hydrated: boolean;
    hydrate: () => Promise<void>;
    toggle: (id: string) => Promise<void>;
}

const useStore = create<State>((set, get) => ({
    ids: [],
    hydrated: false,
    hydrate: async () => {
        try {
            set({ ids: await favoritesRepo.ids(), hydrated: true });
        } catch {
            set({ hydrated: true });
        }
    },
    toggle: async (id) => {
        const prev = get().ids;
        const has = prev.includes(id);
        set({ ids: has ? prev.filter((x) => x !== id) : [...prev, id] });
        try {
            if (has) await favoritesRepo.remove(id);
            else await favoritesRepo.add(id);
        } catch (e) {
            set({ ids: prev });
            toast.error(storageErrorMessage(e));
        }
    },
}));

export function useFavorites() {
    const s = useStore();
    const { hydrated, hydrate } = s;
    useEffect(() => {
        if (!hydrated) void hydrate();
    }, [hydrated, hydrate]);
    return s;
}