import { z } from "zod";
import config from "@/data/configuration.json";

export const textLimits = {
    main: config.limits.mainText,
    personal: config.limits.personalMessage,
    signature: config.limits.signature,
} as const;

export const identitySchema = z.object({
    firstName: z.string().trim().min(1, "Prénom obligatoire").max(40),
    lastName: z.string().trim().min(1, "Nom obligatoire").max(40),
    nickname: z.string().trim().min(1, "Surnom obligatoire").max(30),
});

export const recipientSchema = z.object({
    firstName: z.string().trim().min(1, "Le prénom du destinataire est obligatoire").max(40, "Prénom trop long"),
    lastName: z.string().trim().max(40, "Nom trop long").optional(),
    nickname: z.string().trim().max(30, "Surnom trop long").optional(),
});

export const creationTextSchema = z.object({
    mainText: z.string().trim().min(1).max(textLimits.main),
    personalMessage: z.string().trim().max(textLimits.personal),
    signature: z.string().trim().min(1).max(textLimits.signature),
});

const eventEnum = z.enum(["noel", "nouvel-an"]);

/** Chemin public autorisé uniquement (jamais d'URL externe ni de ".." ) */
/**
 * Références d'image autorisées pour une carte partagée :
 * - un fichier du projet (/images/…, /backgrounds/…)
 * - une photo Unsplash
 * - une image envoyée par un utilisateur dans le store Blob de FestiWish (/uploads/…)
 * Jamais d'URL arbitraire.
 */
export const libraryRefSchema = z
  .string()
  .max(300)
  .regex(
    /^(\/(images|backgrounds|animations)\/[\w\-./]+|https:\/\/images\.unsplash\.com\/photo-[\w-]+\?[\w=&.%-]*|https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/uploads\/[\w\-./]+)$/,
    "Chemin d'image invalide",
  )
  .refine((s) => !s.includes(".."), "Chemin d'image invalide");

export const imageSchema = z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("library"), ref: libraryRefSchema }),
    z.object({ kind: z.literal("upload"), ref: z.string().min(1).max(100) }),
    z.object({
        kind: z.literal("inline"),
        ref: z
            .string()
            .max(8_000_000)
            .regex(/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/, "Image intégrée invalide"),
    }),
]);

export const creationSchema = z.object({
    id: z.string().min(1).max(100),
    templateId: z.string().max(100).nullable(),
    event: eventEnum,
    sender: z.object({ name: z.string().max(100), signature: z.string().max(textLimits.signature) }),
    recipient: z.object({
        firstName: z.string().max(40),
        lastName: z.string().max(40).optional(),
        nickname: z.string().max(30).optional(),
    }),
    image: imageSchema,
    mainText: z.string().max(textLimits.main),
    personalMessage: z.string().max(textLimits.personal),
    animation: z.string().max(40),
    status: z.enum(["draft", "final"]),
    createdAt: z.string().max(40),
    history: z
        .array(z.object({ action: z.enum(["created", "share-prepared", "share-triggered", "exported"]), at: z.string().max(40) }))
        .max(500),
});

export const receivedCardSchema = z.object({
    id: z.string().min(1).max(100),
    receivedAt: z.string().max(40),
    creation: creationSchema,
});

/** Fichier de carte (.festiwish) : traité comme non fiable */
export const bundleSchema = z.object({
    app: z.literal("festiwish"),
    version: z.literal(1),
    creation: creationSchema.refine(
        (c) => c.recipient.firstName.trim().length > 0 && c.mainText.trim().length > 0,
        "Carte incomplète",
    ),
});