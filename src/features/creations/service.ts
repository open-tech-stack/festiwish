import { creationsRepo } from "@/lib/storage/repositories/creations.repo";
import { releaseImage } from "@/features/creations/image-io";
import type { Creation, ShareAction } from "@/types";

export async function deleteCreation(c: Creation) {
    await creationsRepo.remove(c.id);
    await releaseImage(c.image);
}

export async function recordAction(id: string, action: ShareAction) {
    const c = await creationsRepo.get(id);
    if (!c || c.status !== "final") return;
    await creationsRepo.save({ ...c, history: [...c.history, { action, at: new Date().toISOString() }] });
}