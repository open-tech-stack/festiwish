"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Sparkles,
    Snowflake,
    PartyPopper,
    Compass,
    Inbox,
    Heart,
    Plus,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";

const links = [
    { href: "/noel", label: "Noël", icon: Snowflake },
    { href: "/nouvel-an", label: "Nouvel An", icon: PartyPopper },
    { href: "/explorer", label: "Explorer", icon: Compass },
    { href: "/reception", label: "Recevoir", icon: Inbox },
    { href: "/univers", label: "Mon univers", icon: Heart },
];

export function Header() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-30 border-b border-gold-400/10 bg-night-950/70 backdrop-blur-xl">
            <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
                {/* Logo */}
                <Link
                    href="/"
                    className="group flex items-center gap-2 font-display text-xl text-gold-soft transition-opacity hover:opacity-90"
                >
                    <span className="relative grid size-8 place-items-center rounded-lg bg-linear-to-br from-gold-300 to-gold-500 text-night-950 shadow-[0_0_16px_-2px_rgba(230,180,34,0.6)] transition-transform group-hover:scale-105">
                        <Sparkles className="size-4" />
                    </span>
                    FestiWish
                </Link>

                {/* Liens */}
                <ul className="flex flex-wrap items-center gap-1 text-sm">
                    {links.map(({ href, label, icon: Icon }) => {
                        const active = pathname === href || pathname.startsWith(href + "/");
                        return (
                            <li key={href}>
                                <Link
                                    href={href}
                                    className={cn(
                                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-all duration-200",
                                        active
                                            ? "bg-gold-500/15 text-gold-200"
                                            : "text-slate-200 hover:bg-white/5 hover:text-gold-300",
                                    )}
                                >
                                    <Icon className="size-3.5" />
                                    <span className="hidden sm:inline">{label}</span>
                                </Link>
                            </li>
                        );
                    })}

                    {/* CTA */}
                    <li>
                        <Link
                            href="/creation"
                            className={cn(buttonVariants({ size: "sm" }), GOLD_BTN, "ml-1 gap-1.5")}
                        >
                            <Plus className="size-3.5" />
                            Créer
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}