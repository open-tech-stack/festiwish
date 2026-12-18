"use client";
import { useRouter } from "next/navigation";
import { Lightbulb, Wand2, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { setInspiration } from "@/features/creations/inspire";
import type { Creation } from "@/types";

export function PassItOnDialog({ card, open, onOpenChange }: { card: Creation; open: boolean; onOpenChange: (o: boolean) => void }) {
    const router = useRouter();
    const options = [
        { icon: Wand2, title: "Nouvelle carte", text: "Choisis un modèle dans la bibliothèque.", go: () => router.push("/creation") },
        {
            icon: Lightbulb,
            title: "S'inspirer de cette carte",
            text: "Reprends l'image, le texte, le style et l'animation, puis personnalise.",
            go: () => { setInspiration(card); router.push("/creation?from=session"); },
        },
    ];
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="glass border-gold-400/20 text-white">
                <DialogHeader>
                    <DialogTitle className="inline-flex items-center gap-2 font-display text-2xl text-gold"><Sparkles className="size-7 text-gold-400" />À ton tour de répandre la magie</DialogTitle>
                    <DialogDescription>Comment veux-tu commencer ?</DialogDescription>
                </DialogHeader>
                <div className="grid gap-3">
                    {options.map((o) => (
                        <button key={o.title} type="button" onClick={o.go} className="glass flex items-start gap-3 rounded-xl p-4 text-left transition hover:border-gold-400/40">
                            <o.icon className="mt-0.5 size-6 shrink-0 text-gold-400" />
                            <span><span className="block font-medium text-white">{o.title}</span><span className="text-sm text-slate-300">{o.text}</span></span>
                        </button>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    );
}