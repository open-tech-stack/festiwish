"use client";
import { Sparkles } from "lucide-react";
import { getAnimation, getEvent } from "@/lib/data";
import { useDraft } from "@/stores/creation-draft.store";

export function StepFinish() {
    const d = useDraft();
    const rows = [
        ["Événement", d.event ? getEvent(d.event).label : "—"],
        ["Destinataire", d.recipient.nickname || d.recipient.firstName],
        ["Signature", d.signature],
        ["Animation", getAnimation(d.animation)?.label ?? "—"],
        ["Texte", `${d.mainText.length} caractères`],
    ];
    return (
        <div className="space-y-6">
            <header>
                <h2 className="inline-flex items-center gap-2 font-display text-2xl text-gold"><Sparkles className="size-7 text-gold-400" />Tout est prêt</h2>
                <p className="text-sm text-slate-400">
                    Ta carte sera enregistrée dans « Mes créations ». Une fois finalisée, elle ne se modifie plus : une nouvelle personnalisation crée une nouvelle carte indépendante.
                </p>
            </header>
            <dl className="glass divide-y divide-white/5 rounded-2xl">
                {rows.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 px-4 py-3 text-sm">
                        <dt className="text-slate-400">{k}</dt>
                        <dd className="text-right text-white">{v}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}