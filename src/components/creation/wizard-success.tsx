"use client";
import { useState } from "react";
import Link from "next/link";
import { PartyPopper, Share2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { CardView } from "@/components/shared/card-view";
import { ExportDialog } from "@/components/shared/export-dialog";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";
import type { Creation } from "@/types";

export function WizardSuccess({ creation, onRestart }: { creation: Creation; onRestart: () => void }) {
    const [exp, setExp] = useState(false);
    return (
        <div className="space-y-8 text-center">
            <div>
                <PartyPopper className="mx-auto mb-2 size-10 text-gold-400" />
                <h1 className="font-display text-3xl text-gold">Ta carte est prête !</h1>
                <p className="text-slate-300">Elle est enregistrée dans « Mes créations ».</p>
            </div>
            <CardView creation={creation} />
            <div className="flex flex-wrap justify-center gap-3">
                <Button className={GOLD_BTN} onClick={() => setExp(true)}><Share2 className="mr-2 size-4" /> Exporter / partager</Button>
                <Link href={`/reception?creation=${creation.id}`} className={cn(buttonVariants({ variant: "outline" }))}>Revoir la surprise</Link>
                <Link href="/univers?tab=creations" className={cn(buttonVariants({ variant: "outline" }))}>Mes créations</Link>
                <Button variant="ghost" onClick={onRestart}>Créer une autre carte</Button>
            </div>
            <ExportDialog creation={creation} open={exp} onOpenChange={setExp} record />
        </div>
    );
}