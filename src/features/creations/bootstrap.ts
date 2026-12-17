import { creationsRepo } from "@/lib/storage/repositories/creations.repo";
import { receptionsRepo } from "@/lib/storage/repositories/receptions.repo";
import { applyTemplate, creationToDraft, emptyDraft, firstInvalidStep, type DraftData } from "@/features/creations/draft";
import { inspireFrom, takeInspiration } from "@/features/creations/inspire";
import { isCreationOpen } from "@/features/events/period";
import { getTemplate } from "@/lib/data";
import type { Creation, EventId, Identity } from "@/types";

export interface WizardInit {
    template?: string;
    draft?: string;
    from?: string;
    blank?: boolean;
    event?: EventId;
}

async function resolveSource(from: string): Promise<Creation | null> {
    if (from === "session") return takeInspiration();
    const [kind, id] = from.split(":");
    if (kind === "received" && id) return (await receptionsRepo.get(id))?.creation ?? null;
    if (kind === "creation" && id) return (await creationsRepo.get(id)) ?? null;
    return null;
}

export async function buildInitialDraft(init: WizardInit, identity: Identity): Promise<{ data: DraftData; step: number }> {
    const base = emptyDraft(identity);

    if (init.draft) {
        const c = await creationsRepo.get(init.draft);
        if (c && c.status === "draft") {
            const data = creationToDraft(c);
            return { data, step: firstInvalidStep(data) };
        }
    }
    if (init.from) {
        const src = await resolveSource(init.from);
        if (src && isCreationOpen(src.event)) return { data: { ...base, ...(await inspireFrom(src)) }, step: 1 };
    }
    if (init.template) {
        const t = getTemplate(init.template);
        if (t && isCreationOpen(t.event)) return { data: applyTemplate(base, t), step: 0 };
    }
    if (init.blank && init.event && isCreationOpen(init.event)) {
        return { data: { ...base, source: "blank", event: init.event }, step: 0 };
    }
    return { data: base, step: 0 };
}