import { Suspense } from "react";
import { ReceptionScreen } from "@/components/reception/reception-screen";

export const metadata = { title: "Ta surprise — FestiWish" };

type SP = Promise<{ creation?: string; received?: string }>;

async function Screen({ searchParams }: { searchParams: SP }) {
    const { creation, received } = await searchParams;
    return <ReceptionScreen creationId={creation} receivedId={received} />;
}

export default function ReceptionPage({ searchParams }: { searchParams: SP }) {
    return (
        <Suspense fallback={<p className="py-20 text-center text-lg text-slate-400">Chargement…</p>}>
            <Screen searchParams={searchParams} />
        </Suspense>
    );
}
