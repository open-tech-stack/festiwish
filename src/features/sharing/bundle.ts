import { bundleSchema } from "@/lib/validations/schemas";
import { imageToBlob } from "@/features/creations/image-io";
import { blobToDataUrl } from "@/lib/utils/blob";
import { newId } from "@/lib/utils/id";
import type { Creation } from "@/types";

export async function buildBundle(c: Creation) {
    let image = c.image;
    if (c.image.kind === "upload") {
        const blob = await imageToBlob(c.image);
        if (!blob) throw new Error("Image introuvable");
        image = { kind: "inline", ref: await blobToDataUrl(blob) };
    }
    return { app: "festiwish" as const, version: 1 as const, creation: { ...c, image, status: "final" as const } };
}

export function parseBundle(text: string): { ok: true; creation: Creation } | { ok: false; error: string } {
    try {
        const r = bundleSchema.safeParse(JSON.parse(text));
        if (!r.success) return { ok: false, error: "Ce fichier n'est pas une carte FestiWish valide." };
        return { ok: true, creation: { ...r.data.creation, id: newId(), history: [] } };
    } catch {
        return { ok: false, error: "Fichier illisible." };
    }
}