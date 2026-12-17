"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ImportPanel } from "@/components/reception/import-panel";
import { ReceptionPlayer } from "@/components/reception/reception-player";
import { decodeShareLink } from "@/features/sharing/share-link";
import { keepCard } from "@/features/receptions/service";
import { creationsRepo } from "@/lib/storage/repositories/creations.repo";
import { receptionsRepo } from "@/lib/storage/repositories/receptions.repo";
import { storageErrorMessage } from "@/lib/storage/errors";
import type { Creation } from "@/types";

type Origin = "creation" | "received" | "imported";
type View = "loading" | "import" | "missing" | "card";

export function ReceptionScreen({ creationId, receivedId }: { creationId?: string; receivedId?: string }) {
    const [card, setCard] = useState<Creation | null>(null);
    const [origin, setOrigin] = useState<Origin>("imported");
    const [view, setView] = useState<View>("loading");
    const [kept, setKept] = useState(false);

    useEffect(() => {
        let alive = true;
        const show = (c: Creation | null | undefined, o: Origin) => {
            if (!alive) return;
            if (c) {
                setCard(c);
                setOrigin(o);
                setView("card");
            } else {
                setView("missing");
            }
        };
        (async () => {
            if (creationId) return show(await creationsRepo.get(creationId), "creation");
            if (receivedId) return show((await receptionsRepo.get(receivedId))?.creation, "received");
            if (window.location.hash.startsWith("#d=")) return show(decodeShareLink(window.location.hash.slice(3)), "imported");
            if (alive) setView("import");
        })().catch(() => {
            if (alive) setView("missing");
        });
        return () => {
            alive = false;
        };
    }, [creationId, receivedId]);

    const loaded = (c: Creation) => {
        setCard(c);
        setOrigin("imported");
        setKept(false);
        setView("card");
    };

    const keep = async () => {
        if (!card) return;
        try {
            await keepCard(card);
            setKept(true);
            toast.success("Carte ajoutée à « Mes reçus »");
        } catch (e) {
            toast.error(storageErrorMessage(e));
        }
    };

    if (view === "loading") return <p className="py-20 text-center text-slate-400">Chargement…</p>;

    if (view === "card" && card)
        return (
            <ReceptionPlayer
                key={card.id}
                card={card}
                canKeep={origin === "imported"}
                kept={kept}
                onKeep={keep}
                record={origin === "creation"}
            />
        );

    return (
        <div className="mx-auto max-w-2xl space-y-6 px-4 py-16 text-center">
            <h1 className="font-display text-4xl text-gold">
                {view === "missing" ? "Carte introuvable" : "Ouvrir une carte reçue"}
            </h1>
            <p className="text-slate-300">
                {view === "missing"
                    ? "Cette carte n'existe pas dans ce navigateur. Les cartes personnelles restent sur l'appareil où elles ont été créées. Utilise le fichier ou le lien que ton expéditeur t'a envoyé."
                    : "Importe le fichier ou colle le lien que tu as reçu pour découvrir ta surprise."}
            </p>
            <ImportPanel onLoaded={loaded} />
        </div>
    );
}