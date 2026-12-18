"use client";
import { useEffect, useState } from "react";
import { ImageOff, TreePine, PartyPopper } from "lucide-react";
import { imagesRepo } from "@/lib/storage/repositories/images.repo";
import { cn } from "@/lib/utils";
import type { CardImageRef, EventId } from "@/types";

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

export function CardImage({
    image,
    event,
    alt,
    className,
}: {
    image: CardImageRef | null;
    event: EventId;
    alt: string;
    className?: string;
}) {
    const url = useImageUrl(image);
    const [failedUrl, setFailedUrl] = useState<string | null>(null);
    const broken = !url || failedUrl === url;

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
                    {/* Repli : icône de l'événement */}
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
            ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={url}
                    alt={alt}
                    loading="lazy"
                    onError={() => setFailedUrl(url)}
                    className="absolute inset-0 size-full object-cover"
                />
            )}
        </div>
    );
}