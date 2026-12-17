export type EventId = "noel" | "nouvel-an";

export interface Identity {
  firstName: string;
  lastName: string;
  nickname: string;
}

export interface Template {
  id: string;
  event: EventId;
  category: string;
  title: string;
  description: string;
  image: string;
  message: string;
  animation: string;
  active: boolean;
  style?: string;
  kind?: "voeu" | "poeme";
}

export type ImageKind = "library" | "upload" | "inline";
/** library = chemin public, upload = clé IndexedDB, inline = data URL (en mémoire / fichier importé) */
export interface CardImageRef {
  kind: ImageKind;
  ref: string;
}

export type CreationStatus = "draft" | "final";
export type ShareAction = "created" | "share-prepared" | "share-triggered" | "exported";

export interface Creation {
  id: string;
  templateId: string | null;
  event: EventId;
  sender: { name: string; signature: string };
  recipient: { firstName: string; lastName?: string; nickname?: string };
  image: CardImageRef;
  mainText: string;
  personalMessage: string;
  animation: string;
  status: CreationStatus;
  createdAt: string;
  history: { action: ShareAction; at: string }[];
}

export type CardData = Pick<
  Creation,
  "event" | "sender" | "recipient" | "image" | "mainText" | "personalMessage" | "animation"
>;

export interface ReceivedCard {
  id: string;
  creation: Creation;
  receivedAt: string;
}