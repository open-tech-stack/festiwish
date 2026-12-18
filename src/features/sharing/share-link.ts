import { creationToPayload, payloadSchema, payloadToCreation } from "@/lib/share/payload";
import type { Creation } from "@/types";

/** Lien « long » autonome (données dans le # de l'URL). Repli quand le lien court est indisponible. */
const MAX_LINK = 2000;

const toB64Url = (s: string) =>
  btoa(String.fromCharCode(...Array.from(new TextEncoder().encode(s)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

const fromB64Url = (s: string) => {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4);
  return new TextDecoder().decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)));
};

export function buildShareLink(c: Creation): string | null {
  const payload = creationToPayload(c);
  if (!payload) return null;
  const url = `${window.location.origin}/reception#d=${toB64Url(JSON.stringify(payload))}`;
  return url.length <= MAX_LINK ? url : null;
}

export function decodeShareLink(token: string): Creation | null {
  try {
    const r = payloadSchema.safeParse(JSON.parse(fromB64Url(decodeURIComponent(token))));
    return r.success ? payloadToCreation(r.data) : null;
  } catch {
    return null;
  }
}
