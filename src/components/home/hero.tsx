"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Sparkles, Gift, Heart, Wand2, ArrowRight, Snowflake, PartyPopper } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const floaters = [
    { Icon: Snowflake, className: "-left-8 top-[12%] size-14", delay: 0 },
    { Icon: Gift, className: "-right-8 top-[18%] size-16", delay: 1.2 },
    { Icon: Sparkles, className: "-left-6 bottom-[26%] size-14", delay: 2.4 },
    { Icon: PartyPopper, className: "-right-6 bottom-[22%] size-16", delay: 0.6 },
];

export function Hero() {
    return (
        <section className="relative mx-auto max-w-5xl px-4 py-24 text-center sm:py-32">
            {/* Icônes flottantes (décoratives) */}
            {floaters.map(({ Icon, className, delay }, i) => (
                <Icon
                    key={i}
                    aria-hidden
                    className={cn("animate-float pointer-events-none absolute hidden text-gold-300/80 drop-shadow-[0_0_18px_rgba(242,207,102,0.45)] xl:block", className)}
                    style={{ animationDelay: `${delay}s` }}
                />
            ))}

            <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-gold-400/30 bg-gold-500/10 px-5 py-2 text-sm font-medium uppercase tracking-wider text-gold-300"
            >
                <Sparkles className="size-5" />
                Noël &amp; Nouvel An
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="font-display text-5xl leading-[1.1] sm:text-7xl"
            >
                Les plus beaux souvenirs commencent par <span className="text-shimmer">une attention.</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="mx-auto mt-7 max-w-2xl text-xl text-slate-200 sm:text-2xl"
            >
                Crée une surprise, personnalise tes vœux et répands la magie de Noël et du Nouvel An.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="mt-11 flex flex-wrap items-center justify-center gap-4"
            >
                <Link
                    href="/explorer"
                    className={cn(
                        buttonVariants({ size: "lg" }),
                        "h-auto max-w-full whitespace-normal py-3 text-center animate-glow bg-linear-to-br from-gold-300 to-gold-500 text-night-950 hover:scale-105 hover:opacity-95",
                    )}
                >
                    <Wand2 />
                    À ton tour de répandre la magie
                    <ArrowRight />
                </Link>
                <Link
                    href="/univers"
                    className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-gold-400/40 hover:border-gold-400/70")}
                >
                    <Heart />
                    Mon univers
                </Link>
            </motion.div>

            <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="mt-14 flex flex-wrap items-center justify-center gap-x-9 gap-y-4 text-base text-slate-300"
            >
                <li className="flex items-center gap-2.5">
                    <Sparkles className="size-6 text-gold-400" />
                    Modèles prêts à personnaliser
                </li>
                <li className="flex items-center gap-2.5">
                    <Gift className="size-6 text-gold-400" />
                    Création en quelques minutes
                </li>
                <li className="flex items-center gap-2.5">
                    <Heart className="size-6 text-gold-400" />
                    100 % gratuit
                </li>
            </motion.ul>
        </section>
    );
}
