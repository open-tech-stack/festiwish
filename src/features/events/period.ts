import events from "@/data/events.json";
import config from "@/data/configuration.json";
import type { EventId } from "@/types";

function nowInTz() {
    // Africa/Ouagadougou = UTC+0 sans changement d'heure, mais on reste générique
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: config.timezone, year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(new Date());
    const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
    return { y: get("year"), m: get("month"), d: get("day") };
}

export function isEventActive(id: EventId): boolean {
    const ev = events.find((e) => e.id === id)!;
    const { y, m, d } = nowInTz();
    const today = Date.UTC(y, m - 1, d);

    for (const year of [y - 1, y]) {
        const start = Date.UTC(year, ev.start.month - 1, ev.start.day);
        const endYear = ev.end.month < ev.start.month ? year + 1 : year;
        const end = Date.UTC(endYear, ev.end.month - 1, ev.end.day); // fin exclusive
        if (today >= start && today < end) return true;
    }
    return false;
}
const ymd = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/** Fenêtre d'ouverture exceptionnelle (du … inclus au … exclu), valable pour les deux événements. */
export function isInOpenWindow(): boolean {
    const w = (config as { openWindow?: { from: string; until: string } }).openWindow;
    if (!w) return false;
    const { y, m, d } = nowInTz();
    const today = ymd(y, m, d);
    return today >= w.from && today < w.until;
}

export function isCreationOpen(id: EventId): boolean {
    return (
        config.forceCreationOpen ||
        isInOpenWindow() ||
        process.env.NEXT_PUBLIC_FORCE_CREATION_OPEN === "true" ||
        isEventActive(id)
    );
  }

const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

export function periodLabel(id: EventId): string {
    const w = (config as { openWindow?: { from: string; until: string } }).openWindow;
    // Libellé statique (aucune date courante : compatible prérendu) tant que la fenêtre est configurée
    if (w) {
        const last = new Date(Date.parse(w.until) - 86_400_000);
        return `jusqu'au ${last.getUTCDate()} ${MONTHS[last.getUTCMonth()]} inclus`;
    }
    const ev = events.find((e) => e.id === id)!;
    return `du ${ev.start.day} ${MONTHS[ev.start.month - 1]} (00:00) au ${ev.end.day} ${MONTHS[ev.end.month - 1]} (00:00)`;
}

/** Prochaine ouverture (UTC minuit, fuseau de la config) et jours restants ; null si l'événement est ouvert. */
export function daysUntilOpening(id: EventId): number | null {
    if (isEventActive(id)) return null;
    const ev = events.find((e) => e.id === id)!;
    const { y, m, d } = nowInTz();
    const today = Date.UTC(y, m - 1, d);
    const candidates = [y, y + 1].map((yr) => Date.UTC(yr, ev.start.month - 1, ev.start.day)).filter((t) => t > today);
    return Math.round((candidates[0] - today) / 86_400_000);
}
