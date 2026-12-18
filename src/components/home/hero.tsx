"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Heart, Wand2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";

export function Hero() {
    return (
        <section className="mx-auto max-w-4xl px-4 text-center">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="font-display text-3xl leading-[1.15] sm:text-5xl"
            >
                Les plus beaux souvenirs commencent par <span className="text-shimmer">une attention.</span>
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="mx-auto mt-3 max-w-xl text-base text-slate-200 sm:text-lg"
            >
                Crée une carte animée pour Noël ou le Nouvel An et envoie-la en un lien.
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-5 flex flex-wrap items-center justify-center gap-3"
            >
                <Link href="/explorer" className={cn(buttonVariants({ size: "lg" }), GOLD_BTN, "h-auto max-w-full whitespace-normal py-3 text-center")}>
                    <Wand2 />
                    À ton tour de répandre la magie
                    <ArrowRight />
                </Link>
                <Link href="/univers" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-gold-400/40 hover:border-gold-400/70")}>
                    <Heart />
                    Mon univers
                </Link>
            </motion.div>
        </section>
    );
}
