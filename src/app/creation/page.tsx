import { CreationWizard } from "@/components/creation/creation-wizard";

export const metadata = { title: "Créer une carte — FestiWish" };

export default async function CreationPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
    const sp = await searchParams;
    const one = (k: string) => (Array.isArray(sp[k]) ? sp[k]![0] : (sp[k] as string | undefined));
    const ev = one("event");
    return (
        <div className="mx-auto max-w-3xl px-4 py-10">
            <CreationWizard
                init={{
                    template: one("template"),
                    draft: one("draft"),
                    from: one("from"),
                    blank: one("blank") === "1",
                    event: ev === "noel" || ev === "nouvel-an" ? ev : undefined,
                }}
            />
        </div>
    );
}