import { z } from "zod";
import { libraryRefSchema, textLimits } from "@/lib/validations/schemas";
import { newId } from "@/lib/utils/id";
import type { Creation } from "@/types";

/** Format compact d'une carte partagée (lien long #d=… et lien court /c/…). */
export const payloadSchema = z.object({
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
  /** true : lien à usage unique (/c/<id> ne s'ouvre qu'une fois, sauf sur l'appareil qui l'a ouvert). */
  u: z.boolean().optional(),
});

export type Payload = z.infer<typeof payloadSchema>;

/** null si l'image n'est pas partageable telle quelle (image locale non envoyée). */
export function creationToPayload(c: Creation): Payload | null {
  if (c.image.kind !== "library") return null;
  return {
    v: 1,
    e: c.event,
    s: c.sender.name,
    g: c.sender.signature,
    f: c.recipient.firstName,
    l: c.recipient.lastName,
    n: c.recipient.nickname,
    i: c.image.ref,
    m: c.mainText,
    p: c.personalMessage,
    a: c.animation,
  };
}

export function payloadToCreation(p: Payload): Creation {
  return {
    id: newId(),
    templateId: null,
    event: p.e,
    sender: { name: p.s, signature: p.g },
    recipient: { firstName: p.f, lastName: p.l, nickname: p.n },
    image: { kind: "library", ref: p.i },
    mainText: p.m,
    personalMessage: p.p,
    animation: p.a,
    status: "final",
    createdAt: new Date().toISOString(),
    history: [],
  };
}
