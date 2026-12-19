import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#16265e,#050a1a)", color: "#f7e3a1", fontSize: 70, fontWeight: 700, letterSpacing: 2, fontFamily: "serif", border: "6px solid #e6b422" }}>
                FTW
            </div>
        ),
        size,
    );
}
