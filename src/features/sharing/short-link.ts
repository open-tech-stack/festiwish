import { creationToPayload } from "@/lib/share/payload";
import { imageToBlob } from "@/features/creations/image-io";
import type { Creation } from "@/types";

export class ShortLinkUnavailable extends Error {}

const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };

/** Envoie l'image personnelle (si besoin) puis enregistre la carte : renvoie un lien court /c/<id>. */
export async function createShortLink(c: Creation, singleUse = false): Promise<string> {
  let card = c;
  if (c.image.kind !== "library") {
    const blob = await imageToBlob(c.image);
    if (!blob) throw new Error("Image introuvable");
    const type = EXT[blob.type] ? blob.type : "image/jpeg";
    const fd = new FormData();
    fd.set("file", new File([blob], `image.${EXT[type]}`, { type }));
    const up = await fetch("/api/uploads", { method: "POST", body: fd });
    if (up.status === 503) throw new ShortLinkUnavailable();
    if (up.status === 429) throw new Error("Trop d'envois d'images, réessaie dans quelques minutes.");
    if (!up.ok) throw new Error("L'image n'a pas pu être envoyée.");
    const { url } = (await up.json()) as { url: string };
    card = { ...c, image: { kind: "library", ref: url } };
  }
  const payload = creationToPayload(card);
  if (!payload) throw new Error("Carte non partageable");
  if (singleUse) payload.u = true;
  const res = await fetch("/api/cards", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (res.status === 503) throw new ShortLinkUnavailable();
  if (res.status === 429) throw new Error("Trop de liens créés, réessaie dans quelques minutes.");
  if (!res.ok) throw new Error("Le lien n'a pas pu être créé.");
  return ((await res.json()) as { url: string }).url;
}

export const whatsappUrl = (link: string, c: Pick<Creation, "recipient" | "sender">) =>
  `https://wa.me/?text=${encodeURIComponent(`Une surprise t'attend, ${c.recipient.firstName} ! Ouvre ton cadeau : ${link}`)}`;
