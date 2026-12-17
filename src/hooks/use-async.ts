"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { storageErrorMessage } from "@/lib/storage/errors";

export function useAsync<T>(loader: () => Promise<T>) {
    const loaderRef = useRef(loader);
    useEffect(() => {
        loaderRef.current = loader;
    });
    const [state, setState] = useState<{ data: T | null; loading: boolean; error: string | null }>({
        data: null,
        loading: true,
        error: null,
    });
    const [tick, setTick] = useState(0);

    useEffect(() => {
        let alive = true;
        loaderRef
            .current()
            .then((data) => {
                if (alive) setState({ data, loading: false, error: null });
            })
            .catch((e) => {
                if (alive) setState({ data: null, loading: false, error: storageErrorMessage(e) });
            });
        return () => {
            alive = false;
        };
    }, [tick]);

    const reload = useCallback(() => setTick((t) => t + 1), []);
    return { ...state, reload };
}