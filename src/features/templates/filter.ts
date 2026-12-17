import type { EventId, Template } from "@/types";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export interface Filters {
    event?: EventId;
    category: string;
    style: string;
    kind: string;
    q: string;
}

export function filterTemplates(list: Template[], f: Filters): Template[] {
    const q = norm(f.q.trim());
    return list.filter(
        (t) =>
            (!f.event || t.event === f.event) &&
            (!f.category || t.category === f.category) &&
            (!f.style || t.style === f.style) &&
            (!f.kind || t.kind === f.kind) &&
            (!q || norm([t.title, t.description, t.message, t.category, t.style ?? ""].join(" ")).includes(q)),
    );
}