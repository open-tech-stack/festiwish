"use client";
import { Check } from "lucide-react";
import { CategoryLabel } from "@/components/shared/category-icon";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CardImage } from "@/components/shared/card-image";
import { CreationTile } from "@/components/shared/creation-tile";
import { EmptyState } from "@/components/shared/empty-state";
import { FilterChips } from "@/components/gallery/filter-chips";
import { useAsync } from "@/hooks/use-async";
import { useOpenEvents } from "@/hooks/use-event-open";
import { applyTemplate } from "@/features/creations/draft";
import { releaseImage } from "@/features/creations/image-io";
import { inspireFrom } from "@/features/creations/inspire";
import { creationsRepo } from "@/lib/storage/repositories/creations.repo";
import { receptionsRepo } from "@/lib/storage/repositories/receptions.repo";
import { storageErrorMessage } from "@/lib/storage/errors";
import { categoriesFor, events, getEvent, getTemplate, templatesFor } from "@/lib/data";
import { fmtDate, recipientLabel } from "@/lib/utils/format";
import { useDraft } from "@/stores/creation-draft.store";
import { cn } from "@/lib/utils";
import type { Creation, EventId, Template } from "@/types";

function ExistingList({ kind, event, onPick }: { kind: "creations" | "recus"; event: EventId; onPick: (c: Creation) => void }) {
    const { data, loading } = useAsync(async () =>
        kind === "creations"
            ? (await creationsRepo.all()).filter((c) => c.status === "final")
            : (await receptionsRepo.all()).map((r) => r.creation),
    );
    const list = (data ?? []).filter((c) => c.event === event);
    if (loading) return <p className="text-slate-400">Chargement…</p>;
    if (list.length === 0) return <EmptyState text={kind === "creations" ? "Aucune création précédente pour cet événement." : "Aucune carte reçue gardée pour cet événement."} />;
    return (
        <div className="grid gap-3">
            {list.map((c) => (
                <CreationTile key={c.id} creation={c} title={kind === "creations" ? `Pour ${recipientLabel(c.recipient)}` : `De ${c.sender.name || c.sender.signature}`} subtitle={fmtDate(c.createdAt)}>
                    <Button size="sm" onClick={() => onPick(c)}>Utiliser comme base</Button>
                </CreationTile>
            ))}
        </div>
    );
}

export function StepTemplate() {
    const d = useDraft();
    const open = useOpenEvents() ?? [];
    const [picked, setPicked] = useState<EventId | null>(d.event);
    const event: EventId | undefined = picked && open.includes(picked) ? picked : open[0];
    const [category, setCategory] = useState("");

    if (!event) return null;
    const list = templatesFor(event).filter((t) => !category || t.category === category);

    const chooseTemplate = async (t: Template) => {
        const old = d.image;
        d.patch(applyTemplate(d, t));
        await releaseImage(old);
    };
    const chooseBlank = async () => {
        const old = d.image;
        d.patch({ source: "blank", event, templateId: null, image: null, mainText: "", animation: "sparkles" });
        await releaseImage(old);
    };
    const chooseExisting = async (c: Creation) => {
        try {
            const old = d.image;
            d.patch(await inspireFrom(c));
            await releaseImage(old);
            toast.success("Carte reprise comme point de départ");
        } catch (e) {
            toast.error(storageErrorMessage(e));
        }
    };

    const current =
        d.source === "template" ? getTemplate(d.templateId ?? "")?.title ?? "Modèle choisi" :
            d.source === "blank" ? "Carte vierge" :
                d.source === "inspired" ? "Inspirée d'une carte existante" : null;

    return (
        <div className="space-y-6">
            <header>
                <h2 className="font-display text-2xl text-gold">Choisis ton point de départ</h2>
                <p className="text-sm text-slate-400">Changer de modèle remplace le texte et l&apos;image actuels.</p>
            </header>

            {open.length > 1 && (
                <FilterChips label="Événement" value={event} onChange={(v) => { setPicked(v as EventId); setCategory(""); }} options={events.filter((e) => open.includes(e.id)).map((e) => ({ value: e.id, label: e.label }))} />
            )}
            {current && <p className="rounded-xl bg-gold-500/10 px-4 py-2 text-sm text-gold-300"><Check className="mr-1.5 inline size-5" />Sélection actuelle : {current} ({d.event ? getEvent(d.event).label : ""})</p>}

            <Tabs defaultValue="library">
                <TabsList className="flex h-auto flex-wrap justify-start bg-night-900/70">
                    <TabsTrigger value="library">Bibliothèque</TabsTrigger>
                    <TabsTrigger value="blank">Carte vierge</TabsTrigger>
                    <TabsTrigger value="creations">Mes créations</TabsTrigger>
                    <TabsTrigger value="recus">Mes reçus</TabsTrigger>
                </TabsList>

                <TabsContent value="library" className="mt-4 space-y-4">
                    <FilterChips label="Catégorie" value={category} onChange={setCategory} options={[{ value: "", label: "Toutes" }, ...categoriesFor(event).map((c) => ({ value: c.id, label: <CategoryLabel id={c.id} /> }))]} />
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {list.map((t) => (
                            <button key={t.id} type="button" onClick={() => chooseTemplate(t)} aria-pressed={d.templateId === t.id}
                                className={cn("glass overflow-hidden rounded-xl text-left transition hover:border-gold-400/40", d.templateId === t.id && "ring-2 ring-gold-400")}>
                                <CardImage image={{ kind: "library", ref: t.image }} event={t.event} alt="" className="aspect-[4/3] w-full" />
                                <p className="p-2 text-sm text-white">{t.title}</p>
                            </button>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="blank" className="mt-4">
                    <div className="glass space-y-4 rounded-2xl p-6">
                        <p className="text-slate-300">Pars d&apos;une page blanche : tu choisiras l&apos;image, le texte et l&apos;animation aux étapes suivantes.</p>
                        <Button onClick={chooseBlank}>Partir d&apos;une carte vierge — {getEvent(event).label}</Button>
                    </div>
                </TabsContent>

                <TabsContent value="creations" className="mt-4"><ExistingList kind="creations" event={event} onPick={chooseExisting} /></TabsContent>
                <TabsContent value="recus" className="mt-4"><ExistingList kind="recus" event={event} onPick={chooseExisting} /></TabsContent>
            </Tabs>
        </div>
    );
}