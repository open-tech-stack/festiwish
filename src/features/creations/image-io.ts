import { imagesRepo } from "@/lib/storage/repositories/images.repo";
import { dataUrlToBlob } from "@/lib/utils/blob";
import { newId } from "@/lib/utils/id";
import type { CardImageRef } from "@/types";

export async function imageToBlob(image: CardImageRef): Promise<Blob | null> {
    if (image.kind === "upload") return (await imagesRepo.get(image.ref))?.blob ?? null;
    if (image.kind === "inline") return dataUrlToBlob(image.ref);
    return null;
}

/** Copie une image personnelle pour qu'une carte soit indépendante des autres. */
export async function duplicateImage(image: CardImageRef): Promise<CardImageRef> {
    if (image.kind === "library") return image;
    const blob = await imageToBlob(image);
    if (!blob) throw new Error("Image introuvable");
    const id = newId();
    await imagesRepo.put(id, blob);
    return { kind: "upload", ref: id };
}

export async function releaseImage(image: CardImageRef | null) {
    if (image?.kind === "upload") await imagesRepo.remove(image.ref).catch(() => { });
}