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
            "radial-gradient(ellipse 70% 60% at 0% 0%, #e3eef8 0%, rgba(227,238,248,0.6) 30%, rgba(255,255,255,0) 65%), radial-gradient(ellipse 60% 55% at 100% 100%, #f6e8e2 0%, rgba(246,232,226,0.55) 30%, rgba(255,255,255,0) 65%), #ffffff",
          color: "#1b1d24",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "#1b1d24",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            P
          </div>
          <div style={{ fontSize: 28, color: "#62677a", fontWeight: 600 }}>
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
          <div style={{ fontSize: 36, color: "#62677a", fontWeight: 500 }}>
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
                background: "#fff27d",
                color: "#1a1a1a",
                fontSize: 24,
                fontWeight: 650,
                boxShadow: "0 8px 20px rgba(184,161,0,0.25)",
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
