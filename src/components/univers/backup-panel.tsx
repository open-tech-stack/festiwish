"use client";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { DatabaseBackup, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { exportBackup, importBackup } from "@/features/sharing/backup";
import { saveBlob } from "@/features/sharing/export-image";
import { storageErrorMessage } from "@/lib/storage/errors";

export function BackupPanel() {
    const fileRef = useRef<HTMLInputElement>(null);
    const [busy, setBusy] = useState(false);

    const doExport = async () => {
        setBusy(true);
        try {
            const day = new Date().toISOString().slice(0, 10);
            saveBlob(await exportBackup(), `festiwish-sauvegarde-${day}.json`);
            toast.success("Sauvegarde téléchargée");
        } catch (e) {
            toast.error(storageErrorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    const doImport = async (f?: File) => {
        if (!f) return;
        setBusy(true);
        try {
            const n = await importBackup(f);
            toast.success(`Restauré : ${n.creations} créations, ${n.receptions} reçus, ${n.favorites} favoris`);
            setTimeout(() => window.location.reload(), 1200);
        } catch (e) {
            toast.error(e instanceof Error ? e.message : storageErrorMessage(e));
        } finally {
            setBusy(false);
            if (fileRef.current) fileRef.current.value = "";
        }
    };

    return (
        <section className="glass max-w-md space-y-3 rounded-2xl p-6">
            <h3 className="font-display text-xl text-gold">Sauvegarde manuelle</h3>
            <p className="text-sm text-slate-400">
                Ton espace vit dans ce navigateur. Télécharge une sauvegarde pour le retrouver après un nettoyage des données ou sur un autre appareil.
            </p>
            <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => doImport(e.target.files?.[0])} />
            <div className="flex flex-wrap gap-2">
                <Button variant="outline" disabled={busy} onClick={doExport}><DatabaseBackup className="mr-2 size-4" /> Exporter mes données</Button>
                <Button variant="outline" disabled={busy} onClick={() => fileRef.current?.click()}><Upload className="mr-2 size-4" /> Importer une sauvegarde</Button>
            </div>
        </section>
    );
}