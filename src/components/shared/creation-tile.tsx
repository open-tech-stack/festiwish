import { Badge } from "@/components/ui/badge";
import { CardImage } from "@/components/shared/card-image";
import { getEvent } from "@/lib/data";
import type { Creation } from "@/types";

export function CreationTile({ creation, title, subtitle, children }: { creation: Creation; title: string; subtitle: string; children: React.ReactNode }) {
    return (
        <article className="glass flex gap-4 rounded-2xl p-3 sm:p-4">
            <CardImage image={creation.image} event={creation.event} alt="" className="size-24 shrink-0 rounded-xl sm:size-28" />
            <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg text-white">{title}</p>
                <p className="text-sm text-slate-300">{subtitle}</p>
                <Badge variant="outline" className="mt-1">{getEvent(creation.event).label}</Badge>
                <div className="mt-3 flex flex-wrap gap-1.5">{children}</div>
            </div>
        </article>
    );
}