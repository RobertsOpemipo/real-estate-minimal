import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Aethelgard | Architectural Sanctuaries & Estates";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F6F2",
          padding: "64px 80px",
          border: "16px solid #EFECE6",
        }}
      >
        {/* Header Tag */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span
            style={{
              fontSize: 16,
              textTransform: "uppercase",
              letterSpacing: "0.3em",
              color: "#6E6D6B",
            }}
          >
            Aethelgard Architecture & Estates
          </span>
          <span
            style={{
              fontSize: 14,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "#222326",
            }}
          >
            Edition 2026
          </span>
        </div>

        {/* Center Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h1
            style={{
              fontSize: 72,
              fontWeight: 400,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#222326",
              margin: 0,
            }}
          >
            Purity In Form
          </h1>
          <p
            style={{
              fontSize: 22,
              color: "#6E6D6B",
              maxWidth: 700,
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            Sculpted concrete, white oak joinery, and monolithic sanctuaries in dialogue with the Baltic horizon.
          </p>
        </div>

        {/* Footer Meta */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #D8D3CA",
            paddingTop: 24,
          }}
        >
          <span style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: "0.2em", color: "#6E6D6B" }}>
            Stockholm &bull; London
          </span>
          <span style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: "0.2em", color: "#222326" }}>
            Confidential Inquiries Open
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}