import { recipientSchema, textLimits } from "@/lib/validations/schemas";
import { newId } from "@/lib/utils/id";
import type { CardImageRef, Creation, CreationStatus, EventId, Identity, Template } from "@/types";

export interface DraftData {
    id: string;
    createdAt: string;
    source: "template" | "blank" | "inspired" | null;
    event: EventId | null;
    templateId: string | null;
    signature: string;
    recipient: { firstName: string; lastName: string; nickname: string };
    image: CardImageRef | null;
    mainText: string;
    personalMessage: string;
    animation: string;
}

export function emptyDraft(identity?: Identity | null): DraftData {
    return {
        id: newId(),
        createdAt: new Date().toISOString(),
        source: null,
        event: null,
        templateId: null,
        signature: identity?.nickname ?? "",
        recipient: { firstName: "", lastName: "", nickname: "" },
        image: null,
        mainText: "",
        personalMessage: "",
        animation: "sparkles",
    };
}

export function applyTemplate(d: DraftData, t: Template): DraftData {
    return {
        ...d,
        source: "template",
        event: t.event,
        templateId: t.id,
        image: { kind: "library", ref: t.image },
        mainText: t.message,
        animation: t.animation,
    };
}

export function stepError(step: number, d: DraftData): string | null {
    switch (step) {
        case 1: {
            const r = recipientSchema.safeParse(d.recipient);
            return r.success ? null : r.error.issues[0].message;
        }
        case 2:
            return d.source && d.event ? null : "Choisis un modèle, une carte vierge ou une carte existante.";
        case 3:
            return d.image ? null : "Choisis ou importe une image.";
        case 4: {
            const t = d.mainText.trim();
            if (!t) return "Écris le texte principal de ta carte.";
            if (t.length > textLimits.main) return `Texte principal limité à ${textLimits.main} caractères.`;
            if (d.personalMessage.length > textLimits.personal) return `Message personnel limité à ${textLimits.personal} caractères.`;
            return null;
        }
        case 5: {
            const s = d.signature.trim();
            if (!s) return "Ajoute une signature.";
            if (s.length > textLimits.signature) return `Signature limitée à ${textLimits.signature} caractères.`;
            return null;
        }
        case 6:
            return d.animation ? null : "Choisis une animation.";
        default:
            return null;
    }
}

export function firstInvalidStep(d: DraftData): number {
    for (let s = 1; s <= 6; s++) if (stepError(s, d)) return s;
    return 7;
}

export function draftToCreation(d: DraftData, identity: Identity, status: CreationStatus): Creation {
    const now = new Date().toISOString();
    return {
        id: d.id,
        templateId: d.templateId,
        event: d.event!,
        sender: { name: `${identity.firstName} ${identity.lastName}`.trim(), signature: d.signature.trim() },
        recipient: {
            firstName: d.recipient.firstName.trim(),
            lastName: d.recipient.lastName.trim() || undefined,
            nickname: d.recipient.nickname.trim() || undefined,
        },
        image: d.image!,
        mainText: d.mainText.trim(),
        personalMessage: d.personalMessage.trim(),
        animation: d.animation,
        status,
        createdAt: status === "final" ? now : d.createdAt,
        history: status === "final" ? [{ action: "created", at: now }] : [],
    };
}

export function creationToDraft(c: Creation): DraftData {
    return {
        id: c.id,
        createdAt: c.createdAt,
        source: c.templateId ? "template" : "blank",
        event: c.event,
        templateId: c.templateId,
        signature: c.sender.signature,
        recipient: { firstName: c.recipient.firstName, lastName: c.recipient.lastName ?? "", nickname: c.recipient.nickname ?? "" },
        image: c.image,
        mainText: c.mainText,
        personalMessage: c.personalMessage,
        animation: c.animation,
    };
}