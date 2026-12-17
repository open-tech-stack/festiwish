"use client";
import { motion } from "motion/react";
import { Sparkles, Wand2, Heart, ShieldCheck } from "lucide-react";

const items = [
    {
        icon: Wand2,
        title: "Personnalisation instantanée",
        desc: "Adapte le message, le style et l'animation en quelques clics.",
    },
    {
        icon: Heart,
        title: "Favoris synchronisés",
        desc: "Retrouve tes coups de cœur à chaque visite.",
    },
    {
        icon: ShieldCheck,
        title: "Aucun compte requis",
        desc: "Ton univers est conservé localement, en toute confidentialité.",
    },
    {
        icon: Sparkles,
        title: "Animations magiques",
        desc: "Des effets soignés pour un rendu vraiment spécial.",
    },
];

export function Features() {
    return (
        <section className="mx-auto max-w-5xl px-4 pb-24">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((it, i) => (
                    <motion.div
                        key={it.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 0.5 }}
                        className="glass rounded-2xl p-6 transition hover:border-gold-400/30"
                    >
                        <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg bg-gold-500/15 text-gold-300">
                            <it.icon className="size-5" />
                        </div>
                        <h3 className="font-display text-lg text-white">{it.title}</h3>
                        <p className="mt-1.5 text-sm text-slate-400">{it.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}