"use client";
import { Quote, User } from "lucide-react";
import { AnimationLayer } from "@/components/animations/animation-layer";
import { CardImage } from "@/components/shared/card-image";
import { recipientLabel } from "@/lib/utils/format";
import { cn } from "@/lib/utils";
import type { CardData } from "@/types";

export function CardView({
    creation,
    animate = true,
    replayKey = 0,
    className,
    ref,
}: {
    creation: CardData;
    animate?: boolean;
    replayKey?: number;
    className?: string;
    ref?: React.Ref<HTMLDivElement>;
}) {
    const recipient = recipientLabel(creation.recipient);

    return (
        <div
            ref={ref}
            className={cn(
                "relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-gold-400/40 bg-linear-to-b from-night-900 to-night-950 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(242,207,102,0.1)]",
                className,
            )}
        >
            {/* Image avec bordure lumineuse */}
            <div className="relative">
                <CardImage
                    image={creation.image}
                    event={creation.event}
                    alt=""
                    className="aspect-4/3 w-full"
                />
                {/* Dégradé de transition vers le texte */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-night-900 to-transparent" />
            </div>

            {/* Contenu */}
            <div className="space-y-5 p-6 text-center">
                {/* Destinataire */}
                <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/20 bg-gold-500/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.25em] text-gold-300">
                    <User className="size-3" />
                    Pour {recipient || "toi"}
                </div>

                {/* Message principal */}
                <div className="relative">
                    <Quote
                        className="absolute -left-1 -top-2 size-5 text-gold-400/20"
                        aria-hidden
                    />
                    <p className="whitespace-pre-line font-display text-xl leading-relaxed text-white">
                        {creation.mainText}
                    </p>
                </div>

                {/* Message personnel */}
                {creation.personalMessage && (
                    <div className="relative border-t border-white/10 pt-4">
                        <p className="whitespace-pre-line text-sm italic text-slate-300">
                            {creation.personalMessage}
                        </p>
                    </div>
                )}

                {/* Signature */}
                <div className="flex items-center justify-center gap-2 pt-2">
                    <span className="h-px w-8 bg-linear-to-r from-transparent to-gold-400/50" />
                    <p className="font-display text-lg text-gold-soft">
                        {creation.sender.signature}
                    </p>
                    <span className="h-px w-8 bg-linear-to-l from-transparent to-gold-400/50" />
                </div>
            </div>

            {/* Animation superposée */}
            {animate && (
                <AnimationLayer
                    key={replayKey}
                    animationId={creation.animation}
                    className="absolute inset-0 size-full"
                />
            )}
        </div>
    );
}