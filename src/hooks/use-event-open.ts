"use client";
import { useEffect, useState } from "react";
import { isCreationOpen } from "@/features/events/period";
import { events } from "@/lib/data";
import type { EventId } from "@/types";

export function useCreationOpen(event: EventId | null): boolean | null {
    const [open, setOpen] = useState<boolean | null>(null);
    useEffect(() => {
        setOpen(event ? isCreationOpen(event) : null);
    }, [event]);
    return open;
}

export function useOpenEvents(): EventId[] | null {
    const [open, setOpen] = useState<EventId[] | null>(null);
    useEffect(() => {
        setOpen(events.map((e) => e.id).filter((id) => isCreationOpen(id)));
    }, []);
    return open;
}