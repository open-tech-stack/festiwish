import type { CardData, Template } from "@/types";

export function templateToCardData(t: Template): CardData {
    return {
        event: t.event,
        sender: { name: "FestiWish", signature: "FestiWish" },
        recipient: { firstName: "toi" },
        image: { kind: "library", ref: t.image },
        mainText: t.message,
        personalMessage: "",
        animation: t.animation,
    };
}