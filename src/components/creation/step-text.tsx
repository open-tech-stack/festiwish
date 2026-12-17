"use client";
import { useState } from "react";
import { BookOpen, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getTemplate, textsFor } from "@/lib/data";
import { textLimits } from "@/lib/validations/schemas";
import { useDraft } from "@/stores/creation-draft.store";
import { cn } from "@/lib/utils";

function Counter({ value, max }: { value: string; max: number }) {
    return <p className={cn("text-right text-xs", value.length > max * 0.9 ? "text-gold-300" : "text-slate-400")}>{value.length}/{max}</p>;
}

export function StepText() {
    const d = useDraft();
    const [open, setOpen] = useState(false);
    const original = d.templateId ? getTemplate(d.templateId)?.message : undefined;
    const category = d.templateId ? getTemplate(d.templateId)?.category : undefined;
    if (!d.event) return null;
    const texts = textsFor(d.event, category);

    return (
        <div className="space-y-6">
            <header>
                <h2 className="font-display text-2xl text-gold">Tes mots</h2>
                <p className="text-sm text-slate-400">Garde le texte original, modifie-le ou pioche dans la bibliothèque. Ajoute ensuite un message personnel.</p>
            </header>

            <div className="space-y-2">
                <Label htmlFor="main">Texte principal *</Label>
                <Textarea id="main" rows={5} maxLength={textLimits.main} value={d.mainText} onChange={(e) => d.patch({ mainText: e.target.value })} className="bg-night-900/60" />
                <Counter value={d.mainText} max={textLimits.main} />
                <div className="flex flex-wrap gap-2">
                    <Button type="button" variant="outline" size="sm" onClick={() => setOpen(true)}><BookOpen className="mr-1 size-3.5" /> Bibliothèque de textes</Button>
                    {original && d.mainText !== original && (
                        <Button type="button" variant="ghost" size="sm" onClick={() => d.patch({ mainText: original })}><Undo2 className="mr-1 size-3.5" /> Texte original</Button>
                    )}
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="perso">Message personnel (facultatif)</Label>
                <Textarea id="perso" rows={3} maxLength={textLimits.personal} value={d.personalMessage} onChange={(e) => d.patch({ personalMessage: e.target.value })} placeholder="Un souvenir, un merci, une blague entre vous…" className="bg-night-900/60" />
                <Counter value={d.personalMessage} max={textLimits.personal} />
            </div>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="glass max-h-[85dvh] overflow-y-auto border-gold-400/20 text-white">
                    <DialogHeader>
                        <DialogTitle className="font-display text-2xl text-gold">Bibliothèque de textes</DialogTitle>
                        <DialogDescription>Clique sur un texte pour l'utiliser comme texte principal.</DialogDescription>
                    </DialogHeader>
                    <ul className="space-y-3">
                        {texts.map((t) => (
                            <li key={t.id}>
                                <button type="button" onClick={() => { d.patch({ mainText: t.text }); setOpen(false); }} className="glass w-full rounded-xl p-4 text-left transition hover:border-gold-400/40">
                                    <p className="mb-1 text-xs uppercase tracking-wide text-gold-300">{t.type}{t.title ? ` · ${t.title}` : ""}</p>
                                    <p className="whitespace-pre-line text-sm text-slate-200">{t.text}</p>
                                </button>
                            </li>
                        ))}
                    </ul>
                </DialogContent>
            </Dialog>
        </div>
    );
}