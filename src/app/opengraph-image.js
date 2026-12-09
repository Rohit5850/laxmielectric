import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — Electrician in Varanasi`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 15% 10%, #4a3508 0%, #06070b 55%)",
          color: "#f4f2ec",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 48 48">
            <polygon points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5" fill="none" stroke="#f5c044" strokeWidth="2.4" />
            <path d="M26.5 11 15.5 26.5h7.5L21 37l11.5-15.5H25l1.5-10.5Z" fill="#f5c044" />
          </svg>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Electrician in Varanasi</div>
          <div style={{ fontSize: 40, color: "#f5c044", marginTop: 18 }}>Ghar ki har wiring, ek call par.</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26, color: "#a7adbd" }}>
          <span>Online Booking</span><span>·</span><span>Fixed Rate</span><span>·</span><span>30 Din Guarantee</span><span>·</span><span>24x7</span>
        </div>
      </div>
    ),
    size
  );
}
