"use client";
import { useSyncExternalStore } from "react";
import { CalendarClock, PartyPopper, TreePine } from "lucide-react";
import { daysUntilOpening, isEventActive } from "@/features/events/period";
import { events } from "@/lib/data";
import type { EventId } from "@/types";

const sub = () => () => {};
const ICON = { noel: TreePine, "nouvel-an": PartyPopper } as const;

/** Bandeau d'état des deux périodes : « ouvert » ou « J-n » (calculé côté client, fuseau de la config). */
export function EventCountdown() {
    const snap = useSyncExternalStore(
        sub,
        () => events.map((e) => `${e.id}:${isEventActive(e.id as EventId) ? "open" : daysUntilOpening(e.id as EventId)}`).join("|"),
        () => "",
    );
    if (!snap) return <div className="h-24" aria-hidden />;
    const state = Object.fromEntries(snap.split("|").map((s) => s.split(":")));
    return (
        <section aria-label="Périodes de création" className="mx-auto grid max-w-5xl gap-3 px-4 pb-16 sm:grid-cols-2">
            {events.map((e) => {
                const Icon = ICON[e.id as EventId] ?? CalendarClock;
                const open = state[e.id] === "open";
                return (
                    <div key={e.id} className="glass flex items-center gap-4 rounded-2xl p-4 sm:p-5">
                        <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-gold-500/15 text-gold-300">
                            <Icon className="size-7" />
                        </span>
                        <div className="min-w-0 text-left">
                            <p className="font-display text-xl text-white">{e.label}</p>
                            <p className={open ? "text-base font-medium text-emerald-300" : "text-base text-slate-300"}>
                                {open ? "Création ouverte maintenant" : `Ouverture dans ${state[e.id]} jour${Number(state[e.id]) > 1 ? "s" : ""}`}
                            </p>
                        </div>
                    </div>
                );
            })}
        </section>
    );
}
