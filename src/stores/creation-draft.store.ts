"use client";
import { create } from "zustand";
import { emptyDraft, type DraftData } from "@/features/creations/draft";

interface State extends DraftData {
    step: number;
    patch: (p: Partial<DraftData>) => void;
    setStep: (n: number) => void;
    reset: (data: DraftData, step?: number) => void;
}

export const useDraft = create<State>((set) => ({
    ...emptyDraft(),
    step: 0,
    patch: (p) => set(p),
    setStep: (step) => set({ step: Math.max(0, Math.min(8, step)) }),
    reset: (data, step = 0) => set({ ...data, step }),
}));