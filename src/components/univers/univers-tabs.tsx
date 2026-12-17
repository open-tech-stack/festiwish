"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MyCreations } from "@/components/univers/my-creations";
import { MyDrafts } from "@/components/univers/my-drafts";
import { MyFavorites } from "@/components/univers/my-favorites";
import { MyInfo } from "@/components/univers/my-info";
import { MyReceived } from "@/components/univers/my-received";
import { MyShares } from "@/components/univers/my-shares";

const TABS = [
    { value: "creations", label: "Mes créations", el: <MyCreations /> },
    { value: "recus", label: "Mes reçus", el: <MyReceived /> },
    { value: "favoris", label: "Mes favoris", el: <MyFavorites /> },
    { value: "brouillons", label: "Mes brouillons", el: <MyDrafts /> },
    { value: "partages", label: "Mes partages", el: <MyShares /> },
    { value: "infos", label: "Mes informations", el: <MyInfo /> },
];

export function UniversTabs({ defaultTab }: { defaultTab: string }) {
    const start = TABS.some((t) => t.value === defaultTab) ? defaultTab : "creations";
    return (
        <Tabs defaultValue={start}>
            <TabsList className="flex h-auto flex-wrap justify-start gap-1 bg-night-900/70">
                {TABS.map((t) => (
                    <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>
                ))}
            </TabsList>
            {TABS.map((t) => (
                <TabsContent key={t.value} value={t.value} className="mt-6">{t.el}</TabsContent>
            ))}
        </Tabs>
    );
}