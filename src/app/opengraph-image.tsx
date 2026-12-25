import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = `${portfolio.name} — Software Engineer · FinTech · AI/ML`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(ellipse 70% 60% at 80% 0%, #7ee7ff 0%, rgba(126,231,255,0.28) 36%, rgba(245,248,252,0) 70%), #f5f8fc",
          color: "#07111f",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "#07111f",
              color: "#f5f8fc",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            P
          </div>
          <div style={{ fontSize: 28, color: "#4d5d78", fontWeight: 600 }}>
            parthpatva.com
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.02,
            }}
          >
            {portfolio.name}
          </div>
          <div style={{ fontSize: 36, color: "#4d5d78", fontWeight: 500 }}>
            Software Engineer · FinTech · AI/ML · Mumbai
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Spring Boot", "Angular", "Kafka", "Applied AI"].map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                background: "#07111f",
                color: "#f5f8fc",
                fontSize: 24,
                fontWeight: 650,
                boxShadow: "none",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
