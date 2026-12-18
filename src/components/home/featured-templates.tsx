import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TemplateCard } from "@/components/gallery/template-card";
import { buttonVariants } from "@/components/ui/button";
import { templates } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Sélection de modèles, défilement horizontal (snap) sur mobile, grille sur grand écran. */
export function FeaturedTemplates() {
    const picks = [templates[0], templates[2], templates.find((t) => t.event === "nouvel-an"), templates[4], templates[8], templates[10]].filter(
        (t, i, a): t is NonNullable<typeof t> => Boolean(t) && a.indexOf(t) === i,
    );
    return (
        <section className="mx-auto max-w-6xl px-4 pb-20">
            <div className="mb-6 flex items-end justify-between gap-4">
                <h2 className="min-w-0 font-display text-2xl text-gold sm:text-4xl">Modèles à la une</h2>
                <Link href="/explorer" className={cn(buttonVariants({ variant: "ghost" }), "shrink-0 px-2 text-gold-300")}>
                    Tout voir <ArrowRight className="size-5" />
                </Link>
            </div>
            <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
                {picks.map((t) => (
                    <div key={t.id} className="w-[78%] shrink-0 snap-center sm:w-auto">
                        <TemplateCard template={t} />
                    </div>
                ))}
            </div>
        </section>
    );
}
