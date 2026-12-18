import Link from "next/link";
import { CategoryIcon } from "@/components/shared/category-icon";
import { categories } from "@/lib/data";

export function CategoriesStrip() {
    return (
        <section className="mx-auto max-w-5xl px-4 pb-20">
            <h2 className="mb-6 text-center font-display text-3xl text-gold sm:text-4xl">Pour chaque personne qui compte</h2>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
                {categories.map((c) => (
                    <Link
                        key={c.id}
                        href="/explorer"
                        className="glass group flex flex-col items-center gap-2 rounded-2xl p-3 text-center transition hover:-translate-y-1 hover:border-gold-400/40"
                    >
                        <span className="grid size-12 place-items-center rounded-xl bg-gold-500/15 text-gold-300 transition group-hover:scale-110"><CategoryIcon name={c.icon} className="size-6" /></span>
                        <span className="text-sm text-slate-200">{c.label}</span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
