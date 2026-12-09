import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — Wedding & Candid Photography in Coimbatore`;

export default function OpenGraphImage() {
  const ratingText = `${site.rating.value.toFixed(1)} on Google · ${site.rating.count} reviews`;
  const subtitleText = `Wedding, candid & commercial photography & films in Saibaba Colony, Coimbatore — crafted personally by ${site.owner} & team.`;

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
            "linear-gradient(135deg, #0B0F17 0%, #0C1932 55%, #1F3E73 100%)",
          color: "#F5F2EB",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "48px",
                height: "6px",
                borderRadius: "999px",
                background: "linear-gradient(90deg, #1A5FCC 0%, #35E7FD 100%)",
              }}
            />
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "20px",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#25A4F0",
                fontWeight: 600,
              }}
            >
              {site.name}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(37, 164, 240, 0.35)",
              background: "rgba(12, 25, 50, 0.6)",
              fontFamily: "sans-serif",
              fontSize: "18px",
              color: "#F5F2EB",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#C6A25E">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span>{ratingText}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "72px",
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              color: "#FAF8F5",
              maxWidth: "920px",
            }}
          >
            Framing Moments That Outlive Time.
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "sans-serif",
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#CBD5E1",
              maxWidth: "820px",
            }}
          >
            {subtitleText}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(198, 162, 94, 0.35)",
            paddingTop: "24px",
            fontFamily: "sans-serif",
            fontSize: "20px",
            color: "#94A3B8",
          }}
        >
          <span>Saibaba Colony · K. K. Pudur · Coimbatore</span>
          <span style={{ color: "#35E7FD" }}>{site.phones[0]}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
