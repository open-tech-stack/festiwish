import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";

export function EmptyState({ text, href, cta }: { text: string; href?: string; cta?: string }) {
    return (
        <div className="glass rounded-2xl p-10 text-center">
            <p className="text-slate-300">{text}</p>
            {href && cta && (
                <Link href={href} className={cn(buttonVariants(), GOLD_BTN, "mt-5")}>{cta}</Link>
            )}
        </div>
    );
}