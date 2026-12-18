import { Baby, Briefcase, Church, Handshake, Heart, Laugh, Rocket, Users, Wine, Tag, type LucideIcon } from "lucide-react";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
    heart: Heart,
    users: Users,
    handshake: Handshake,
    baby: Baby,
    church: Church,
    laugh: Laugh,
    rocket: Rocket,
    wine: Wine,
    briefcase: Briefcase,
};

export function CategoryIcon({ name, className }: { name?: string; className?: string }) {
    const Icon = (name && ICONS[name]) || Tag;
    return <Icon aria-hidden className={cn("size-5 shrink-0", className)} />;
}

/** Icône + libellé d'une catégorie (à partir de son identifiant). */
export function CategoryLabel({ id, className }: { id: string; className?: string }) {
    const c = categories.find((x) => x.id === id);
    if (!c) return null;
    return (
        <span className={cn("inline-flex items-center gap-1.5", className)}>
            <CategoryIcon name={c.icon} />
            {c.label}
        </span>
    );
}
