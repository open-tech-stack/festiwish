"use client";
import { useMemo, useSyncExternalStore } from "react";
import { isCreationOpen } from "@/features/events/period";
import { events } from "@/lib/data";
import type { EventId } from "@/types";

const noopSubscribe = () => () => {};

/**
 * Le calcul dépend de la date : on renvoie null côté serveur et pendant
 * l'hydratation, puis la vraie valeur côté client (aucune erreur d'hydratation).
 */
export function useCreationOpen(event: EventId | null): boolean | null {
    const snap = useSyncExternalStore(
        noopSubscribe,
        () => (event ? (isCreationOpen(event) ? "1" : "0") : ""),
        () => "",
    );
    return snap === "" ? null : snap === "1";
}

export function useOpenEvents(): EventId[] | null {
    const snap = useSyncExternalStore(
        noopSubscribe,
        () => events.filter((e) => isCreationOpen(e.id)).map((e) => e.id).join(",") || "-",
        () => "",
    );
    return useMemo(() => (snap === "" ? null : snap === "-" ? [] : (snap.split(",") as EventId[])), [snap]);
}
