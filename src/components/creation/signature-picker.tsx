"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { textLimits } from "@/lib/validations/schemas";
import { useDraft } from "@/stores/creation-draft.store";
import { useIdentity } from "@/stores/identity.store";
import { cn } from "@/lib/utils";

export function SignaturePicker() {
    const { identity } = useIdentity();
    const { signature, patch } = useDraft();
    const presets = identity
        ? [
            { id: "nickname", label: "Surnom", value: identity.nickname },
            { id: "firstName", label: "Prénom", value: identity.firstName },
            { id: "lastName", label: "Nom", value: identity.lastName },
        ]
        : [];
    const [custom, setCustom] = useState(() => !presets.some((p) => p.value === signature));
    if (!identity) return null;

    const chip = (active: boolean) =>
        cn("rounded-full border px-4 py-1.5 text-sm transition", active ? "border-gold-400 bg-gold-500/20 text-gold-300" : "border-white/10 text-slate-300 hover:border-gold-400/40");

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
                {presets.map((p) => (
                    <button key={p.id} type="button" className={chip(!custom && signature === p.value)} onClick={() => { setCustom(false); patch({ signature: p.value }); }}>
                        {p.label} · {p.value}
                    </button>
                ))}
                <button type="button" className={chip(custom)} onClick={() => { setCustom(true); patch({ signature: "" }); }}>
                    Texte personnalisé
                </button>
            </div>
            {custom && (
                <div className="space-y-1">
                    <Input value={signature} maxLength={textLimits.signature} onChange={(e) => patch({ signature: e.target.value })} placeholder="Ex. : Ta cousine préférée" className="bg-night-900/60" />
                    <p className="text-right text-xs text-slate-400">{signature.length}/{textLimits.signature}</p>
                </div>
            )}
        </div>
    );
}