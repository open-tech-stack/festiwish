"use client";
import { Button } from "@/components/ui/button";
import { GOLD_BTN } from "@/lib/constants/ui";

export default function Error({ reset }: { error: Error; reset: () => void }) {
    return (
        <div className="mx-auto max-w-lg space-y-4 px-4 py-24 text-center">
            <h1 className="font-display text-3xl text-gold">Oups, un grain de sable…</h1>
            <p className="text-slate-300">Une erreur est survenue. Tes données locales sont intactes.</p>
            <Button className={GOLD_BTN} onClick={reset}>Réessayer</Button>
        </div>
    );
}