"use client";
import { useRouter } from "next/navigation";
import { Dices } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isEventActive } from "@/features/events/period";
import { events, templatesFor } from "@/lib/data";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";
import type { EventId } from "@/types";

export function SurpriseButton({ event }: { event?: EventId }) {
    const router = useRouter();
    const go = () => {
        const activeNow = events.map((e) => e.id).filter(isEventActive)[0];
        const pool = templatesFor(event ?? activeNow);
        const t = pool[Math.floor(Math.random() * pool.length)];
        if (t) router.push(`/explorer/${t.id}`);
    };
    return (
        <Button
            onClick={go}
            className={cn(
                GOLD_BTN,
                "shrink-0 transition-transform active:scale-95",
            )}
        >
            <Dices className="mr-2 size-4" /> Surprends-moi !
        </Button>
    );
}