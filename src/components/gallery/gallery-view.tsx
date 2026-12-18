"use client";
import { CategoryLabel } from "@/components/shared/category-icon";
import { useMemo, useState } from "react";
import { SlidersHorizontal, Sparkles } from "lucide-react";
import { FilterChips } from "@/components/gallery/filter-chips";
import { SearchBar } from "@/components/gallery/search-bar";
import { SurpriseButton } from "@/components/gallery/surprise-button";
import { TemplateGrid } from "@/components/gallery/template-grid";
import { events, categoriesFor, styleLabel, templates, templatesFor } from "@/lib/data";
import { filterTemplates } from "@/features/templates/filter";
import type { EventId } from "@/types";

export function GalleryView({ event }: { event?: EventId }) {
    const [ev, setEv] = useState("");
    const [q, setQ] = useState("");
    const [category, setCategory] = useState("");
    const [style, setStyle] = useState("");
    const [kind, setKind] = useState("");

    const active = event ?? ((ev as EventId) || undefined);
    const styles = Array.from(
        new Set(templatesFor(active).map((t) => t.style).filter((s): s is string => !!s)),
    );
    const list = useMemo(
        () => filterTemplates(templates, { event: active, category, style, kind, q }),
        [active, category, style, kind, q],
    );

    const changeEvent = (v: string) => {
        setEv(v);
        setCategory("");
        setStyle("");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row">
                <SearchBar value={q} onChange={setQ} />
                <SurpriseButton event={active} />
            </div>

            <div className="glass-strong space-y-4 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                    <SlidersHorizontal className="size-4" />
                    Affiner la sélection
                </div>

                {!event && (
                    <FilterChips
                        label="Événement"
                        value={ev}
                        onChange={changeEvent}
                        options={[
                            { value: "", label: "Tous" },
                            ...events.map((e) => ({ value: e.id, label: e.label })),
                        ]}
                    />
                )}
                <FilterChips
                    label="Catégorie"
                    value={category}
                    onChange={setCategory}
                    options={[
                        { value: "", label: "Toutes" },
                        ...categoriesFor(active).map((c) => ({
                            value: c.id,
                            label: <CategoryLabel id={c.id} />,
                        })),
                    ]}
                />
                <FilterChips
                    label="Style"
                    value={style}
                    onChange={setStyle}
                    options={[
                        { value: "", label: "Tous" },
                        ...styles.map((s) => ({ value: s, label: styleLabel(s) })),
                    ]}
                />
                <FilterChips
                    label="Type"
                    value={kind}
                    onChange={setKind}
                    options={[
                        { value: "", label: "Tous" },
                        { value: "voeu", label: "Vœux" },
                        { value: "poeme", label: "Poèmes" },
                    ]}
                />
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-400" aria-live="polite">
                <Sparkles className="size-5 text-gold-400" />
                <span>
                    <strong className="text-gold-300">{list.length}</strong> modèle
                    {list.length > 1 ? "s" : ""}
                </span>
            </div>

            <TemplateGrid list={list} />
        </div>
    );
}