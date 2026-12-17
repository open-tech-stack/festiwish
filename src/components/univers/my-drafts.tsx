"use client";
import Link from "next/link";
import { toast } from "sonner";
import { Pencil, Trash2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ConfirmButton } from "@/components/shared/confirm-button";
import { CreationTile } from "@/components/shared/creation-tile";
import { EmptyState } from "@/components/shared/empty-state";
import { useAsync } from "@/hooks/use-async";
import { creationsRepo } from "@/lib/storage/repositories/creations.repo";
import { deleteCreation } from "@/features/creations/service";
import { getEvent } from "@/lib/data";
import { fmtDate } from "@/lib/utils/format";
import { cn } from "@/lib/utils";

export function MyDrafts() {
    const { data, loading, reload } = useAsync(() => creationsRepo.all());
    const list = (data ?? []).filter((c) => c.status === "draft");

    if (loading) return <p className="text-slate-400">Chargement…</p>;
    if (list.length === 0) return <EmptyState text="Aucun brouillon. Ils sont enregistrés automatiquement quand tu crées une carte." />;

    return (
        <div className="grid gap-4 lg:grid-cols-2">
            {list.map((c) => (
                <CreationTile key={c.id} creation={c} title={c.recipient.firstName ? `Pour ${c.recipient.nickname || c.recipient.firstName}` : "Brouillon sans destinataire"} subtitle={`${getEvent(c.event).label} · commencé le ${fmtDate(c.createdAt)}`}>
                    <Link href={`/creation?draft=${c.id}`} className={cn(buttonVariants({ size: "sm", variant: "outline" }))}><Pencil className="mr-1 size-3.5" /> Reprendre</Link>
                    <ConfirmButton
                        label="Supprimer" icon={<Trash2 className="mr-1 size-3.5" />} title="Supprimer ce brouillon ?" description="Cette action est définitive."
                        onConfirm={async () => { await deleteCreation(c); toast.success("Brouillon supprimé"); reload(); }}
                    />
                </CreationTile>
            ))}
        </div>
    );
}