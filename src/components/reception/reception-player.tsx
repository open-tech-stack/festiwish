"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Download, Heart, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimationLayer } from "@/components/animations/animation-layer";
import { CardView } from "@/components/shared/card-view";
import { ExportDialog } from "@/components/shared/export-dialog";
import { PassItOnDialog } from "@/components/reception/pass-it-on-dialog";
import { buildWishes } from "@/features/receptions/wishes";
import { recipientLabel } from "@/lib/utils/format";
import { GOLD_BTN } from "@/lib/constants/ui";
import type { Creation } from "@/types";

type Phase = "intro" | "name" | "animation" | "wishes" | "reveal";

export function ReceptionPlayer({
    card, canKeep, kept, onKeep, record,
}: { card: Creation; canKeep: boolean; kept: boolean; onKeep: () => void; record: boolean }) {
    const [phase, setPhase] = useState<Phase>("intro");
    const [wish, setWish] = useState(0);
    const [run, setRun] = useState(0);
    const [pass, setPass] = useState(false);
    const [exp, setExp] = useState(false);
    const wishes = useMemo(() => buildWishes(card), [card]);

    useEffect(() => {
        if (phase === "reveal") return;
        let ms = 0;
        let next: () => void = () => { };
        if (phase === "intro") { ms = 2800; next = () => setPhase("name"); }
        if (phase === "name") { ms = 2600; next = () => setPhase("animation"); }
        if (phase === "animation") { ms = 3400; next = () => { setWish(0); setPhase("wishes"); }; }
        if (phase === "wishes") {
            ms = Math.max(2400, 1000 + (wishes[wish]?.length ?? 0) * 55);
            next = () => (wish + 1 < wishes.length ? setWish(wish + 1) : setPhase("reveal"));
        }
        const t = setTimeout(next, ms);
        return () => clearTimeout(t);
    }, [phase, wish, wishes]);

    const restart = () => { setWish(0); setPhase("intro"); setRun((r) => r + 1); };
    const reread = () => { setWish(0); setPhase("wishes"); };
    const showAnim = phase === "animation" || phase === "wishes" || phase === "reveal";

    return (
        <div className="relative">
            {showAnim && <AnimationLayer key={run} animationId={card.animation} className="fixed inset-0 z-0 size-full" />}

            <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-9rem)] max-w-2xl flex-col items-center justify-center px-4 py-10 text-center">
                <AnimatePresence mode="wait">
                    {phase === "intro" && (
                        <motion.p key="intro" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }} className="font-display text-4xl text-white sm:text-5xl">
                            Une petite surprise t&apos;attend…
                        </motion.p>
                    )}
                    {phase === "name" && (
                        <motion.div key="name" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
                            <p className="mb-3 text-base uppercase tracking-[0.35em] text-gold-300">Pour</p>
                            <h1 className="text-shimmer font-display text-6xl sm:text-8xl">{recipientLabel(card.recipient)}</h1>
                        </motion.div>
                    )}
                    {phase === "animation" && (
                        <motion.p key="anim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="animate-float text-8xl drop-shadow-[0_0_30px_rgba(242,207,102,0.8)]" aria-hidden>✨</motion.p>
                    )}
                    {phase === "wishes" && (
                        <motion.p key={`w-${wish}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.8 }} className="font-display text-3xl leading-relaxed text-white sm:text-5xl">
                            {wishes[wish]}
                        </motion.p>
                    )}
                    {phase === "reveal" && (
                        <motion.div key="reveal" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="w-full">
                            <CardView creation={card} animate={false} />
                            <div className="mt-8 flex flex-wrap justify-center gap-3">
                                <Button variant="outline" onClick={restart}><RotateCcw className="size-5" /> Revoir la surprise</Button>
                                {canKeep && (
                                    <Button variant="outline" disabled={kept} onClick={onKeep}>
                                        {kept ? <Check className="size-5" /> : <Heart className="size-5" />}
                                        {kept ? "Carte gardée" : "Garder la carte"}
                                    </Button>
                                )}
                                <Button className={GOLD_BTN} onClick={() => setPass(true)}><Sparkles className="size-5" /> À ton tour de répandre la magie !</Button>
                            </div>
                            <div className="mt-4 flex justify-center gap-6 text-base text-slate-200">
                                <button type="button" onClick={reread} className="underline-offset-4 hover:text-gold-300 hover:underline">Relire les vœux</button>
                                <button type="button" onClick={() => setExp(true)} className="inline-flex items-center gap-1 underline-offset-4 hover:text-gold-300 hover:underline"><Download className="size-4" /> Télécharger la carte</button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {phase !== "reveal" && (
                    <button type="button" onClick={() => setPhase("reveal")} className="mt-10 text-base text-slate-300 underline-offset-4 hover:text-white hover:underline">Passer</button>
                )}
            </div>

            <PassItOnDialog card={card} open={pass} onOpenChange={setPass} />
            <ExportDialog creation={card} open={exp} onOpenChange={setExp} record={record} />
        </div>
    );
}