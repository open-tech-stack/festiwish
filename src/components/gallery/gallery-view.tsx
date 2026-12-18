"use client";
import { CategoryLabel } from "@/components/shared/category-icon";
import { useMemo, useState, useSyncExternalStore } from "react";
import { ChevronDown, SlidersHorizontal, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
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

    const isDesktop = useSyncExternalStore(
        (cb) => {
            const m = window.matchMedia("(min-width: 768px)");
            m.addEventListener("change", cb);
            return () => m.removeEventListener("change", cb);
        },
        () => window.matchMedia("(min-width: 768px)").matches,
        () => false,
    );
    const [userOpen, setUserOpen] = useState<boolean | null>(null);
    const filtersOpen = userOpen ?? isDesktop;
    const activeCount = [ev && !event ? ev : "", category, style, kind].filter(Boolean).length;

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

            <div className="glass-strong rounded-2xl">
                <button
                    type="button"
                    onClick={() => setUserOpen(!filtersOpen)}
                    aria-expanded={filtersOpen}
                    aria-controls="filters-panel"
                    className="flex w-full items-center gap-2 p-4 text-left text-sm font-semibold uppercase tracking-wider text-gold-300 sm:p-5"
                >
                    <SlidersHorizontal className="size-5" />
                    Affiner la sélection
                    {activeCount > 0 && <span className="grid size-6 place-items-center rounded-full bg-gold-500 text-xs text-night-950">{activeCount}</span>}
                    <ChevronDown className={cn("ml-auto size-5 transition-transform duration-300", filtersOpen && "rotate-180")} />
                </button>
                <div id="filters-panel" hidden={!filtersOpen} className="space-y-4 px-4 pb-5 sm:px-5">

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