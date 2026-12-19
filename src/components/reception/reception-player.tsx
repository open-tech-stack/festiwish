"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Check, Download, Heart, RotateCcw, Sparkles, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimationLayer } from "@/components/animations/animation-layer";
import { GiftBox } from "@/components/reception/gift-box";
import { CardView } from "@/components/shared/card-view";
import { ExportDialog } from "@/components/shared/export-dialog";
import { PassItOnDialog } from "@/components/reception/pass-it-on-dialog";
import { buildWishes } from "@/features/receptions/wishes";
import { recipientLabel } from "@/lib/utils/format";
import { GOLD_BTN } from "@/lib/constants/ui";
import type { Creation } from "@/types";

type Phase = "gift" | "opening" | "intro" | "name" | "from" | "wishes" | "reveal";

function Words({ text }: { text: string }) {
    return (
        <>
            {text.split(" ").map((w, i) => (
                <motion.span
                    key={i}
                    className="mr-[0.28em] inline-block"
                    initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.6, delay: i * 0.12 }}
                >
                    {w}
                </motion.span>
            ))}
        </>
    );
}

export function ReceptionPlayer({
    card, canKeep, kept, onKeep, record, inApp, claim,
}: { card: Creation; canKeep: boolean; kept: boolean; onKeep: () => void; record: boolean; inApp: boolean; claim?: () => Promise<boolean> }) {
    const router = useRouter();
    const [phase, setPhase] = useState<Phase>("gift");
    const [wish, setWish] = useState(0);
    const [run, setRun] = useState(0);
    const [pass, setPass] = useState(false);
    const [exp, setExp] = useState(false);
    const sender = card.sender.name?.trim();
    const wishes = useMemo(() => buildWishes(card), [card]);

    // Le déroulé est automatique, étape par étape : aucune option pour sauter.
    useEffect(() => {
        let ms = 0;
        let next: () => void = () => { };
        if (phase === "opening") { ms = 1500; next = () => setPhase("intro"); }
        if (phase === "intro") { ms = 2800; next = () => setPhase("name"); }
        if (phase === "name") { ms = 2600; next = () => setPhase(sender ? "from" : "wishes"); }
        if (phase === "from") { ms = 3200; next = () => { setWish(0); setPhase("wishes"); }; }
        if (phase === "wishes") {
            const words = (wishes[wish] ?? "").split(" ").length;
            ms = Math.max(2800, 1200 + words * 450);
            next = () => (wish + 1 < wishes.length ? setWish(wish + 1) : setPhase("reveal"));
        }
        if (!ms) return;
        const t = setTimeout(next, ms);
        return () => clearTimeout(t);
    }, [phase, wish, wishes, sender]);

    const replay = () => { setWish(0); setPhase("opening"); setRun((r) => r + 1); };
    const reread = () => { setWish(0); setPhase("wishes"); };
    const showAnim = phase !== "gift";
    const reveal = phase === "reveal";

    return (
        <div className="fixed inset-0 z-10 flex flex-col overflow-hidden">
            {showAnim && <AnimationLayer key={run} animationId={card.animation} className="pointer-events-none absolute inset-0 z-0 size-full" />}

            {inApp && (
                <button
                    type="button"
                    onClick={() => router.back()}
                    aria-label="Retour"
                    className="absolute left-3 top-[max(0.75rem,env(safe-area-inset-top))] z-20 grid size-11 place-items-center rounded-full bg-night-900/60 text-slate-200 backdrop-blur hover:text-white"
                >
                    <ArrowLeft className="size-5" />
                </button>
            )}

            <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-4 py-6 text-center">
                <div className="my-auto flex w-full max-w-2xl flex-col items-center">
                    <AnimatePresence mode="wait">
                        {(phase === "gift" || phase === "opening") && (
                            <motion.div key="gift" exit={{ opacity: 0, scale: 1.2 }} transition={{ duration: 0.5 }} className="space-y-8">
                                {sender && (
                                    <p className="text-base uppercase tracking-[0.3em] text-slate-300">
                                        Un cadeau de la part de <span className="block pt-1 font-display text-2xl normal-case tracking-normal text-gold-200">{sender}</span>
                                    </p>
                                )}
                                <GiftBox event={card.event} opening={phase === "opening"} onOpen={async () => { if (claim && !(await claim())) return; setPhase("opening"); }} />
                                <motion.p
                                    animate={{ opacity: phase === "gift" ? [0.6, 1, 0.6] : 0 }}
                                    transition={{ duration: 2.4, repeat: Infinity }}
                                    className="font-display text-2xl text-gold-200 sm:text-3xl"
                                >
                                    Touche le cadeau pour l&apos;ouvrir
                                </motion.p>
                            </motion.div>
                        )}
                        {phase === "intro" && (
                            <motion.p key="intro" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }} className="font-display text-4xl text-white sm:text-5xl">
                                Une petite surprise t&apos;attend…
                            </motion.p>
                        )}
                        {phase === "name" && (
                            <motion.div key="name" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
                                <p className="mb-3 text-base uppercase tracking-[0.35em] text-gold-300">Pour</p>
                                <h1 className="text-shimmer font-display text-5xl leading-tight sm:text-8xl">{recipientLabel(card.recipient)}</h1>
                            </motion.div>
                        )}
                        {phase === "from" && sender && (
                            <motion.div key="from" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.8 }} className="space-y-4">
                                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }} className="text-base uppercase tracking-[0.35em] text-gold-300">
                                    De la part de
                                </motion.p>
                                <motion.h2 initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ delay: 0.6, duration: 1 }} className="text-shimmer font-display text-4xl leading-tight sm:text-7xl">
                                    {sender}
                                </motion.h2>
                                <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.4, duration: 0.8 }} className="mx-auto block h-px w-40 origin-center bg-linear-to-r from-transparent via-gold-400 to-transparent" />
                                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.6 }} className="inline-flex items-center gap-2 text-lg text-slate-200">
                                    <Heart className="size-5 fill-noel-red text-noel-red" /> t&apos;a préparé une surprise
                                </motion.p>
                            </motion.div>
                        )}
                        {phase === "wishes" && (
                            <motion.p key={`w-${wish}`} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6 }} className="font-display text-3xl leading-relaxed text-white sm:text-5xl">
                                <Words text={wishes[wish] ?? ""} />
                            </motion.p>
                        )}
                        {reveal && (
                            <motion.div key="reveal" initial={{ opacity: 0, y: 30, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, type: "spring", bounce: 0.25 }} className="w-full max-w-3xl">
                                <CardView creation={card} animate={false} wide />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {reveal && (
                <motion.div
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="relative z-20 shrink-0 border-t border-white/10 bg-night-950/85 px-3 pt-3 backdrop-blur-xl pb-[max(0.75rem,env(safe-area-inset-bottom))]"
                >
                    <div className="mx-auto flex max-w-2xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-center">
                        <Button className={`${GOLD_BTN} w-full sm:order-2 sm:w-auto`} onClick={() => setPass(true)}>
                            <Sparkles className="size-5" /> À ton tour de répandre la magie !
                        </Button>
                        <div className="flex items-center justify-center gap-2 sm:order-1">
                            <Button variant="outline" onClick={replay} className="flex-1 sm:flex-none"><RotateCcw className="size-5" /> Revoir</Button>
                            <Button variant="outline" size="icon" onClick={reread} aria-label="Relire les vœux" title="Relire les vœux"><BookOpen className="size-5" /></Button>
                            {canKeep && (
                                <Button variant="outline" size="icon" disabled={kept} onClick={onKeep} aria-label={kept ? "Carte gardée" : "Garder la carte"} title={kept ? "Carte gardée" : "Garder la carte"}>
                                    {kept ? <Check className="size-5 text-gold-300" /> : <Heart className="size-5" />}
                                </Button>
                            )}
                            <Button variant="outline" size="icon" onClick={() => setExp(true)} aria-label="Télécharger ou partager" title="Télécharger ou partager"><Download className="size-5" /></Button>
                        </div>
                    </div>
                </motion.div>
            )}

            <PassItOnDialog card={card} open={pass} onOpenChange={setPass} />
            <ExportDialog creation={card} open={exp} onOpenChange={setExp} record={record} />
        </div>
    );
}
