"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Snowflake, PartyPopper, ArrowRight, CalendarClock, TreePine } from "lucide-react";
import events from "@/data/events.json";
import { periodLabel } from "@/features/events/period";
import type { EventId } from "@/types";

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
        <section className="mx-auto max-w-5xl px-4 pb-24">
            <div className="mb-8 text-center">
                <h2 className="font-display text-4xl text-gold-soft sm:text-5xl">Choisis ton univers</h2>
                <p className="mt-3 text-lg text-slate-300">Deux ambiances, une même promesse : émerveiller.</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
                {events.map((e, i) => {
                    const s = style[e.id as keyof typeof style];
                    const Icon = s.icon;
                    return (
                        <motion.div
                            key={e.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                        >
                            <Link
                                href={`/${e.id}`}
                                className={`glass group relative block overflow-hidden rounded-2xl bg-linear-to-br ${s.gradient} p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${s.ring}`}
                            >
                                <Icon
                                    className={`absolute -right-6 -top-6 size-48 opacity-[0.07] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 ${s.iconColor}`}
                                    strokeWidth={1.5}
                                />

                                <div className="relative">
                                    <div className={`mb-5 inline-flex size-16 items-center justify-center rounded-2xl bg-night-950/50 ${s.iconColor}`}>
                                        <s.tile aria-hidden className="animate-float size-9" />
                                    </div>

                                    <h3 className="font-display text-4xl text-gold-soft">{e.label}</h3>
                                    <p className="mt-2 max-w-xs text-lg text-slate-200">{e.tagline}</p>

                                    <div className="mt-4 flex items-center gap-2 text-sm text-slate-300">
                                        <CalendarClock className="size-5" />
                                        Création {periodLabel(e.id as EventId)}
                                    </div>

                                    <div className="mt-8 flex items-center gap-2 text-lg font-medium text-gold-300 transition-transform duration-300 group-hover:translate-x-1">
                                        Découvrir
                                        <ArrowRight className="size-6 transition-transform group-hover:translate-x-1" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}