import { z } from "zod";
import eventsJson from "@/data/events.json";
import categoriesJson from "@/data/categories.json";
import templatesJson from "@/data/templates.json";
import messagesJson from "@/data/messages.json";
import poemsJson from "@/data/poems.json";
import animationsJson from "@/data/animations.json";
import mediaJson from "@/data/media.json";
import { textLimits } from "@/lib/validations/schemas";
import type { EventId, Template } from "@/types";

const eventId = z.enum(["noel", "nouvel-an"]);
const monthDay = z.object({ month: z.number().int().min(1).max(12), day: z.number().int().min(1).max(31) });

export const events = z
    .array(z.object({ id: eventId, label: z.string(), tagline: z.string(), start: monthDay, end: monthDay }))
    .parse(eventsJson);

export const categories = z
    .array(z.object({ id: z.string(), label: z.string(), icon: z.string(), events: z.array(eventId) }))
    .parse(categoriesJson);

export const animations = z
    .array(
        z.object({
            id: z.string(),
            label: z.string(),
            description: z.string(),
            kind: z.enum(["canvas", "gif", "video"]),
            src: z.string().optional(),
            events: z.array(eventId),
        }),
    )
    .parse(animationsJson);

const allTemplates: Template[] = z
    .array(
        z.object({
            id: z.string(),
            event: eventId,
            category: z.string(),
            title: z.string(),
            description: z.string(),
            image: z.string().regex(/^(\/|https:\/\/images\.unsplash\.com\/photo-)/, "Image invalide"),
            message: z.string().max(textLimits.main),
            animation: z.string(),
            active: z.boolean(),
            style: z.string().optional(),
            kind: z.enum(["voeu", "poeme"]).optional(),
        }),
    )
    .parse(templatesJson);

const messages = z
    .array(z.object({ id: z.string(), event: eventId, category: z.string(), text: z.string().max(textLimits.main) }))
    .parse(messagesJson);

const poems = z
    .array(z.object({ id: z.string(), event: eventId, category: z.string(), title: z.string(), text: z.string().max(textLimits.main) }))
    .parse(poemsJson);

// Cohérence des références : on échoue tôt si le JSON est incohérent
(function checkRefs() {
    const ids = new Set<string>();
    for (const t of allTemplates) {
        if (ids.has(t.id)) throw new Error(`[data] Modèle en double : ${t.id}`);
        ids.add(t.id);
        if (!categories.some((c) => c.id === t.category && c.events.includes(t.event)))
            throw new Error(`[data] Catégorie "${t.category}" invalide pour ${t.id}`);
        if (!animations.some((a) => a.id === t.animation)) throw new Error(`[data] Animation "${t.animation}" inconnue pour ${t.id}`);
    }
})();

export const templates = allTemplates.filter((t) => t.active);

export const STYLE_LABELS: Record<string, string> = {
    chaleureux: "Chaleureux",
    elegant: "Élégant",
    festif: "Festif",
    classique: "Classique",
    moderne: "Moderne",
};
export const styleLabel = (s: string) => STYLE_LABELS[s] ?? s;

export const getEvent = (id: EventId) => events.find((e) => e.id === id)!;
export const getTemplate = (id: string) => templates.find((t) => t.id === id);
export const getAnimation = (id: string) => animations.find((a) => a.id === id);
export const categoriesFor = (event?: EventId) => (event ? categories.filter((c) => c.events.includes(event)) : categories);
export const templatesFor = (event?: EventId) => (event ? templates.filter((t) => t.event === event) : templates);
export const animationsFor = (event: EventId) => animations.filter((a) => a.events.includes(event));

export interface LibraryText {
    id: string;
    type: "Vœu" | "Poème";
    title?: string;
    category: string;
    text: string;
}

export function textsFor(event: EventId, category?: string): LibraryText[] {
    const all: LibraryText[] = [
        ...messages.filter((m) => m.event === event).map((m) => ({ id: m.id, type: "Vœu" as const, category: m.category, text: m.text })),
        ...poems.filter((p) => p.event === event).map((p) => ({ id: p.id, type: "Poème" as const, title: p.title, category: p.category, text: p.text })),
    ];
    return all.sort((a, b) => Number(b.category === category) - Number(a.category === category));
}

/** Médiathèque locale (public/images/<dossier>) : dossiers par catégorie + ratio largeur/hauteur de chaque image. */
export const media = mediaJson as { folders: Record<string, string[]>; ratios: Record<string, number> };
export const imageRatio = (ref: string): number | null => media.ratios[ref] ?? null;
/** Images proposées pour un événement : amour, humour + le dossier de l'événement. */
export function imagesForEvent(event: EventId): { id: string; refs: string[] }[] {
    return ["amour", "humour", event].map((id) => ({ id, refs: media.folders[id] ?? [] }));
}
