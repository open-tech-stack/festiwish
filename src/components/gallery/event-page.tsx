import { EventStatusBadge } from "@/components/gallery/event-status-badge";
import { GalleryView } from "@/components/gallery/gallery-view";
import { periodLabel } from "@/features/events/period";
import { getEvent } from "@/lib/data";
import { CalendarClock, Sparkles, TreePine, PartyPopper } from "lucide-react";
import type { EventId } from "@/types";

export function EventPage({ eventId }: { eventId: EventId }) {
    const ev = getEvent(eventId);
    return (
        <div className="mx-auto max-w-6xl px-4 py-12">
            <header className="mb-10 space-y-4 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/20 bg-gold-500/5 px-4 py-1.5 text-sm uppercase tracking-wider text-gold-300">
                    <Sparkles className="size-4" />
                    Univers {ev.label}
                </div>

                <h1 className="font-display text-5xl text-gold-soft sm:text-6xl">
                    {eventId === "noel" ? (
                        <TreePine aria-hidden className="animate-float mr-3 inline-block size-12 align-middle text-gold-300 sm:size-14" />
                    ) : (
                        <PartyPopper aria-hidden className="animate-float mr-3 inline-block size-12 align-middle text-gold-300 sm:size-14" />
                    )}
                    {ev.label}
                </h1>
                <p className="text-xl text-slate-200">{ev.tagline}</p>

                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-base text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                        <CalendarClock className="size-5 text-gold-400" />
                        Création ouverte {periodLabel(eventId)}
                    </span>
                    <EventStatusBadge event={eventId} />
                </div>
            </header>
            <GalleryView event={eventId} />
        </div>
    );
}