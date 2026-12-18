import { ImageResponse } from "next/og";

export const alt = "FestiWish — Cartes de vœux Noël & Nouvel An";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "radial-gradient(circle at 50% 35%, #16265e 0%, #0a1230 55%, #050a1a 100%)", color: "#f7e3a1", fontFamily: "serif" }}>
                <div style={{ display: "flex", fontSize: 130 }}>FestiWish</div>
                <div style={{ display: "flex", marginTop: 20, fontSize: 40, color: "#cbd5e1" }}>Cartes de vœux animées · Noël & Nouvel An</div>
            </div>
        ),
        size,
    );
}
