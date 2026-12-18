"use client";
import { useEffect, useState } from "react";
import { ImageOff, TreePine, PartyPopper } from "lucide-react";
import { imageRatio } from "@/lib/data";
import { imagesRepo } from "@/lib/storage/repositories/images.repo";
import { cn } from "@/lib/utils";
import type { CardImageRef, EventId } from "@/types";

const isVideo = (u: string) => /\.(mp4|webm)(\?|$)/i.test(u);

export function useImageUrl(image: CardImageRef | null): string | null {
    const kind = image?.kind;
    const ref = image?.ref;
    const [blobUrl, setBlobUrl] = useState<string | null>(null);

    useEffect(() => {
        if (kind !== "upload" || !ref) return;
        let alive = true;
        let objectUrl: string | null = null;
        imagesRepo.get(ref).then((rec) => {
            if (!alive || !rec) return;
            objectUrl = URL.createObjectURL(rec.blob);
            setBlobUrl(objectUrl);
        });
        return () => {
            alive = false;
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
    }, [kind, ref]);

    if (!ref) return null;
    return kind === "upload" ? blobUrl : ref;
}

/** Ratio largeur/hauteur : connu d'avance pour la médiathèque, mesuré au chargement pour les images personnelles. */
export function useImageRatio(image: CardImageRef | null): number | null {
    const url = useImageUrl(image);
    const known = image?.kind === "library" ? imageRatio(image.ref) : null;
    const [measured, setMeasured] = useState<{ url: string; r: number } | null>(null);
    useEffect(() => {
        if (!url || known !== null || isVideo(url)) return;
        let alive = true;
        const im = new Image();
        im.onload = () => alive && im.naturalHeight && setMeasured({ url, r: im.naturalWidth / im.naturalHeight });
        im.src = url;
        return () => {
            alive = false;
        };
    }, [url, known]);
    if (url && isVideo(url)) return 0.75;
    return known ?? (measured && measured.url === url ? measured.r : null);
}

export function CardImage({
    image,
    event,
    alt,
    className,
    contain = false,
}: {
    image: CardImageRef | null;
    event: EventId;
    alt: string;
    className?: string;
    /** true : l'image est toujours vue en entier (fond flouté autour) ; sinon recadrée. */
    contain?: boolean;
}) {
    const url = useImageUrl(image);
    const [failedUrl, setFailedUrl] = useState<string | null>(null);
    const broken = !url || failedUrl === url;
    const video = !!url && isVideo(url);
    const fit = contain ? "object-contain" : "object-cover";

    return (
        <div className={cn("relative overflow-hidden bg-night-800", className)}>
            {broken ? (
                <div
                    className={cn(
                        "absolute inset-0 grid place-items-center",
                        event === "noel"
                            ? "bg-linear-to-br from-noel-red/40 via-night-800 to-noel-green/40"
                            : "bg-linear-to-br from-gold-500/30 via-night-800 to-night-700",
                    )}
                >
                    <div className="flex flex-col items-center gap-2 text-center">
                        {event === "noel" ? (
                            <TreePine className="animate-float size-20 text-gold-300 drop-shadow-[0_0_20px_rgba(242,207,102,0.5)]" />
                        ) : (
                            <PartyPopper className="animate-float size-20 text-gold-300 drop-shadow-[0_0_20px_rgba(242,207,102,0.5)]" />
                        )}
                        <span className="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-slate-400">
                            <ImageOff className="size-4" />
                            Image indisponible
                        </span>
                    </div>
                </div>
            ) : video ? (
                <video src={url} autoPlay muted loop playsInline aria-hidden onError={() => setFailedUrl(url)} className={cn("absolute inset-0 size-full", fit)} />
            ) : (
                <>
                    {contain && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={url} alt="" aria-hidden className="absolute inset-0 size-full scale-125 object-cover opacity-45 blur-2xl" />
                    )}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url} alt={alt} loading="lazy" onError={() => setFailedUrl(url)} className={cn("absolute inset-0 size-full", fit)} />
                </>
            )}
        </div>
    );
}
