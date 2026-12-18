import { Suspense } from "react";
import { CreationWizard } from "@/components/creation/creation-wizard";

export const metadata = { title: "Créer une carte — FestiWish" };

type SP = Promise<Record<string, string | string[] | undefined>>;

async function Wizard({ searchParams }: { searchParams: SP }) {
    const sp = await searchParams;
    const one = (k: string) => (Array.isArray(sp[k]) ? sp[k]![0] : (sp[k] as string | undefined));
    const ev = one("event");
    return (
        <CreationWizard
            init={{
                template: one("template"),
                draft: one("draft"),
                from: one("from"),
                blank: one("blank") === "1",
                event: ev === "noel" || ev === "nouvel-an" ? ev : undefined,
            }}
        />
    );
}

export default function CreationPage({ searchParams }: { searchParams: SP }) {
    return (
        <div className="mx-auto max-w-3xl px-4 py-10">
            <Suspense fallback={<p className="py-20 text-center text-lg text-slate-400">Chargement…</p>}>
                <Wizard searchParams={searchParams} />
            </Suspense>
        </div>
    );
}
