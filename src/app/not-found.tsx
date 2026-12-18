import Link from "next/link";
import { Gift } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";

export default function NotFound() {
    return (
        <div className="relative z-10 flex min-h-dvh flex-col">
            <Header />
            <main className="mx-auto max-w-lg flex-1 space-y-4 px-4 py-24 text-center">
                <Gift aria-hidden className="animate-float mx-auto size-20 text-gold-400" />
                <h1 className="font-display text-3xl text-gold">Page introuvable</h1>
                <p className="text-slate-300">Cette page s&apos;est envolée avec le traîneau.</p>
                <Link href="/" className={cn(buttonVariants(), GOLD_BTN)}>Retour à l&apos;accueil</Link>
            </main>
            <Footer />
        </div>
    );
}
