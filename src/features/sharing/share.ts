import { slug } from "@/lib/utils/format";
import type { Creation } from "@/types";

export const wishesText = (c: Pick<Creation, "mainText" | "personalMessage" | "sender">) =>
    [c.mainText, c.personalMessage, `— ${c.sender.signature}`].filter(Boolean).join("\n\n");

export const fileBase = (c: Pick<Creation, "recipient">) => `festiwish-${slug(c.recipient.firstName)}`;

export async function copyText(text: string) {
    await navigator.clipboard.writeText(text);
}

export async function shareImage(blob: Blob, title: string, text: string): Promise<"shared" | "unsupported" | "cancelled"> {
    const file = new File([blob], "festiwish.png", { type: "image/png" });
    if (typeof navigator.canShare !== "function" || !navigator.canShare({ files: [file] })) return "unsupported";
    try {
        await navigator.share({ files: [file], title, text });
        return "shared";
    } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return "cancelled";
        throw e;
    }
}