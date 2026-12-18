"use client";
import { create } from "zustand";
import { ls } from "@/lib/storage/local-storage";
import type { Identity } from "@/types";

export const IDENTITY_KEY = "festiwish:identity";

interface State {
    identity: Identity | null;
    hydrated: boolean;
    /** Fenêtre « Qui es-tu ? » ouverte ? Elle ne s'ouvre qu'à la demande, jamais à l'arrivée. */
    promptOpen: boolean;
    promptReason: string | null;
    hydrate: () => void;
    save: (i: Identity) => void;
    dismiss: () => void;
    /** Résout avec l'identité (existante ou saisie), ou null si l'utilisateur annule. */
    requestIdentity: (reason?: string) => Promise<Identity | null>;
}

const waiters: ((i: Identity | null) => void)[] = [];

export const useIdentity = create<State>((set, get) => ({
    identity: null,
    hydrated: false,
    promptOpen: false,
    promptReason: null,
    hydrate: () => {
        if (!get().hydrated) set({ identity: ls.get<Identity>(IDENTITY_KEY), hydrated: true });
    },
    save: (identity) => {
        ls.set(IDENTITY_KEY, identity);
        set({ identity, promptOpen: false, promptReason: null });
        waiters.splice(0).forEach((r) => r(identity));
    },
    dismiss: () => {
        set({ promptOpen: false, promptReason: null });
        waiters.splice(0).forEach((r) => r(null));
    },
    requestIdentity: (reason) => {
        if (!get().hydrated) get().hydrate();
        const cur = get().identity;
        if (cur) return Promise.resolve(cur);
        set({ promptOpen: true, promptReason: reason ?? null });
        return new Promise((resolve) => waiters.push(resolve));
    },
}));
