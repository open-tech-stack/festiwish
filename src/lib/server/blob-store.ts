import { randomBytes } from "node:crypto";
import { del, head, list, put, BlobNotFoundError } from "@vercel/blob";
import { payloadSchema, type Payload } from "@/lib/share/payload";

const ALPHABET = "23456789abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"; // sans 0/O/1/l/I
export const ID_RE = /^[2-9a-km-zA-HJ-NP-Z]{8}$/;

export const blobConfigured = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

export function newShortId(): string {
  const bytes = randomBytes(8);
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

export async function saveCard(payload: Payload): Promise<string> {
  for (let i = 0; i < 3; i++) {
    const id = newShortId();
    try {
      await put(`cards/${id}.json`, JSON.stringify(payload), {
        access: "public",
        contentType: "application/json",
        addRandomSuffix: false,
        allowOverwrite: false,
      });
      return id;
    } catch (e) {
      if (e instanceof Error && /already exists/i.test(e.message)) continue; // collision improbable : on retente
      throw e;
    }
  }
  throw new Error("Impossible de générer un identifiant");
}

export async function readCard(id: string): Promise<Payload | null> {
  if (!ID_RE.test(id) || !blobConfigured()) return null;
  try {
    const meta = await head(`cards/${id}.json`);
    const res = await fetch(meta.url, { cache: "no-store" });
    if (!res.ok) return null;
    const parsed = payloadSchema.safeParse(await res.json());
    return parsed.success ? parsed.data : null; // les données du store sont non fiables : on revalide
  } catch (e) {
    if (e instanceof BlobNotFoundError) return null;
    console.error("[blob] readCard", e);
    return null;
  }
}

export async function saveUpload(file: Blob, ext: string, contentType: string): Promise<string> {
  const r = await put(`uploads/img.${ext}`, file, { access: "public", contentType, addRandomSuffix: true });
  return r.url;
}

/* ------------------------------------------------------------------ */
/* Nettoyage automatique : seuil haut → on supprime les plus anciens   */
/* ------------------------------------------------------------------ */

const MB = 1024 * 1024;
const MAX_BYTES = Number(process.env.BLOB_MAX_MB ?? 700) * MB; // seuil haut (plan gratuit : 1 Go)
const TARGET_RATIO = 0.7; // on redescend à 70 % du seuil
const MIN_AGE_MS = 60 * 60 * 1000; // on ne touche jamais aux fichiers de moins d'1 h
const CHECK_EVERY_MS = 5 * 60 * 1000; // au plus une vérification toutes les 5 min par instance

let lastCheck = 0;

export async function cleanupIfNeeded(force = false): Promise<{ total: number; deleted: number } | null> {
  const now = Date.now();
  if (!force && now - lastCheck < CHECK_EVERY_MS) return null;
  lastCheck = now;

  const all: { url: string; size: number; at: number }[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ cursor, limit: 1000 });
    for (const b of page.blobs) all.push({ url: b.url, size: b.size, at: new Date(b.uploadedAt).getTime() });
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  let total = all.reduce((n, b) => n + b.size, 0);
  if (total <= MAX_BYTES) return { total, deleted: 0 };

  const target = MAX_BYTES * TARGET_RATIO;
  const victims: string[] = [];
  for (const b of all.sort((x, y) => x.at - y.at)) {
    if (total <= target) break;
    if (now - b.at < MIN_AGE_MS) continue;
    victims.push(b.url);
    total -= b.size;
  }
  for (let i = 0; i < victims.length; i += 100) await del(victims.slice(i, i + 100));
  return { total, deleted: victims.length };
}

/** Marqueur « cadeau ouvert » : `opened/<id>.json`. Le premier appel crée le marqueur et renvoie true. */
export async function claimCard(id: string): Promise<boolean> {
  if (!ID_RE.test(id) || !blobConfigured()) return true;
  if (await isOpened(id)) return false;
  try {
    await put(`opened/${id}.json`, JSON.stringify({ at: Date.now() }), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: "application/json",
    });
    return true;
  } catch (e) {
    // Course entre deux ouvertures simultanées : le perdant voit que le marqueur existe déjà.
    if (await isOpened(id)) return false;
    console.error("[blob] claimCard", e);
    return true; // en cas d'erreur de stockage on ne bloque pas le destinataire
  }
}

export async function isOpened(id: string): Promise<boolean> {
  if (!ID_RE.test(id) || !blobConfigured()) return false;
  try {
    await head(`opened/${id}.json`);
    return true;
  } catch (e) {
    if (e instanceof BlobNotFoundError) return false;
    console.error("[blob] isOpened", e);
    return false;
  }
}
