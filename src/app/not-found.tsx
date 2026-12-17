import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";

export default function NotFound() {
    return (
        <div className="mx-auto max-w-lg space-y-4 px-4 py-24 text-center">
            <p className="text-6xl" aria-hidden>🎁</p>
            <h1 className="font-display text-3xl text-gold">Page introuvable</h1>
            <p className="text-slate-300">Cette page s&apos;est envolée avec le traîneau.</p>
            <Link href="/" className={cn(buttonVariants(), GOLD_BTN)}>Retour à l&apos;accueil</Link>
        </div>
    );
}