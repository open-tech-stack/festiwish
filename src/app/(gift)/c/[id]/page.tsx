import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ReceptionScreen } from "@/components/reception/reception-screen";
import { ID_RE, isOpened, readCard } from "@/lib/server/blob-store";

type Params = Promise<{ id: string }>;

/** Aperçu WhatsApp / réseaux : on annonce une surprise sans en révéler le contenu. */
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { id } = await params;
    const card = ID_RE.test(id) ? await readCard(id) : null;
    if (!card) return { title: "Une surprise t'attend", robots: { index: false } };
    const title = `Une surprise t'attend, ${card.f}`;
    const description = `${card.s} t'a préparé une carte de vœux animée. Touche le cadeau pour la découvrir.`;
    return {
        title: { absolute: title },
        description,
        robots: { index: false, follow: false },
        openGraph: { title, description, type: "website", url: `/c/${id}` },
        twitter: { card: "summary_large_image", title, description },
    };
}

async function Shared({ params }: { params: Params }) {
    const { id } = await params;
    const card = ID_RE.test(id) ? await readCard(id) : null;
    if (!card) notFound();
    const opened = card.u ? await isOpened(id) : false;
    return <ReceptionScreen shared={card} shareId={card.u ? id : undefined} opened={opened} />;
}

export default function SharedCardPage({ params }: { params: Params }) {
    return (
        <Suspense fallback={<p className="py-20 text-center text-lg text-slate-400">Chargement…</p>}>
            <Shared params={params} />
        </Suspense>
    );
}
