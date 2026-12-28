import { ImageResponse } from "next/og";
export const alt = "Paluvadi Ram Sai Jeevan — AI & Data Science Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 85,
        background: "linear-gradient(135deg, #080b16, #21143b)",
        color: "#f4f2ff",
      }}
    >
      <div
        style={{
          display: "flex",
          color: "#b49aff",
          fontSize: 22,
          letterSpacing: 6,
          marginBottom: 36,
        }}
      >
        AI & DATA SCIENCE PORTFOLIO
      </div>
      <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>
        Turning data into
      </div>
      <div
        style={{
          fontSize: 68,
          fontWeight: 700,
          color: "#b49aff",
          lineHeight: 1.2,
        }}
      >
        meaningful intelligence.
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 27,
          marginTop: 52,
          color: "#bac0d3",
        }}
      >
        Paluvadi Ram Sai Jeevan
      </div>
    </div>,
    size,
  );
}
