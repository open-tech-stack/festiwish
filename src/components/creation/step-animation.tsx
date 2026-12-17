"use client";
import { AnimationLayer } from "@/components/animations/animation-layer";
import { CardImage } from "@/components/shared/card-image";
import { animationsFor } from "@/lib/data";
import { useDraft } from "@/stores/creation-draft.store";
import { cn } from "@/lib/utils";

export function StepAnimation() {
    const d = useDraft();
    if (!d.event) return null;
    return (
        <div className="space-y-6">
            <header>
                <h2 className="font-display text-2xl text-gold">Choisis une animation</h2>
                <p className="text-sm text-slate-400">Effets visuels uniquement : aucun son, jamais.</p>
            </header>

            <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl border border-gold-400/30">
                <CardImage image={d.image} event={d.event} alt="" className="absolute inset-0" />
                <AnimationLayer key={d.animation} animationId={d.animation} className="absolute inset-0 size-full" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                {animationsFor(d.event).map((a) => (
                    <button key={a.id} type="button" aria-pressed={d.animation === a.id} onClick={() => d.patch({ animation: a.id })}
                        className={cn("glass rounded-xl p-4 text-left transition hover:border-gold-400/40", d.animation === a.id && "ring-2 ring-gold-400")}>
                        <p className="font-medium text-white">{a.label}</p>
                        <p className="text-sm text-slate-400">{a.description}</p>
                    </button>
                ))}
            </div>
        </div>
    );
}