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
        title: "Favoris et brouillons",
        desc: "Tes coups de cœur et tes cartes en cours restent sur cet appareil.",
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
                        className="glass rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-gold-400/40"
                    >
                        <div className="animate-float-slow mb-5 inline-flex size-14 items-center justify-center rounded-xl bg-gold-500/15 text-gold-300">
                            <it.icon className="size-7" />
                        </div>
                        <h3 className="font-display text-xl text-white">{it.title}</h3>
                        <p className="mt-2 text-base text-slate-300">{it.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}