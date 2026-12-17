import type { Creation } from "@/types";

const split = (t: string) => (t.match(/[^.!?…\n]+(?:[.!?…]+|$)/g) ?? [t]).map((s) => s.trim()).filter(Boolean);

/** Les phrases apparaissent une par une : texte principal, puis message personnel. */
export function buildWishes(c: Pick<Creation, "mainText" | "personalMessage">): string[] {
    return [...split(c.mainText), ...split(c.personalMessage)];
}