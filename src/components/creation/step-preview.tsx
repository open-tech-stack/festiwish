"use client";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardView } from "@/components/shared/card-view";
import { draftToCreation } from "@/features/creations/draft";
import { useDraft } from "@/stores/creation-draft.store";
import { useIdentity } from "@/stores/identity.store";

export function StepPreview() {
    const d = useDraft();
    const { identity } = useIdentity();
    const [key, setKey] = useState(0);
    if (!identity || !d.event || !d.image) return null;
    const card = draftToCreation(d, identity, "draft");

    const edit = [
        { label: "Destinataire", step: 1 },
        { label: "Image", step: 3 },
        { label: "Textes", step: 4 },
        { label: "Signature", step: 5 },
        { label: "Animation", step: 6 },
    ];

    return (
        <div className="space-y-6">
            <header>
                <h2 className="font-display text-2xl text-gold">Prévisualisation</h2>
                <p className="text-sm text-slate-400">Vérifie tout avant de finaliser. Pour : <strong className="text-white">{card.recipient.nickname || card.recipient.firstName}</strong></p>
            </header>
            <CardView creation={card} replayKey={key} />
            <div className="flex flex-wrap justify-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}><RotateCcw className="mr-1 size-3.5" /> Rejouer l'animation</Button>
                {edit.map((e) => (
                    <Button key={e.step} variant="ghost" size="sm" onClick={() => d.setStep(e.step)}>Modifier : {e.label}</Button>
                ))}
            </div>
        </div>
    );
}