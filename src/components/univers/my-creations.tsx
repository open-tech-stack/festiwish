"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Download, Eye, Play, Share2, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ConfirmButton } from "@/components/shared/confirm-button";
import { CardPreviewDialog } from "@/components/shared/card-preview-dialog";
import { CreationTile } from "@/components/shared/creation-tile";
import { EmptyState } from "@/components/shared/empty-state";
import { ExportDialog } from "@/components/shared/export-dialog";
import { useAsync } from "@/hooks/use-async";
import { creationsRepo } from "@/lib/storage/repositories/creations.repo";
import { deleteCreation } from "@/features/creations/service";
import { getEvent } from "@/lib/data";
import { fmtDate, recipientLabel } from "@/lib/utils/format";
import { storageErrorMessage } from "@/lib/storage/errors";
import { cn } from "@/lib/utils";
import type { Creation } from "@/types";

export function MyCreations() {
    const { data, loading, reload } = useAsync(() => creationsRepo.all());
    const [preview, setPreview] = useState<Creation | null>(null);
    const [exp, setExp] = useState<{ c: Creation; mode: "export" | "share" } | null>(null);
    const list = (data ?? []).filter((c) => c.status === "final");

    if (loading) return <p className="text-slate-400">Chargement…</p>;
    if (list.length === 0) return <EmptyState text="Tu n'as pas encore créé de carte." href="/creation" cta="Créer ma première carte" />;

    const remove = async (c: Creation) => {
        try {
            await deleteCreation(c);
            toast.success("Carte supprimée de ta collection locale");
            reload();
        } catch (e) {
            toast.error(storageErrorMessage(e));
        }
    };

    return (
        <>
            <div className="grid gap-4 lg:grid-cols-2">
                {list.map((c) => (
                    <CreationTile key={c.id} creation={c} title={`Pour ${recipientLabel(c.recipient)}`} subtitle={`${getEvent(c.event).label} · ${fmtDate(c.createdAt)} · Finalisée`}>
                        <Button size="sm" variant="outline" onClick={() => setPreview(c)}><Eye className="mr-1 size-3.5" /> Prévisualiser</Button>
                        <Link href={`/reception?creation=${c.id}`} className={cn(buttonVariants({ size: "sm", variant: "outline" }))}><Play className="mr-1 size-3.5" /> Revoir</Link>
                        <Button size="sm" variant="outline" onClick={() => setExp({ c, mode: "export" })}><Download className="mr-1 size-3.5" /> Exporter</Button>
                        <Button size="sm" variant="outline" onClick={() => setExp({ c, mode: "share" })}><Share2 className="mr-1 size-3.5" /> Repartager</Button>
                        <ConfirmButton
                            label="Supprimer" icon={<Trash2 className="mr-1 size-3.5" />} title="Supprimer cette carte ?"
                            description="Elle sera retirée de ce navigateur. Cette action est définitive." onConfirm={() => remove(c)}
                        />
                    </CreationTile>
                ))}
            </div>
            <CardPreviewDialog creation={preview} onClose={() => setPreview(null)} />
            {exp && <ExportDialog creation={exp.c} mode={exp.mode} record open onOpenChange={(o) => !o && (setExp(null), reload())} />}
        </>
    );
}