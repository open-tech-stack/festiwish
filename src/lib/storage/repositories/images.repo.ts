import { getDB } from "../indexed-db";

export const imagesRepo = {
    async get(id: string) {
        return (await getDB()).get("images", id);
    },
    async put(id: string, blob: Blob) {
        await (await getDB()).put("images", { id, blob });
    },
    async remove(id: string) {
        await (await getDB()).delete("images", id);
    },
    async all() {
        return (await getDB()).getAll("images");
    },
};