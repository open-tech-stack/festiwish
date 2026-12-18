import Link from "next/link";
import { Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";

export function FinalCta() {
    return (
        <section className="mx-auto max-w-4xl px-4 pb-24">
            <div className="glass rounded-3xl border-gold-400/25 p-8 text-center sm:p-12">
                <Sparkles className="animate-float mx-auto mb-4 size-12 text-gold-300" />
                <h2 className="font-display text-3xl text-white sm:text-4xl">Prêt à répandre la magie ?</h2>
                <p className="mx-auto mt-3 max-w-xl text-lg text-slate-300">Une carte unique en quelques minutes, sans compte.</p>
                <Link href="/creation" className={cn(buttonVariants({ size: "lg" }), GOLD_BTN, "mt-6")}>Créer ma carte</Link>
            </div>
        </section>
    );
}
