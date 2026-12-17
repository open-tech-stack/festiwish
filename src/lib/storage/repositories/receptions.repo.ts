import { getDB } from "../indexed-db";
import { receivedCardSchema } from "@/lib/validations/schemas";
import type { ReceivedCard } from "@/types";

export const receptionsRepo = {
    async all(): Promise<ReceivedCard[]> {
        const rows = await (await getDB()).getAll("receptions");
        return rows
            .filter((r) => receivedCardSchema.safeParse(r).success)
            .sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
    },
    async get(id: string) {
        return (await getDB()).get("receptions", id);
    },
    async save(r: ReceivedCard) {
        await (await getDB()).put("receptions", r);
    },
    async remove(id: string) {
        await (await getDB()).delete("receptions", id);
    },
};