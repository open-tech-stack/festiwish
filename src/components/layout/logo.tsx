import { cn } from "@/lib/utils";

/** Monogramme FTW (FestiWish) : lettres dorées sur médaillon bleu nuit, petite étoile en couronne. */
export function Logo({ className, withName = true }: { className?: string; withName?: boolean }) {
    return (
        <span className={cn("inline-flex items-center gap-3", className)}>
            <span
                aria-hidden
                className="animate-glow relative grid h-11 min-w-[3.4rem] place-items-center rounded-xl border border-gold-400/60 bg-linear-to-br from-night-800 to-night-950 px-2 shadow-[0_0_24px_-6px_rgba(242,207,102,0.7)]"
            >
                <svg viewBox="0 0 24 24" className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 fill-gold-300 drop-shadow-[0_0_6px_rgba(242,207,102,0.9)]">
                    <path d="M12 0l2.6 8.4L23 12l-8.4 3.6L12 24l-2.6-8.4L1 12l8.4-3.6z" />
                </svg>
                <span className="text-shimmer font-display text-[1.45rem] font-bold leading-none tracking-wider">FTW</span>
            </span>
            {withName && <span className="font-display text-2xl text-gold-soft">FestiWish</span>}
        </span>
    );
}
