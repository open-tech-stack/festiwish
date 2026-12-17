import { receptionsRepo } from "@/lib/storage/repositories/receptions.repo";
import { duplicateImage, releaseImage } from "@/features/creations/image-io";
import { newId } from "@/lib/utils/id";
import type { Creation, ReceivedCard } from "@/types";

/** Enregistre volontairement une carte dans « Mes reçus » (image personnelle copiée dans IndexedDB). */
export async function keepCard(c: Creation): Promise<ReceivedCard> {
    const image = await duplicateImage(c.image);
    const rec: ReceivedCard = {
        id: newId(),
        receivedAt: new Date().toISOString(),
        creation: { ...c, image, status: "final" },
    };
    await receptionsRepo.save(rec);
    return rec;
}

export async function deleteReception(r: ReceivedCard) {
    await receptionsRepo.remove(r.id);
    await releaseImage(r.creation.image);
}