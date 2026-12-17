"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDraft } from "@/stores/creation-draft.store";

export function StepRecipient() {
    const { recipient, patch } = useDraft();
    const set = (k: keyof typeof recipient, v: string) => patch({ recipient: { ...recipient, [k]: v } });
    return (
        <div className="space-y-6">
            <header>
                <h2 className="font-display text-2xl text-gold">Pour qui est cette carte ?</h2>
                <p className="text-sm text-slate-400">Le destinataire verra son prénom (ou son surnom) apparaître pendant la surprise.</p>
            </header>
            <div className="space-y-4">
                <div className="space-y-1.5">
                    <Label htmlFor="r-first">Prénom *</Label>
                    <Input id="r-first" maxLength={40} value={recipient.firstName} onChange={(e) => set("firstName", e.target.value)} className="bg-night-900/60" />
                </div>
                <div className="space-y-1.5">
                    <Label htmlFor="r-last">Nom (facultatif)</Label>
                    <Input id="r-last" maxLength={40} value={recipient.lastName} onChange={(e) => set("lastName", e.target.value)} className="bg-night-900/60" />
                </div>
                <div className="space-y-1.5">
                    <Label htmlFor="r-nick">Surnom ou appellation (facultatif)</Label>
                    <Input id="r-nick" maxLength={30} value={recipient.nickname} onChange={(e) => set("nickname", e.target.value)} placeholder="Ex. : Maman, Tonton Moussa…" className="bg-night-900/60" />
                </div>
            </div>
        </div>
    );
}