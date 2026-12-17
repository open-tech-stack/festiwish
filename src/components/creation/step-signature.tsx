"use client";
import { SignaturePicker } from "@/components/creation/signature-picker";
import { useDraft } from "@/stores/creation-draft.store";

export function StepSignature() {
    const { signature } = useDraft();
    return (
        <div className="space-y-6">
            <header>
                <h2 className="font-display text-2xl text-gold">Ta signature</h2>
                <p className="text-sm text-slate-400">Prénom, nom, surnom ou texte libre.</p>
            </header>
            <SignaturePicker />
            <p className="glass rounded-2xl p-5 text-center font-display text-xl text-gold">— {signature || "…"}</p>
        </div>
    );
}