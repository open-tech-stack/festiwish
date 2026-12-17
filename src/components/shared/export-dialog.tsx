"use client";
import { useMemo, useRef, useState , useSyncExternalStore } from "react";
import { toast } from "sonner";
import { Copy, FileDown, ImageDown, Link2, Share2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CardView } from "@/components/shared/card-view";
import { cardToBlob, saveBlob } from "@/features/sharing/export-image";
import { copyText, fileBase, shareImage, wishesText } from "@/features/sharing/share";
import { buildBundle } from "@/features/sharing/bundle";
import { buildShareLink } from "@/features/sharing/share-link";
import { recordAction } from "@/features/creations/service";
import type { Creation, ShareAction } from "@/types";

export function ExportDialog({
    creation,
    open,
    onOpenChange,
    mode = "export",
    record = false,
}: {
    creation: Creation;
    open: boolean;
    onOpenChange: (o: boolean) => void;
    mode?: "export" | "share";
    /** true uniquement pour les créations de l'utilisateur (alimente « Mes partages ») */
    record?: boolean;
}) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [busy, setBusy] = useState(false);
    const nativeShare = useSyncExternalStore(
        () => () => {},
        () => typeof navigator.share === "function",
        () => false,
    );
    

    const link = useMemo(() => (open ? buildShareLink(creation) : null), [open, creation]);
    const log = async (a: ShareAction) => {
        if (record) await recordAction(creation.id, a).catch(() => { });
    };
    const run = async (fn: () => Promise<void>) => {
        setBusy(true);
        try {
            await fn();
        } catch {
            toast.error("L'action a échoué. Réessaie.");
        } finally {
            setBusy(false);
        }
    };

    const downloadImage = () =>
        run(async () => {
            saveBlob(await cardToBlob(cardRef.current!), `${fileBase(creation)}.png`);
            await log("exported");
            toast.success("Image téléchargée");
        });

    const share = () =>
        run(async () => {
            const blob = await cardToBlob(cardRef.current!);
            const r = await shareImage(blob, "Une carte FestiWish", wishesText(creation));
            if (r === "shared") await log("share-triggered");
            if (r === "unsupported") toast.info("Partage natif indisponible ici : télécharge l'image.");
        });

    const copyWishes = () =>
        run(async () => {
            await copyText(wishesText(creation));
            await log("share-prepared");
            toast.success("Vœux copiés");
        });

    const copyLink = () =>
        run(async () => {
            await copyText(link!);
            await log("share-prepared");
            toast.success("Lien copié");
        });

    const downloadFile = () =>
        run(async () => {
            const bundle = await buildBundle(creation);
            saveBlob(new Blob([JSON.stringify(bundle)], { type: "application/json" }), `${fileBase(creation)}.festiwish`);
            await log("exported");
            toast.success("Fichier de carte téléchargé");
        });

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="glass max-h-[90dvh] overflow-y-auto border-gold-400/20 text-white sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle className="font-display text-2xl text-gold">
                        {mode === "share" ? "Repartager ta carte" : "Exporter ta carte"}
                    </DialogTitle>
                    <DialogDescription>
                        FestiWish n&apos;a pas de serveur : tu envoies toi-même l&apos;image, le lien ou le fichier à la personne de ton choix.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-6 md:grid-cols-2">
                    <CardView ref={cardRef} creation={creation} animate={false} />
                    <div className="flex flex-col gap-2">
                        {nativeShare && (
                            <Button disabled={busy} onClick={share} className="justify-start"><Share2 className="size-5" /> Partager l&apos;image</Button>
                        )}
                        <Button variant="outline" disabled={busy} onClick={downloadImage} className="justify-start"><ImageDown className="size-5" /> Télécharger l&apos;image (PNG)</Button>
                        <Button variant="outline" disabled={busy} onClick={copyWishes} className="justify-start"><Copy className="size-5" /> Copier le texte des vœux</Button>
                        <Button variant="outline" disabled={busy} onClick={downloadFile} className="justify-start"><FileDown className="size-5" /> Télécharger le fichier carte</Button>
                        <Button variant="outline" disabled={busy || !link} onClick={copyLink} className="justify-start"><Link2 className="size-5" /> Copier le lien</Button>
                        {!link && (
                            <p className="text-xs text-slate-400">
                                Le lien n&apos;est pas disponible pour les images personnelles ou les textes très longs : utilise l&apos;image ou le fichier carte.
                            </p>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}