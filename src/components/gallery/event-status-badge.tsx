"use client";
import { Badge } from "@/components/ui/badge";
import { useCreationOpen } from "@/hooks/use-event-open";
import { CheckCircle2, Lock } from "lucide-react";
import type { EventId } from "@/types";

export function EventStatusBadge({ event }: { event: EventId }) {
    const open = useCreationOpen(event);
    if (open === null) return null;

    return open ? (
        <Badge className="border-noel-green/30 bg-noel-green/15 text-noel-green">
            <CheckCircle2 className="mr-1.5 size-3.5" />
            Création ouverte
        </Badge>
    ) : (
        <Badge variant="outline" className="border-slate-500/30 text-slate-300">
            <Lock className="mr-1.5 size-3.5" />
            Exploration seulement
        </Badge>
    );
}