import { Suspense } from "react";
import { UniversTabs } from "@/components/univers/univers-tabs";

export const metadata = { title: "Mon univers — FestiWish" };

type SP = Promise<{ tab?: string }>;

async function Tabs({ searchParams }: { searchParams: SP }) {
    const { tab } = await searchParams;
    return <UniversTabs defaultTab={tab ?? "creations"} />;
}

export default function UniversPage({ searchParams }: { searchParams: SP }) {
    return (
        <div className="mx-auto max-w-6xl px-4 py-12">
            <h1 className="mb-8 font-display text-4xl text-gold sm:text-5xl">Mon univers</h1>
            <Suspense fallback={<p className="text-lg text-slate-400">Chargement…</p>}>
                <Tabs searchParams={searchParams} />
            </Suspense>
        </div>
    );
}
