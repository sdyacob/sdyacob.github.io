import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at 80% 25%, rgba(56,189,248,0.22), transparent 45%), linear-gradient(135deg, #03050a 0%, #091022 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 20,
            letterSpacing: "0.24em",
            color: "#38bdf8",
          }}
        >
          <span>DENIS YACOB // INNOVATION UNIVERSE</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.03em" }}>
            DENIS YACOB
          </div>
          <div style={{ fontSize: 32, color: "#38bdf8", letterSpacing: "0.12em" }}>
            THINK BEYOND. BUILD BEYOND.
          </div>
          <div style={{ fontSize: 24, color: "#94a3b8", maxWidth: "850px" }}>
            Exploring Artificial Intelligence, Software Engineering,
            Infrastructure, and Entrepreneurship.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            color: "#64748b",
            borderTop: "1px solid rgba(148,163,184,0.2)",
            paddingTop: "24px",
          }}
        >
          <span>AI &amp; DATA SCIENCE · SOFTWARE · DEVOPS · RESEARCH</span>
          <span>ENGINEERING ARCHIVE</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
