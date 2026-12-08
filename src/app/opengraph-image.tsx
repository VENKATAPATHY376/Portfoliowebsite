import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Venkatapathy S — Software Engineer";
export const size = {
  width: 1200,
  height: 630
};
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
          background: "#f1f1ee",
          color: "#0a0a0a",
          padding: "72px",
          fontFamily: "sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase"
          }}
        >
          <span style={{ color: "#e10600" }}>PORTFOLIO / 2026</span>
          <span style={{ color: "#5c5c59" }}>CHENNAI, INDIA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
              textTransform: "uppercase"
            }}
          >
            VENKATAPATHY S.
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              color: "#e10600"
            }}
          >
            SOFTWARE ENGINEER
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "6px solid #0a0a0a",
            paddingTop: 24,
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase"
          }}
        >
          <span>FULL-STACK · AI/ML</span>
          <span>venkatapathy.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
