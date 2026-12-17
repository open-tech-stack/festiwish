import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { periodLabel } from "@/features/events/period";
import { events } from "@/lib/data";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";

export function ClosedNotice() {
    return (
        <div className="glass space-y-4 rounded-2xl p-8 text-center">
            <h1 className="font-display text-3xl text-gold">La création ouvre bientôt</h1>
            <p className="text-slate-300">FestiWish est dédié à Noël et au Nouvel An. Tu peux déjà explorer les modèles et préparer tes favoris.</p>
            <ul className="space-y-1 text-sm text-slate-300">
                {events.map((e) => (
                    <li key={e.id}><strong className="text-white">{e.label}</strong> : {periodLabel(e.id)}</li>
                ))}
            </ul>
            <Link href="/explorer" className={cn(buttonVariants(), GOLD_BTN)}>Explorer les modèles</Link>
        </div>
    );
}