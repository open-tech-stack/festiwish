"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Snowflake, PartyPopper, Compass, Inbox, Heart, Plus } from "lucide-react";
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
        <header className="sticky top-0 z-30 border-b border-gold-400/15 bg-night-950/75 backdrop-blur-xl">
            <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3">
                <Link
                    href="/"
                    className="group order-1 flex items-center gap-3 font-display text-2xl text-gold-soft transition-opacity hover:opacity-90"
                >
                    <span className="animate-glow relative grid size-11 place-items-center rounded-xl bg-linear-to-br from-gold-300 to-gold-500 text-night-950 transition-transform group-hover:scale-110 group-hover:rotate-6">
                        <Sparkles className="size-6" />
                    </span>
                    FestiWish
                </Link>

                <ul className="order-3 flex w-full items-center justify-between gap-1 text-base sm:order-2 sm:w-auto sm:justify-start sm:gap-1.5">
                    {links.map(({ href, label, icon: Icon }) => {
                        const active = pathname === href || pathname.startsWith(href + "/");
                        return (
                            <li key={href}>
                                <Link
                                    href={href}
                                    aria-label={label}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "inline-flex items-center gap-2 rounded-full px-3.5 py-2 transition-all duration-200 hover:-translate-y-0.5",
                                        active
                                            ? "bg-gold-500/20 text-gold-200"
                                            : "text-slate-200 hover:bg-white/10 hover:text-gold-300",
                                    )}
                                >
                                    <Icon className="size-6 sm:size-5" />
                                    <span className="hidden sm:inline">{label}</span>
                                </Link>
                            </li>
                        );
                    })}

                </ul>

                <Link href="/creation" className={cn(buttonVariants({ size: "default" }), GOLD_BTN, "order-2 sm:order-3")}>
                    <Plus className="size-5" />
                    Créer
                </Link>
            </nav>
        </header>
    );
}
