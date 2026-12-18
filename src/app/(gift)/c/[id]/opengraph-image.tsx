import { ImageResponse } from "next/og";
import { ID_RE, readCard } from "@/lib/server/blob-store";

export const alt = "Une surprise FestiWish t'attend";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const card = ID_RE.test(id) ? await readCard(id) : null;
    const noel = card?.e !== "nouvel-an";
    const accent = noel ? "#e5484d" : "#6ea8ff";
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    background: "radial-gradient(circle at 50% 35%, #16265e 0%, #0a1230 55%, #050a1a 100%)", color: "white", fontFamily: "serif",
                }}
            >
                <div style={{ display: "flex", fontSize: 150, width: 260, height: 220, alignItems: "center", justifyContent: "center", borderRadius: 40, background: `linear-gradient(160deg, ${accent}, #1a1a3a)`, boxShadow: "0 0 120px rgba(242,207,102,0.5)" }}>
                    <svg width="150" height="150" viewBox="0 0 24 24" fill="none" stroke="#f7e3a1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="8" width="18" height="4" rx="1" />
                        <path d="M12 8v13" />
                        <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
                        <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
                    </svg>
                </div>
                <div style={{ display: "flex", marginTop: 36, fontSize: 70, color: "#f7e3a1" }}>
                    {card ? `Une surprise t'attend, ${card.f}` : "Une surprise t'attend"}
                </div>
                <div style={{ display: "flex", marginTop: 16, fontSize: 34, color: "#cbd5e1" }}>
                    {card ? `${card.s} t'a préparé une carte de vœux animée` : "Une carte de vœux animée"}
                </div>
                <div style={{ display: "flex", position: "absolute", bottom: 36, fontSize: 30, letterSpacing: 8, color: "#e6b422" }}>FESTIWISH</div>
            </div>
        ),
        size,
    );
}
