import { z } from "zod";
import { libraryRefSchema, textLimits } from "@/lib/validations/schemas";
import { newId } from "@/lib/utils/id";
import type { Creation } from "@/types";

const MAX_LINK = 2000;

const payloadSchema = z.object({
  v: z.literal(1),
  e: z.enum(["noel", "nouvel-an"]),
  s: z.string().max(100),
  g: z.string().min(1).max(textLimits.signature),
  f: z.string().min(1).max(40),
  l: z.string().max(40).optional(),
  n: z.string().max(30).optional(),
  i: libraryRefSchema,
  m: z.string().min(1).max(textLimits.main),
  p: z.string().max(textLimits.personal),
  a: z.string().max(40),
});

const toB64Url = (s: string) =>
  btoa(String.fromCharCode(...Array.from(new TextEncoder().encode(s)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

const fromB64Url = (s: string) => {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4);
  return new TextDecoder().decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)));
};

export function buildShareLink(c: Creation): string | null {
  if (c.image.kind !== "library") return null;
  const payload = {
    v: 1, e: c.event, s: c.sender.name, g: c.sender.signature, f: c.recipient.firstName,
    l: c.recipient.lastName, n: c.recipient.nickname, i: c.image.ref, m: c.mainText, p: c.personalMessage, a: c.animation,
  };
  const url = `${window.location.origin}/reception#d=${toB64Url(JSON.stringify(payload))}`;
  return url.length <= MAX_LINK ? url : null;
}

export function decodeShareLink(token: string): Creation | null {
  try {
    const r = payloadSchema.safeParse(JSON.parse(fromB64Url(decodeURIComponent(token))));
    if (!r.success) return null;
    const p = r.data;
    return {
      id: newId(), templateId: null, event: p.e,
      sender: { name: p.s, signature: p.g },
      recipient: { firstName: p.f, lastName: p.l, nickname: p.n },
      image: { kind: "library", ref: p.i },
      mainText: p.m, personalMessage: p.p, animation: p.a,
      status: "final", createdAt: new Date().toISOString(), history: [],
    };
  } catch {
    return null;
  }
}