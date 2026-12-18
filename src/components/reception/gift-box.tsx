"use client";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import type { EventId } from "@/types";

const THEMES: Record<string, { body: string; lid: string; ribbon: string; glow: string }> = {
    noel: {
        body: "linear-gradient(160deg,#c8343a,#8f1d25)",
        lid: "linear-gradient(160deg,#dc4a50,#a3242c)",
        ribbon: "linear-gradient(90deg,#e6b422,#f7e3a1,#e6b422)",
        glow: "rgba(242,207,102,0.55)",
    },
    "nouvel-an": {
        body: "linear-gradient(160deg,#2a4fb0,#162a6b)",
        lid: "linear-gradient(160deg,#3a63cc,#1d3788)",
        ribbon: "linear-gradient(90deg,#e6b422,#f7e3a1,#e6b422)",
        glow: "rgba(110,168,255,0.5)",
    },
};

/** Cadeau 100 % CSS/motion : tremble, s'ouvre (le couvercle s'envole) et libère un halo de lumière. */
export function GiftBox({ event, opening, onOpen }: { event: EventId; opening: boolean; onOpen: () => void }) {
    const t = THEMES[event] ?? THEMES.noel;
    return (
        <button
            type="button"
            onClick={onOpen}
            disabled={opening}
            aria-label="Ouvrir le cadeau"
            className="group relative mx-auto block size-[min(68vw,18rem)] cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-gold-400/60 rounded-3xl"
        >
            <motion.span
                aria-hidden
                className="absolute inset-[-25%] rounded-full blur-3xl"
                style={{ background: `radial-gradient(circle, ${t.glow}, transparent 65%)` }}
                animate={opening ? { scale: [1, 2.4], opacity: [1, 0] } : { scale: [0.9, 1.1, 0.9], opacity: [0.7, 1, 0.7] }}
                transition={opening ? { duration: 1.2 } : { duration: 3.2, repeat: Infinity }}
            />
            <motion.span
                className="absolute inset-0 block"
                animate={opening ? { scale: [1, 1.06, 1] } : { y: [0, -10, 0], rotate: [0, -1.2, 1.2, 0] }}
                transition={opening ? { duration: 0.6 } : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            >
                {/* corps */}
                <span className="absolute bottom-0 left-[8%] right-[8%] h-[58%] rounded-b-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]" style={{ background: t.body }}>
                    <span className="absolute inset-y-0 left-1/2 w-[16%] -translate-x-1/2" style={{ background: t.ribbon }} />
                </span>
                {/* couvercle + noeud */}
                <motion.span
                    className="absolute left-[3%] right-[3%] top-[26%] h-[20%] rounded-xl shadow-lg"
                    style={{ background: t.lid }}
                    animate={opening ? { y: -220, rotate: -18, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }}
                    transition={opening ? { duration: 0.9, ease: "easeIn" } : {}}
                >
                    <span className="absolute inset-y-0 left-1/2 w-[16%] -translate-x-1/2" style={{ background: t.ribbon }} />
                    <span className="absolute -top-[52%] left-1/2 size-[34%] -translate-x-[115%] rounded-full rounded-br-none border-[5px] border-[#f2cf66] rotate-[-20deg]" />
                    <span className="absolute -top-[52%] left-1/2 size-[34%] translate-x-[15%] rounded-full rounded-bl-none border-[5px] border-[#f2cf66] rotate-[20deg]" />
                </motion.span>
                <motion.span
                    className="absolute left-1/2 top-[8%] -translate-x-1/2 text-gold-200"
                    animate={opening ? { y: -120, opacity: 0, scale: 2 } : { opacity: [0.4, 1, 0.4] }}
                    transition={opening ? { duration: 1 } : { duration: 2, repeat: Infinity }}
                >
                    <Sparkles className="size-10 drop-shadow-[0_0_14px_rgba(242,207,102,0.9)]" />
                </motion.span>
            </motion.span>
        </button>
    );
}
