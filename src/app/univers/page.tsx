import { UniversTabs } from "@/components/univers/univers-tabs";

export const metadata = { title: "Mon univers — FestiWish" };

export default async function UniversPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
    const { tab } = await searchParams;
    return (
        <div className="mx-auto max-w-6xl px-4 py-12">
            <h1 className="mb-8 font-display text-4xl text-gold">Mon univers</h1>
            <UniversTabs defaultTab={tab ?? "creations"} />
        </div>
    );
}