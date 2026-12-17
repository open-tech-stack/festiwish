import { getDB } from "../indexed-db";

export const favoritesRepo = {
    async ids(): Promise<string[]> {
        return (await (await getDB()).getAllKeys("favorites")) as string[];
    },
    async add(templateId: string) {
        await (await getDB()).put("favorites", { templateId, addedAt: new Date().toISOString() });
    },
    async remove(templateId: string) {
        await (await getDB()).delete("favorites", templateId);
    },
};