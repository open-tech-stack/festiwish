import Link from "next/link";
import { CategoryLabel } from "@/components/shared/category-icon";
import { Badge } from "@/components/ui/badge";
import { CardImage } from "@/components/shared/card-image";
import { FavoriteButton } from "@/components/gallery/favorite-button";
import { categories, getEvent } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import type { Template } from "@/types";

export function TemplateCard({ template: t }: { template: Template }) {
    const cat = categories.find((c) => c.id === t.category);

    return (
        <article className="glass group relative overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/40 hover:shadow-[0_20px_60px_-20px_rgba(230,180,34,0.35)]">
            <Link href={`/explorer/${t.id}`} className="block">
                <div className="relative overflow-hidden">
                    <CardImage
                        image={{ kind: "library", ref: t.image }}
                        event={t.event}
                        alt={t.title}
                        contain
                        className="aspect-4/3 w-full transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Overlay dégradé subtil au hover */}
                    <div className="absolute inset-0 bg-linear-to-t from-night-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    {/* Icône "voir" */}
                    <div className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-gold-500/90 text-night-950 opacity-0 transition-all duration-300 group-hover:opacity-100">
                        <ArrowUpRight className="size-5" />
                    </div>
                </div>

                <div className="space-y-2.5 p-4">
                    <div className="flex flex-wrap gap-1.5">
                        <Badge variant="outline" className="border-gold-400/30 text-gold-300">
                            {getEvent(t.event).label}
                        </Badge>
                        {cat && (
                            <Badge variant="outline" className="border-white/10 text-slate-300">
                                <CategoryLabel id={cat.id} />
                            </Badge>
                        )}
                    </div>
                    <h3 className="font-display text-xl leading-snug text-white transition-colors group-hover:text-gold-200">
                        {t.title}
                    </h3>
                    <p className="line-clamp-2 text-base text-slate-300">{t.description}</p>
                </div>
            </Link>
            <FavoriteButton id={t.id} />
        </article>
    );
}