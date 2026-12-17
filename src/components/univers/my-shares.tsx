"use client";
import { EmptyState } from "@/components/shared/empty-state";
import { useAsync } from "@/hooks/use-async";
import { creationsRepo } from "@/lib/storage/repositories/creations.repo";
import { fmtDateTime, recipientLabel } from "@/lib/utils/format";
import type { ShareAction } from "@/types";

const LABELS: Record<ShareAction, string> = {
    created: "Créé",
    "share-prepared": "Partage préparé",
    "share-triggered": "Partage déclenché",
    exported: "Exporté",
};

export function MyShares() {
    const { data, loading } = useAsync(() => creationsRepo.all());
    if (loading) return <p className="text-slate-400">Chargement…</p>;

    const rows = (data ?? [])
        .filter((c) => c.status === "final")
        .flatMap((c) => c.history.map((h) => ({ key: `${c.id}-${h.at}-${h.action}`, who: recipientLabel(c.recipient), ...h })))
        .sort((a, b) => b.at.localeCompare(a.at));

    if (rows.length === 0) return <EmptyState text="Aucune action pour l'instant." />;

    return (
        <div className="space-y-3">
            <p className="text-sm text-slate-400">
                Cet historique est local : FestiWish ne sait pas si, ni quand, tes destinataires ouvrent leur carte.
            </p>
            <ul className="glass divide-y divide-white/5 rounded-2xl">
                {rows.map((r) => (
                    <li key={r.key} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                        <span className="text-white">{LABELS[r.action]} · carte pour {r.who}</span>
                        <span className="text-slate-400">{fmtDateTime(r.at)}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}