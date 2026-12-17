"use client";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CardImage } from "@/components/shared/card-image";
import { releaseImage } from "@/features/creations/image-io";
import { imagesRepo } from "@/lib/storage/repositories/images.repo";
import { storageErrorMessage } from "@/lib/storage/errors";
import { getTemplate, templates } from "@/lib/data";
import { validateImage } from "@/lib/utils/image-validation";
import { newId } from "@/lib/utils/id";
import { useDraft } from "@/stores/creation-draft.store";
import config from "@/data/configuration.json";
import { cn } from "@/lib/utils";

export function StepImage() {
    const d = useDraft();
    const inputRef = useRef<HTMLInputElement>(null);
    const [busy, setBusy] = useState(false);
    const original = d.templateId ? getTemplate(d.templateId)?.image : undefined;
    const library = useMemo(() => Array.from(new Set(templates.filter((t) => t.event === d.event).map((t) => t.image))), [d.event]);

    const pickLibrary = async (ref: string) => {
        const old = d.image;
        d.patch({ image: { kind: "library", ref } });
        await releaseImage(old);
    };

    const onFile = async (file?: File) => {
        if (!file) return;
        setBusy(true);
        const r = await validateImage(file);
        if (!r.ok) {
            toast.error(r.error);
            setBusy(false);
            return;
        }
        try {
            const id = newId();
            await imagesRepo.put(id, r.blob);
            const old = d.image;
            d.patch({ image: { kind: "upload", ref: id } });
            await releaseImage(old);
            toast.success("Image importée");
        } catch (e) {
            toast.error(storageErrorMessage(e));
        } finally {
            setBusy(false);
            if (inputRef.current) inputRef.current.value = "";
        }
    };

    if (!d.event) return null;
    return (
        <div className="space-y-6">
            <header>
                <h2 className="font-display text-2xl text-gold">L&apos;image de ta carte</h2>
                <p className="text-sm text-slate-400">Garde l&apos;original, choisis dans la bibliothèque ou importe une photo de ton appareil.</p>
            </header>

            <CardImage image={d.image} event={d.event} alt="Image sélectionnée" className="aspect-[4/3] w-full max-w-md rounded-2xl border border-gold-400/30" />

            <Tabs defaultValue={d.image?.kind === "upload" ? "upload" : original ? "original" : "library"}>
                <TabsList className="bg-night-900/70">
                    {original && <TabsTrigger value="original">Originale</TabsTrigger>}
                    <TabsTrigger value="library">Bibliothèque</TabsTrigger>
                    <TabsTrigger value="upload">Importer</TabsTrigger>
                </TabsList>

                {original && (
                    <TabsContent value="original" className="mt-4">
                        <Button variant="outline" onClick={() => pickLibrary(original)}>Utiliser l&apos;image originale du modèle</Button>
                    </TabsContent>
                )}

                <TabsContent value="library" className="mt-4">
                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                        {library.map((ref) => (
                            <button key={ref} type="button" onClick={() => pickLibrary(ref)} aria-label="Choisir cette image"
                                className={cn("overflow-hidden rounded-xl", d.image?.ref === ref && "ring-2 ring-gold-400")}>
                                <CardImage image={{ kind: "library", ref }} event={d.event!} alt="" className="aspect-square w-full" />
                            </button>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="upload" className="mt-4 space-y-3">
                    <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
                    <Button variant="outline" disabled={busy} onClick={() => inputRef.current?.click()}>
                        <Upload className="size-5" /> {busy ? "Vérification…" : "Choisir une image"}
                    </Button>
                    <p className="text-xs text-slate-400">JPEG, PNG, WebP ou GIF · {config.limits.maxImageMB} Mo maximum · {config.limits.maxImageDimension} px maximum. L&apos;image reste sur ton appareil.</p>
                </TabsContent>
            </Tabs>
        </div>
    );
}