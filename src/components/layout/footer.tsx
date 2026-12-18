import Link from "next/link";
import { Sparkles, Heart, Snowflake } from "lucide-react";

const columns = [
    {
        title: "Explorer",
        links: [
            { href: "/noel", label: "Noël" },
            { href: "/nouvel-an", label: "Nouvel An" },
            { href: "/explorer", label: "Tous les modèles" },
        ],
    },
    {
        title: "Créer",
        links: [
            { href: "/creation", label: "Nouvelle carte" },
            { href: "/reception", label: "Recevoir une carte" },
            { href: "/univers", label: "Mon univers" },
        ],
    },
];

export function Footer() {
    return (
        <footer className="mt-16 border-t border-white/5 bg-night-950/40">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
                {/* Marque */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2 font-display text-xl text-gold-soft">
                        <span className="grid size-9 place-items-center rounded-lg bg-linear-to-br from-gold-300 to-gold-500 text-night-950">
                            <Sparkles className="size-5" />
                        </span>
                        FestiWish
                    </div>
                    <p className="max-w-xs text-base text-slate-300">
                        Des attentions qui restent. Crée, personnalise et partage tes vœux
                        pour Noël et le Nouvel An.
                    </p>
                    <p className="flex items-center gap-1.5 text-sm text-slate-400">
                        <Snowflake className="size-5" />
                        Fait avec amour pour les fêtes
                    </p>
                </div>

                {/* Colonnes */}
                {columns.map((col) => (
                    <div key={col.title}>
                        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold-300">
                            {col.title}
                        </h3>
                        <ul className="space-y-2.5 text-base">
                            {col.links.map((l) => (
                                <li key={l.href}>
                                    <Link
                                        href={l.href}
                                        className="text-slate-300 transition-colors hover:text-gold-200"
                                    >
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="border-t border-white/5 py-5 text-center text-sm text-slate-400">
                © FestiWish · Fait avec{" "}
                <Heart className="inline size-4 fill-noel-red text-noel-red" /> pour les fêtes · Photos : <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-gold-200 hover:underline">Unsplash</a>
            </div>
        </footer>
    );
}