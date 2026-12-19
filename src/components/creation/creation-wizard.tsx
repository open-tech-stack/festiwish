"use client";
import { Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ClosedNotice } from "@/components/creation/closed-notice";
import { StepAnimation } from "@/components/creation/step-animation";
import { StepFinish } from "@/components/creation/step-finish";
import { StepImage } from "@/components/creation/step-image";
import { StepPreview } from "@/components/creation/step-preview";
import { StepRecipient } from "@/components/creation/step-recipient";
import { StepSender } from "@/components/creation/step-sender";
import { StepSignature } from "@/components/creation/step-signature";
import { StepTemplate } from "@/components/creation/step-template";
import { StepText } from "@/components/creation/step-text";
import { WizardSuccess } from "@/components/creation/wizard-success";
import { buildInitialDraft, type WizardInit } from "@/features/creations/bootstrap";
import { emptyDraft, firstInvalidStep, stepError } from "@/features/creations/draft";
import { finalizeCreation, saveDraft } from "@/features/creations/draft-service";
import { isCreationOpen } from "@/features/events/period";
import { useOpenEvents } from "@/hooks/use-event-open";
import { storageErrorMessage } from "@/lib/storage/errors";
import { GOLD_BTN } from "@/lib/constants/ui";
import { useDraft } from "@/stores/creation-draft.store";
import { useIdentity } from "@/stores/identity.store";
import { cn } from "@/lib/utils";
import type { Creation } from "@/types";

const STEPS = [
    { label: "Expéditeur", Comp: StepSender },
    { label: "Destinataire", Comp: StepRecipient },
    { label: "Modèle", Comp: StepTemplate },
    { label: "Image", Comp: StepImage },
    { label: "Texte", Comp: StepText },
    { label: "Signature", Comp: StepSignature },
    { label: "Animation", Comp: StepAnimation },
    { label: "Aperçu", Comp: StepPreview },
    { label: "Finalisation", Comp: StepFinish },
] as const;

export function CreationWizard({ init }: { init: WizardInit }) {
    const { identity, hydrated, hydrate, requestIdentity } = useIdentity();
    const [declined, setDeclined] = useState(false);
    const openEvents = useOpenEvents();
    const d = useDraft();
    const [booting, setBooting] = useState(true);
    const [done, setDone] = useState<Creation | null>(null);
    const [saving, setSaving] = useState(false);
    const finalized = useRef(false);
    const initKey = JSON.stringify(init);

    // 0) L'identité n'est demandée qu'ici, quand l'utilisateur veut vraiment créer une carte
    useEffect(() => {
        hydrate();
    }, [hydrate]);
    useEffect(() => {
        if (!hydrated || identity) return;
        void requestIdentity("Dis-nous qui tu es : ton nom servira de signature à ta carte.").then((i) => setDeclined(!i));
    }, [hydrated, identity, requestIdentity]);

    // 1) Initialisation (nouveau, modèle, brouillon, inspiration…)
    useEffect(() => {
        if (!identity) return;
        let alive = true;
        buildInitialDraft(JSON.parse(initKey) as WizardInit, identity)
            .then(({ data, step }) => {
                if (!alive) return;
                useDraft.getState().reset(data, step);
                finalized.current = false;
                setDone(null);
                setBooting(false);
            })
            .catch(() => {
                toast.error("Impossible de charger la création.");
                setBooting(false);
            });
        return () => {
            alive = false;
        };
    }, [identity, initKey]);

    // 2) Sauvegarde automatique en brouillon (dès qu'un modèle ET une image sont choisis)
    useEffect(() => {
        if (booting || done || !identity || !d.event || !d.source || !d.image) return;
        const t = setTimeout(() => {
            if (finalized.current) return;
            saveDraft(useDraft.getState(), identity).catch(() => { });
        }, 800);
        return () => clearTimeout(t);
    }, [booting, done, identity, d.event, d.source, d.templateId, d.image, d.signature, d.recipient, d.mainText, d.personalMessage, d.animation]);

    const restart = () => {
        useDraft.getState().reset(emptyDraft(identity), 0);
        finalized.current = false;
        setDone(null);
    };

    const finalize = async () => {
        if (!identity) return;
        const bad = firstInvalidStep(d);
        if (bad < 7) {
            d.setStep(bad);
            toast.error(stepError(bad, d) ?? "Il manque une information.");
            return;
        }
        if (!isCreationOpen(d.event!)) {
            toast.error("La création est fermée pour cet événement.");
            return;
        }
        setSaving(true);
        finalized.current = true;
        try {
            setDone(await finalizeCreation(d, identity));
        } catch (e) {
            finalized.current = false;
            toast.error(storageErrorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    if (hydrated && !identity && declined)
        return (
            <div className="mx-auto max-w-md space-y-4 py-20 text-center">
                <p className="text-lg text-slate-300">Pour créer ta carte, présente-toi d&apos;abord : ton nom sert de signature.</p>
                <Button className={GOLD_BTN} onClick={() => { setDeclined(false); void requestIdentity("Dis-nous qui tu es pour signer ta carte.").then((i) => setDeclined(!i)); }}>Me présenter</Button>
            </div>
        );
    if (!hydrated || !identity || booting || openEvents === null) return <p className="py-20 text-center text-lg text-slate-400">Chargement…</p>;
    if (openEvents.length === 0) return <ClosedNotice />;
    if (done) return <WizardSuccess creation={done} onRestart={restart} />;

    const Step = STEPS[d.step].Comp;
    const err = d.step < 8 ? stepError(d.step, d) : null;

    return (
        <div>
            <ol className="mb-3 flex gap-1.5">
                {STEPS.map((s, i) => (
                    <li key={s.label} className="flex-1">
                        <button
                            type="button"
                            disabled={i >= d.step}
                            onClick={() => d.setStep(i)}
                            aria-label={s.label}
                            aria-current={i === d.step ? "step" : undefined}
                            className={cn("h-2.5 w-full rounded-full transition", i < d.step ? "bg-gold-400" : i === d.step ? "bg-gold-300" : "bg-white/15")}
                        />
                    </li>
                ))}
            </ol>
            <p className="mb-5 text-base text-slate-300">Étape {d.step + 1}/9 · <span className="text-gold-300">{STEPS[d.step].label}</span></p>

            <div className="glass rounded-3xl p-5 sm:p-8">
                <AnimatePresence mode="wait">
                    <motion.div key={d.step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
                        <Step />
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="sticky bottom-0 z-20 -mx-4 mt-6 flex items-center justify-between gap-3 border-t border-white/10 bg-night-950/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl">
                <Button variant="ghost" disabled={d.step === 0} onClick={() => d.setStep(d.step - 1)}>Retour</Button>
                <div className="flex flex-col items-end gap-1">
                    {d.step < 8 ? (
                        <Button disabled={!!err} onClick={() => d.setStep(d.step + 1)} className={GOLD_BTN}>Continuer</Button>
                    ) : (
                        <Button disabled={saving} onClick={finalize} className={GOLD_BTN}>{saving ? "Enregistrement…" : (<><Sparkles />Créer ma carte</>)}</Button>
                    )}
                    {err && <p className="text-sm text-noel-red" role="alert">{err}</p>}
                </div>
            </div>
        </div>
    );
}