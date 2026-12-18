"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Snowflake, PartyPopper, ArrowRight, TreePine } from "lucide-react";
import events from "@/data/events.json";

const style = {
    noel: {
        gradient: "from-noel-red/20 to-noel-green/20",
        ring: "group-hover:border-noel-red/50",
        icon: Snowflake,
        iconColor: "text-noel-red",
        tile: TreePine,
    },
    "nouvel-an": {
        gradient: "from-gold-500/20 to-night-700/40",
        ring: "group-hover:border-gold-400/50",
        icon: PartyPopper,
        iconColor: "text-gold-300",
        tile: PartyPopper,
    },
} as const;

export function Universes() {
    return (
        <section className="mx-auto mt-6 w-full max-w-2xl px-4">
            <div className="grid grid-cols-2 gap-3 sm:gap-5">
                {events.map((e, i) => {
                    const s = style[e.id as keyof typeof style];
                    return (
                        <motion.div key={e.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}>
                            <Link
                                href={`/${e.id}`}
                                className={`glass group relative flex h-full flex-col items-center gap-2 overflow-hidden rounded-2xl bg-linear-to-br ${s.gradient} p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-4 ${s.ring}`}
                            >
                                <s.tile aria-hidden className={`animate-float size-8 sm:size-9 ${s.iconColor}`} />
                                <h2 className="font-display text-2xl text-gold-soft sm:text-3xl">{e.label}</h2>
                                <p className="hidden text-base text-slate-200 lg:block">{e.tagline}</p>
                                <span className="mt-1 inline-flex items-center gap-1.5 text-base font-medium text-gold-300 transition-transform group-hover:translate-x-1">
                                    Découvrir <ArrowRight className="size-5" />
                                </span>
                            </Link>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
