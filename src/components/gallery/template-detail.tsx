"use client";
import { CategoryLabel } from "@/components/shared/category-icon";
import { useState } from "react";
import Link from "next/link";
import {
    BadgeCheck,
    CalendarClock,
    Eye,
    Image as ImageIcon,
    Lock,
    Sparkles,
    Wand2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { CardImage } from "@/components/shared/card-image";
import { CardView } from "@/components/shared/card-view";
import { FavoriteButton } from "@/components/gallery/favorite-button";
import { categories, getAnimation, getEvent } from "@/lib/data";
import { periodLabel } from "@/features/events/period";
import { templateToCardData } from "@/features/templates/card-data";
import { useCreationOpen } from "@/hooks/use-event-open";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";
import type { Template } from "@/types";

export function TemplateDetail({ template: t }: { template: Template }) {
    const open = useCreationOpen(t.event);
    const [preview, setPreview] = useState(false);
    const cat = categories.find((c) => c.id === t.category);
    const anim = getAnimation(t.animation);

    return (
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 md:grid-cols-2">
            {/* Colonne visuelle */}
            <div className="space-y-4">
                <div className="halo-gold overflow-hidden rounded-3xl border border-gold-400/30">
                    {preview ? (
                        <CardView creation={templateToCardData(t)} />
                    ) : (
                        <CardImage
                            image={{ kind: "library", ref: t.image }}
                            event={t.event}
                            alt={t.title}
                            contain
                            className="aspect-4/3 w-full"
                        />
                    )}
                </div>

                {anim && anim.id !== "none" && (
                    <Button
                        variant="outline"
                        className="w-full border-gold-400/30 hover:border-gold-400/60"
                        onClick={() => setPreview((p) => !p)}
                    >
                        {preview ? (
                            <>
                                <ImageIcon className="size-5" />
                                Voir l&apos;image seule
                            </>
                        ) : (
                            <>
                                <Eye className="size-5" />
                                Voir l&apos;animation « {anim.label} »
                            </>
                        )}
                    </Button>
                )}
            </div>

            {/* Colonne contenu */}
            <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-gold-400/30 text-gold-300">
                        <CalendarClock className="mr-1.5 size-4" />
                        {getEvent(t.event).label}
                    </Badge>
                    {cat && (
                        <Badge variant="outline" className="border-white/10 text-slate-300">
                            <CategoryLabel id={cat.id} />
                        </Badge>
                    )}
                </div>

                <h1 className="font-display text-4xl text-gold-soft">{t.title}</h1>
                <p className="text-slate-300">{t.description}</p>

                <blockquote className="glass whitespace-pre-line rounded-2xl border-l-2 border-gold-400/60 p-5 font-display text-lg leading-relaxed text-white">
                    {t.message}
                </blockquote>

                {anim && (
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Sparkles className="size-5 text-gold-400" />
                        Animation associée : <span className="text-gold-300">{anim.label}</span>
                    </div>
                )}

                <div className="flex flex-wrap gap-3 pt-2">
                    {open ? (
                        <Link
                            href={`/creation?template=${t.id}`}
                            className={cn(buttonVariants({ size: "lg" }), GOLD_BTN)}
                        >
                            <Wand2 className="size-5" />
                            Personnaliser cette carte
                        </Link>
                    ) : (
                        <Button size="lg" disabled>
                            <Lock className="size-5" />
                            Personnaliser cette carte
                        </Button>
                    )}
                    <FavoriteButton id={t.id} variant="full" />
                </div>

                {open === false && (
                    <p className="flex items-start gap-2 text-sm text-slate-400">
                        <BadgeCheck className="mt-0.5 size-5 shrink-0 text-gold-400" />
                        <span>
                            La création est fermée pour le moment. Elle ouvre {periodLabel(t.event)}.
                            Tu peux déjà explorer et mettre cette carte en favori.
                        </span>
                    </p>
                )}
            </div>
        </div>
    );
}