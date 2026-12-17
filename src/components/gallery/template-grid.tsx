import { TemplateCard } from "@/components/gallery/template-card";
import type { Template } from "@/types";

export function TemplateGrid({ list, empty = "Aucun modèle ne correspond à ta recherche." }: { list: Template[]; empty?: string }) {
    if (list.length === 0) return <p className="glass rounded-2xl p-10 text-center text-slate-300">{empty}</p>;
    return (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((t) => (
                <TemplateCard key={t.id} template={t} />
            ))}
        </div>
    );
}