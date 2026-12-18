"use client";
import { motion } from "motion/react";
import { Gift, Palette, Send } from "lucide-react";

const steps = [
    { icon: Palette, title: "Compose", desc: "Choisis un modèle ou ta propre photo, écris tes vœux, choisis l'animation." },
    { icon: Send, title: "Envoie", desc: "Un lien court à coller dans WhatsApp, ou une image à partager." },
    { icon: Gift, title: "Il ouvre le cadeau", desc: "Ton proche découvre sa surprise, animation après animation, jusqu'à la carte." },
];

export function HowItWorks() {
    return (
        <section className="mx-auto max-w-5xl px-4 pb-20">
            <h2 className="mb-8 text-center font-display text-3xl text-gold sm:text-4xl">Comment ça marche</h2>
            <ol className="grid gap-4 md:grid-cols-3">
                {steps.map((s, i) => (
                    <motion.li
                        key={s.title}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        className="glass relative rounded-2xl p-6"
                    >
                        <span className="absolute right-4 top-3 font-display text-5xl text-white/10">{i + 1}</span>
                        <span className="mb-4 inline-grid size-14 place-items-center rounded-xl bg-gold-500/15 text-gold-300"><s.icon className="size-7" /></span>
                        <h3 className="font-display text-xl text-white">{s.title}</h3>
                        <p className="mt-2 text-base text-slate-300">{s.desc}</p>
                    </motion.li>
                ))}
            </ol>
        </section>
    );
}
