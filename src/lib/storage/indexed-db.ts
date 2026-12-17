import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type { Creation, ReceivedCard } from "@/types";

interface FestiDB extends DBSchema {
    creations: { key: string; value: Creation };
    receptions: { key: string; value: ReceivedCard };
    favorites: { key: string; value: { templateId: string; addedAt: string } };
    images: { key: string; value: { id: string; blob: Blob } };
}

let dbPromise: Promise<IDBPDatabase<FestiDB>> | null = null;

export function getDB() {
    if (typeof window === "undefined") throw new Error("IndexedDB: côté client uniquement");
    dbPromise ??= openDB<FestiDB>("festiwish", 1, {
        upgrade(db) {
            db.createObjectStore("creations", { keyPath: "id" });
            db.createObjectStore("receptions", { keyPath: "id" });
            db.createObjectStore("favorites", { keyPath: "templateId" });
            db.createObjectStore("images", { keyPath: "id" });
        },
    });
    return dbPromise;
}