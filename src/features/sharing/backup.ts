import { z } from "zod";
import { creationSchema, identitySchema, receivedCardSchema } from "@/lib/validations/schemas";
import { creationsRepo } from "@/lib/storage/repositories/creations.repo";
import { receptionsRepo } from "@/lib/storage/repositories/receptions.repo";
import { favoritesRepo } from "@/lib/storage/repositories/favorites.repo";
import { imagesRepo } from "@/lib/storage/repositories/images.repo";
import { ls } from "@/lib/storage/local-storage";
import { blobToDataUrl, dataUrlToBlob } from "@/lib/utils/blob";
import type { Identity } from "@/types";

const identityStorageKey = "festiwish:identity";

const backupSchema = z.object({
    app: z.literal("festiwish-backup"),
    version: z.literal(1),
    exportedAt: z.string(),
    identity: identitySchema.nullable(),
    creations: z.array(creationSchema),
    receptions: z.array(receivedCardSchema),
    favorites: z.array(z.string().max(100)),
    images: z.array(
        z.object({
            id: z.string().max(100),
            data: z.string().max(8_000_000).regex(/^data:image\/(png|jpeg|webp|gif);base64,/),
        }),
    ),
});

export async function exportBackup(): Promise<Blob> {
    const [creations, receptions, favorites, images] = await Promise.all([
        creationsRepo.all(),
        receptionsRepo.all(),
        favoritesRepo.ids(),
        imagesRepo.all(),
    ]);
    const payload = {
        app: "festiwish-backup" as const,
        version: 1 as const,
        exportedAt: new Date().toISOString(),
        identity: ls.get<Identity>(identityStorageKey) ?? null,
        creations,
        receptions,
        favorites,
        images: await Promise.all(images.map(async (i) => ({ id: i.id, data: await blobToDataUrl(i.blob) }))),
    };
    return new Blob([JSON.stringify(payload)], { type: "application/json" });
}

export async function importBackup(file: File) {
    if (file.size > 80_000_000) throw new Error("Fichier trop volumineux.");
    let raw: unknown;
    try {
        raw = JSON.parse(await file.text());
    } catch {
        throw new Error("Fichier illisible.");
    }
    const parsed = backupSchema.safeParse(raw);
    if (!parsed.success) throw new Error("Ce fichier n'est pas une sauvegarde FestiWish valide.");
    const b = parsed.data;

    for (const i of b.images) await imagesRepo.put(i.id, await dataUrlToBlob(i.data));
    for (const c of b.creations) await creationsRepo.save(c);
    for (const r of b.receptions) await receptionsRepo.save(r);
    for (const id of b.favorites) await favoritesRepo.add(id);
    if (b.identity && !ls.get(identityStorageKey)) ls.set(identityStorageKey, b.identity);

    return { creations: b.creations.length, receptions: b.receptions.length, favorites: b.favorites.length };
}