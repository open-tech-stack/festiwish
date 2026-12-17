"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Gift, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:py-32">
            {/* Badge d'accroche */}
            <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-gold-300"
            >
                <Sparkles className="size-3.5" />
                Nouvelle saison de magie
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="font-display text-4xl leading-tight sm:text-6xl"
            >
                Les plus beaux souvenirs commencent par{" "}
                <span className="text-gold-soft">une attention.</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="mx-auto mt-6 max-w-2xl text-lg text-slate-300"
            >
                Crée une surprise, personnalise tes vœux et répands la magie de Noël et du Nouvel An.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="mt-10 flex flex-wrap items-center justify-center gap-3"
            >
                <Button size="lg" className="bg-linear-to-br from-gold-300 to-gold-500 text-night-950 hover:opacity-95">
                    <Gift className="mr-2 size-4" />
                    <Link href="/noel">Commencer une surprise</Link>
                </Button>
                <Button size="lg" variant="outline" className="border-gold-400/30 hover:border-gold-400/60">
                    <Heart className="mr-2 size-4" />
                    <Link href="/univers">Mon univers</Link>
                </Button>
            </motion.div>

            {/* Preuve sociale / trust */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-400"
            >
                <span className="flex items-center gap-2">
                    <Sparkles className="size-4 text-gold-400" />
                    +40 modèles prêts à personnaliser
                </span>
                <span className="flex items-center gap-2">
                    <Gift className="size-4 text-gold-400" />
                    Création en 2 minutes
                </span>
                <span className="flex items-center gap-2">
                    <Heart className="size-4 text-gold-400" />
                    100% gratuit
                </span>
            </motion.div>
        </section>
    );
}