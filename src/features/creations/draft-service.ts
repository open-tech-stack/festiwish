import { creationsRepo } from "@/lib/storage/repositories/creations.repo";
import { draftToCreation, type DraftData } from "@/features/creations/draft";
import type { Creation, Identity } from "@/types";

export async function saveDraft(d: DraftData, identity: Identity) {
    const existing = await creationsRepo.get(d.id);
    if (existing?.status === "final") return; // ne jamais écraser une carte finalisée
    await creationsRepo.save(draftToCreation(d, identity, "draft"));
}

export async function finalizeCreation(d: DraftData, identity: Identity): Promise<Creation> {
    const c = draftToCreation(d, identity, "final");
    await creationsRepo.save(c);
    return c;
}