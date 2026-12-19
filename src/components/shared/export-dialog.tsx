"use client";
import { useMemo, useRef, useState , useSyncExternalStore } from "react";
import { toast } from "sonner";
import { Copy, FileDown, ImageDown, Link2, Loader2, MessageCircle, Share2, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CardView } from "@/components/shared/card-view";
import { cardToBlob, saveBlob } from "@/features/sharing/export-image";
import { copyText, fileBase, shareImage, wishesText } from "@/features/sharing/share";
import { buildBundle } from "@/features/sharing/bundle";
import { buildShareLink } from "@/features/sharing/share-link";
import { createShortLink, ShortLinkUnavailable, whatsappUrl } from "@/features/sharing/short-link";
import { GOLD_BTN } from "@/lib/constants/ui";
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
    

    const [short, setShort] = useState<string | null>(null);
    const [creating, setCreating] = useState(false);
    const [unavailable, setUnavailable] = useState(false);
    const [singleUse, setSingleUse] = useState(true);
    const [lastId, setLastId] = useState(creation.id);
    if (lastId !== creation.id) {
        setLastId(creation.id);
        setShort(null);
    }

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

    const makeShort = async () => {
        setCreating(true);
        try {
            const url = await createShortLink(creation, singleUse);
            setShort(url);
            await log("share-prepared");
            const nav = typeof navigator.share === "function";
            if (nav) await navigator.share({ title: "Une surprise t'attend", text: `Une surprise t'attend, ${creation.recipient.firstName} !`, url }).catch(() => { });
            else await copyText(url).then(() => toast.success("Lien court copié"));
        } catch (e) {
            if (e instanceof ShortLinkUnavailable) {
                setUnavailable(true);
                toast.info("Les liens courts sont indisponibles pour l'instant : utilise le lien long ou l'image.");
            }
            else toast.error(e instanceof Error ? e.message : "Impossible de créer le lien.");
        } finally {
            setCreating(false);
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
            <DialogContent className="glass max-h-[92dvh] w-[calc(100vw-1rem)] overflow-y-auto border-gold-400/20 text-white sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle className="font-display text-2xl text-gold">
                        {mode === "share" ? "Repartager ta carte" : "Exporter ta carte"}
                    </DialogTitle>
                    <DialogDescription>
                        Envoie un lien court, l&apos;image ou le fichier à la personne de ton choix.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                    <div className="mx-auto w-full max-w-[16rem] md:max-w-none"><CardView ref={cardRef} creation={creation} animate={false} /></div>
                    <div className="flex flex-col gap-2">
                        {nativeShare && (
                            <Button disabled={busy} onClick={share} className="justify-start"><Share2 className="size-5" /> Partager l&apos;image</Button>
                        )}
                        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 p-3 text-base text-slate-200">
                            <input type="checkbox" checked={singleUse} onChange={(e) => setSingleUse(e.target.checked)} className="mt-1 size-5 accent-[#e6b422]" />
                            <span>
                                Lien à usage unique
                                <span className="block text-sm text-slate-400">Une fois le cadeau ouvert, le lien affiche « cadeau déjà ouvert » aux autres personnes.</span>
                            </span>
                        </label>
                        <Button disabled={busy || creating} onClick={makeShort} className={`${GOLD_BTN} justify-start`}>
                            {creating ? <Loader2 className="size-5 animate-spin" /> : <Zap className="size-5" />} Créer un lien court
                        </Button>
                        {short && (
                            <div className="glass space-y-2 rounded-xl p-3">
                                <input readOnly value={short} onFocus={(e) => e.currentTarget.select()} aria-label="Lien court" className="w-full rounded-lg bg-night-900/70 px-3 py-2 text-base text-white" />
                                <div className="flex gap-2">
                                    <Button variant="outline" className="flex-1" onClick={() => copyText(short).then(() => toast.success("Lien copié"))}><Copy className="size-5" /> Copier</Button>
                                    <a href={whatsappUrl(short, creation)} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3 font-medium text-black hover:brightness-110"><MessageCircle className="size-5" /> WhatsApp</a>
                                </div>
                            </div>
                        )}
                        <Button variant="outline" disabled={busy} onClick={downloadImage} className="justify-start"><ImageDown className="size-5" /> Télécharger l&apos;image (PNG)</Button>
                        <Button variant="outline" disabled={busy} onClick={copyWishes} className="justify-start"><Copy className="size-5" /> Copier le texte des vœux</Button>
                        <Button variant="outline" disabled={busy} onClick={downloadFile} className="justify-start"><FileDown className="size-5" /> Télécharger le fichier carte</Button>
                        {unavailable && link && (
                            <Button variant="outline" disabled={busy} onClick={copyLink} className="justify-start"><Link2 className="size-5" /> Copier le lien long (secours)</Button>
                        )}
                        <p className="text-xs text-slate-400">
                            Le lien court s&apos;affiche dans WhatsApp avec un aperçu « Une surprise t&apos;attend » : le message reste secret jusqu&apos;à l&apos;ouverture.
                        </p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}