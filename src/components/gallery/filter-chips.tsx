"use client";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export function FilterChips({
    label,
    options,
    value,
    onChange,
}: {
    label: string;
    options: { value: string; label: string }[];
    value: string;
    onChange: (v: string) => void;
}) {
    return (
        <div className="flex flex-wrap items-center gap-2">
            <span className="w-20 text-xs font-medium uppercase tracking-wider text-slate-400">
                {label}
            </span>
            {options.map((o) => {
                const active = value === o.value;
                return (
                    <button
                        key={o.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChange(o.value)}
                        className={cn(
                            "group inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-all duration-200",
                            active
                                ? "border-gold-400 bg-gold-500/20 text-gold-200 shadow-[0_0_12px_-2px_rgba(230,180,34,0.5)]"
                                : "border-white/10 text-slate-300 hover:border-gold-400/40 hover:bg-white/5",
                        )}
                    >
                        {active && <Check className="size-3.5" />}
                        {o.label}
                    </button>
                );
            })}
        </div>
    );
}