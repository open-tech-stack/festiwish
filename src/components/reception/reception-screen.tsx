"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { PackageOpen, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { ImportPanel } from "@/components/reception/import-panel";
import { ReceptionPlayer } from "@/components/reception/reception-player";
import { decodeShareLink } from "@/features/sharing/share-link";
import { keepCard } from "@/features/receptions/service";
import { creationsRepo } from "@/lib/storage/repositories/creations.repo";
import { receptionsRepo } from "@/lib/storage/repositories/receptions.repo";
import { storageErrorMessage } from "@/lib/storage/errors";
import { payloadToCreation, type Payload } from "@/lib/share/payload";
import { useIdentity } from "@/stores/identity.store";
import type { Creation } from "@/types";

type Origin = "creation" | "received" | "imported";
type View = "loading" | "import" | "missing" | "card";

const openedKey = (id: string) => `festiwish:opened:${id}`;
const hasOpenedHere = (id: string) => {
    try {
        return localStorage.getItem(openedKey(id)) === "1";
    } catch {
        return false;
    }
};

function UsedGift() {
    return (
        <div className="relative z-10 mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-6 px-6 text-center">
            <PackageOpen aria-hidden className="size-28 text-gold-300/80 drop-shadow-[0_0_30px_rgba(242,207,102,0.35)]" />
            <h1 className="font-display text-3xl text-gold sm:text-4xl">Ce cadeau a déjà été ouvert</h1>
            <p className="text-lg text-slate-300">Cette surprise ne pouvait être découverte qu&apos;une seule fois, et quelqu&apos;un l&apos;a déjà ouverte. Si c&apos;était toi, retrouve-la dans « Mes reçus » sur l&apos;appareil où tu l&apos;as gardée.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/explorer" className={cn(buttonVariants({ size: "lg" }), GOLD_BTN)}>
                    <Sparkles className="size-5" /> Créer ma propre carte
                </Link>
                <Link href="/" className={cn(buttonVariants({ size: "lg", variant: "outline" }))}>Accueil</Link>
            </div>
        </div>
    );
}

export function ReceptionScreen({ creationId, receivedId, shared, shareId, opened = false }: { creationId?: string; receivedId?: string; shared?: Payload; shareId?: string; opened?: boolean }) {
    const [used, setUsed] = useState(false);
    // Lu côté client uniquement ("?" pendant l'hydratation) pour éviter tout décalage serveur/client.
    const here = useSyncExternalStore(
        () => () => {},
        () => (shareId && hasOpenedHere(shareId) ? "1" : "0"),
        () => "?",
    );
    if (opened && here === "?") return <p className="py-20 text-center text-slate-400">Chargement…</p>;
    const usedView = used || (opened && here === "0");
    const claim = shareId
        ? async () => {
              if (hasOpenedHere(shareId)) return true; // même appareil : on peut revoir son cadeau
              try {
                  const r = await fetch(`/api/cards/${shareId}/open`, { method: "POST" });
                  if (r.status === 409) {
                      setUsed(true);
                      return false;
                  }
              } catch {
                  /* réseau indisponible : on ne bloque pas le destinataire */
              }
              try {
                  localStorage.setItem(openedKey(shareId), "1");
              } catch {
                  /* ignore */
              }
              return true;
          }
        : undefined;
    const inner = <ReceptionInner creationId={creationId} receivedId={receivedId} shared={shared} claim={claim} />;
    return usedView ? <UsedGift /> : inner;
}

function ReceptionInner({ creationId, receivedId, shared, claim }: { creationId?: string; receivedId?: string; shared?: Payload; claim?: () => Promise<boolean> }) {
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
            if (shared) return show(payloadToCreation(shared), "imported");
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
    }, [creationId, receivedId, shared]);

    const loaded = (c: Creation) => {
        setCard(c);
        setOrigin("imported");
        setKept(false);
        setView("card");
    };

    const keep = async () => {
        if (!card) return;
        // Garder une carte = vouloir l'utiliser : c'est ici (et non à l'arrivée) qu'on demande l'identité.
        const who = await useIdentity.getState().requestIdentity("Pour garder cette carte, dis-nous qui tu es.");
        if (!who) return;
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
                inApp={origin !== "imported"}
                claim={claim}
            />
        );

    return (
        <div className="mx-auto max-w-2xl space-y-6 px-4 py-16 text-center">
            <Link href="/" className="inline-block text-sm uppercase tracking-[0.3em] text-gold-300 hover:text-gold-200">FestiWish</Link>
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