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
            "radial-gradient(ellipse 70% 60% at 100% 0%, #85ced1 0%, rgba(133,206,209,0.35) 38%, rgba(240,238,233,0) 70%), #f0eee9",
          color: "#102226",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "#0c4f54",
              color: "#f0eee9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            P
          </div>
          <div style={{ fontSize: 28, color: "#4d6669", fontWeight: 600 }}>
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
          <div style={{ fontSize: 36, color: "#4d6669", fontWeight: 500 }}>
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
                background: "#85ced1",
                color: "#08383c",
                fontSize: 24,
                fontWeight: 650,
                boxShadow: "0 8px 20px rgba(12,110,116,0.22)",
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
