"use client";
import { create } from "zustand";
import { ls } from "@/lib/storage/local-storage";
import type { Identity } from "@/types";

const KEY = "festiwish:identity";

interface State {
    identity: Identity | null;
    hydrated: boolean;
    hydrate: () => void;
    save: (i: Identity) => void;
}

export const useIdentity = create<State>((set) => ({
    identity: null,
    hydrated: false,
    hydrate: () => set({ identity: ls.get<Identity>(KEY), hydrated: true }),
    save: (identity) => { ls.set(KEY, identity); set({ identity }); },
}));