import { notFound } from "next/navigation";
import { TemplateDetail } from "@/components/gallery/template-detail";
import { getTemplate, templates } from "@/lib/data";

export function generateStaticParams() {
    return templates.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const t = getTemplate(id);
    return { title: t ? `${t.title} — FestiWish` : "Modèle introuvable" };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const t = getTemplate(id);
    if (!t) notFound();
    return <TemplateDetail template={t} />;
}