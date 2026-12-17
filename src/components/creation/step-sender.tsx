"use client";
import { SignaturePicker } from "@/components/creation/signature-picker";
import { useIdentity } from "@/stores/identity.store";

export function StepSender() {
    const { identity } = useIdentity();
    if (!identity) return null;
    return (
        <div className="space-y-6">
            <header>
                <h2 className="font-display text-2xl text-gold">Qui envoie cette carte ?</h2>
                <p className="text-sm text-slate-400">Tes informations sont préremplies. Modifie-les depuis « Mon univers → Mes informations ».</p>
            </header>
            <div className="glass rounded-2xl p-4 text-slate-200">
                <p className="font-medium text-white">{identity.firstName} {identity.lastName}</p>
                <p className="text-sm text-slate-400">Surnom : {identity.nickname}</p>
            </div>
            <div className="space-y-2">
                <p className="text-sm text-slate-300">Comment veux-tu signer ?</p>
                <SignaturePicker />
            </div>
        </div>
    );
}