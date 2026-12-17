import { duplicateImage } from "@/features/creations/image-io";
import type { DraftData } from "@/features/creations/draft";
import type { Creation } from "@/types";

export async function inspireFrom(c: Creation): Promise<Partial<DraftData>> {
    return {
        source: "inspired",
        event: c.event,
        templateId: c.templateId,
        image: await duplicateImage(c.image),
        mainText: c.mainText,
        personalMessage: "",
        animation: c.animation,
    };
}

// Transmission en mémoire (navigation interne), sans limite de taille
let pending: Creation | null = null;
export const setInspiration = (c: Creation) => { pending = c; };
export const takeInspiration = () => { const c = pending; pending = null; return c; };