"use client";
import { Quote, User } from "lucide-react";
import { AnimationLayer } from "@/components/animations/animation-layer";
import { CardImage, useImageRatio } from "@/components/shared/card-image";
import { recipientLabel } from "@/lib/utils/format";
import { cn } from "@/lib/utils";
import type { CardData } from "@/types";

export function CardView({
    creation,
    animate = true,
    replayKey = 0,
    className,
    wide = false,
    ref,
}: {
    creation: CardData;
    animate?: boolean;
    replayKey?: number;
    className?: string;
    /** Autorise la disposition horizontale (image | texte) sur grand écran pour éviter une carte trop haute. */
    wide?: boolean;
    ref?: React.Ref<HTMLDivElement>;
}) {
    const recipient = recipientLabel(creation.recipient);
    const ratio = useImageRatio(creation.image);
    const portrait = ratio !== null && ratio < 0.95;

    return (
        <div className={cn("@container mx-auto w-full", wide ? "max-w-sm md:max-w-3xl" : "max-w-sm")}>
            <div
                ref={ref}
                className={cn(
                    "relative flex flex-col overflow-hidden rounded-3xl border border-gold-400/40 bg-linear-to-b from-night-900 to-night-950 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(242,207,102,0.1)] @2xl:flex-row",
                    className,
                )}
            >
                {/* Image toujours visible en entier : portrait = bandeau haut limité, large écran = colonne */}
                <div className="relative shrink-0 @2xl:w-5/12">
                    <CardImage
                        image={creation.image}
                        event={creation.event}
                        alt=""
                        contain
                        className={cn(
                            "w-full @2xl:h-full @2xl:min-h-80",
                            portrait ? "h-[min(46dvh,24rem)] @2xl:h-full" : "aspect-16/10 @2xl:aspect-auto",
                        )}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-night-900 to-transparent @2xl:hidden" />
                </div>

                <div className="flex flex-1 flex-col justify-center gap-3 p-5 text-center @2xl:gap-4 @2xl:p-8">
                    <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-gold-400/20 bg-gold-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-gold-300">
                        <User className="size-3" />
                        Pour {recipient || "toi"}
                    </div>

                    <div className="relative">
                        <Quote className="absolute -left-1 -top-2 size-6 text-gold-400/20" aria-hidden />
                        <p className="whitespace-pre-line font-display text-xl leading-relaxed text-white @2xl:text-2xl">{creation.mainText}</p>
                    </div>

                    {creation.personalMessage && (
                        <div className="relative border-t border-white/10 pt-3">
                            <p className="whitespace-pre-line text-base italic text-slate-200">{creation.personalMessage}</p>
                        </div>
                    )}

                    <div className="space-y-1 pt-1">
                        <div className="flex items-center justify-center gap-2">
                            <span className="h-px w-8 bg-linear-to-r from-transparent to-gold-400/50" />
                            <p className="font-display text-xl text-gold-soft">{creation.sender.signature}</p>
                            <span className="h-px w-8 bg-linear-to-l from-transparent to-gold-400/50" />
                        </div>
                        {creation.sender.name && (
                            <p className="text-[0.7rem] uppercase tracking-[0.3em] text-slate-400">De la part de {creation.sender.name}</p>
                        )}
                    </div>
                </div>

                {animate && <AnimationLayer key={replayKey} animationId={creation.animation} className="pointer-events-none absolute inset-0 size-full" />}
            </div>
        </div>
    );
}
