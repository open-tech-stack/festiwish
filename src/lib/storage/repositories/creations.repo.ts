import { getDB } from "../indexed-db";
import { creationSchema } from "@/lib/validations/schemas";
import type { Creation } from "@/types";

export const creationsRepo = {
    async all(): Promise<Creation[]> {
        const rows = await (await getDB()).getAll("creations");
        return rows
            .filter((r) => creationSchema.safeParse(r).success)
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    async get(id: string) {
        return (await getDB()).get("creations", id);
    },
    async save(c: Creation) {
        await (await getDB()).put("creations", c);
    },
    async remove(id: string) {
        await (await getDB()).delete("creations", id);
    },
};