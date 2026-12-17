"use client";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { FileUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { parseBundle } from "@/features/sharing/bundle";
import { decodeShareLink } from "@/features/sharing/share-link";
import type { Creation } from "@/types";

export function ImportPanel({ onLoaded }: { onLoaded: (c: Creation) => void }) {
    const fileRef = useRef<HTMLInputElement>(null);
    const [link, setLink] = useState("");

    const onFile = async (f?: File) => {
        if (!f) return;
        if (f.size > 12_000_000) {
            toast.error("Fichier trop volumineux.");
            return;
        }
        const r = parseBundle(await f.text());
        if (r.ok) onLoaded(r.creation);
        else toast.error(r.error);
        if (fileRef.current) fileRef.current.value = "";
    };

    const onLink = () => {
        const i = link.indexOf("#d=");
        const c = i >= 0 ? decodeShareLink(link.slice(i + 3).trim()) : null;
        if (c) onLoaded(c);
        else toast.error("Lien invalide ou incomplet.");
    };

    return (
        <div className="glass mx-auto max-w-lg space-y-6 rounded-2xl p-6 text-left">
            <div className="space-y-2">
                <p className="font-medium text-white">J&apos;ai reçu un fichier carte</p>
                <input
                    ref={fileRef}
                    type="file"
                    accept=".festiwish,application/json"
                    className="hidden"
                    onChange={(e) => onFile(e.target.files?.[0])}
                />
                <Button variant="outline" onClick={() => fileRef.current?.click()}>
                    <FileUp className="size-5" /> Choisir le fichier (.festiwish)
                </Button>
            </div>

            <div className="space-y-2">
                <p className="font-medium text-white">J&apos;ai reçu un lien</p>
                <div className="flex gap-2">
                    <Input
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        placeholder="Colle ici le lien reçu"
                        aria-label="Lien de la carte"
                        className="bg-night-900/60"
                    />
                    <Button onClick={onLink} disabled={!link.trim()}>Ouvrir</Button>
                </div>
            </div>
        </div>
    );
}