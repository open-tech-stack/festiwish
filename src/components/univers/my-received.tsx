"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Download, Lightbulb, Play, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ConfirmButton } from "@/components/shared/confirm-button";
import { CreationTile } from "@/components/shared/creation-tile";
import { EmptyState } from "@/components/shared/empty-state";
import { ExportDialog } from "@/components/shared/export-dialog";
import { useAsync } from "@/hooks/use-async";
import { receptionsRepo } from "@/lib/storage/repositories/receptions.repo";
import { deleteReception } from "@/features/receptions/service";
import { getEvent } from "@/lib/data";
import { fmtDate } from "@/lib/utils/format";
import { cn } from "@/lib/utils";
import type { ReceivedCard } from "@/types";

export function MyReceived() {
    const { data, loading, reload } = useAsync(() => receptionsRepo.all());
    const [exp, setExp] = useState<ReceivedCard | null>(null);
    const list = data ?? [];

    if (loading) return <p className="text-slate-400">Chargement…</p>;
    if (list.length === 0) return <EmptyState text="Tu n'as gardé aucune carte reçue pour l'instant." href="/reception" cta="Ouvrir une carte reçue" />;

    return (
        <>
            <div className="grid gap-4 lg:grid-cols-2">
                {list.map((r) => (
                    <CreationTile key={r.id} creation={r.creation} title={`De ${r.creation.sender.name || r.creation.sender.signature}`} subtitle={`${getEvent(r.creation.event).label} · reçue le ${fmtDate(r.receivedAt)}`}>
                        <Link href={`/reception?received=${r.id}`} className={cn(buttonVariants({ size: "sm", variant: "outline" }))}><Play className="mr-1 size-3.5" /> Revoir</Link>
                        <Link href={`/creation?from=received:${r.id}`} className={cn(buttonVariants({ size: "sm", variant: "outline" }))}><Lightbulb className="mr-1 size-3.5" /> S'inspirer</Link>
                        <Button size="sm" variant="outline" onClick={() => setExp(r)}><Download className="mr-1 size-3.5" /> Exporter</Button>
                        <ConfirmButton
                            label="Supprimer" icon={<Trash2 className="mr-1 size-3.5" />} title="Supprimer cette carte reçue ?" description="Elle sera retirée de ce navigateur."
                            onConfirm={async () => { await deleteReception(r); toast.success("Carte supprimée"); reload(); }}
                        />
                    </CreationTile>
                ))}
            </div>
            {exp && <ExportDialog creation={exp.creation} open onOpenChange={(o) => !o && setExp(null)} />}
        </>
    );
}