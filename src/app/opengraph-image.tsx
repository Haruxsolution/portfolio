import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ARULRAJ.DEV — Digital Solutions Developer";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080D1A",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(40, 120, 255, 0.30), transparent 48%)",
          padding: "72px 80px",
          color: "#F5F8FF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                backgroundColor: "#111D33",
                border: "1px solid #213252",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 22,
                color: "#F5F8FF",
              }}
            >
              A<span style={{ color: "#2878FF" }}>.</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "0.04em" }}>
              ARULRAJ.DEV
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(0,194,255,0.35)",
              backgroundColor: "rgba(40,120,255,0.14)",
              color: "#7AD9FF",
              fontSize: 18,
              fontWeight: 500,
            }}
          >
            Digital Solutions Developer · India
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Building Digital Solutions for Ambitious Ideas.
          </div>
          <div style={{ fontSize: 25, lineHeight: 1.4, color: "#9BAAC2" }}>
            Modern websites, full-stack web applications, SaaS platforms, dashboards, APIs, and
            business-focused software built for global teams.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #213252",
            paddingTop: 28,
            fontSize: 20,
            color: "#9BAAC2",
          }}
        >
          <div style={{ display: "flex", gap: 28 }}>
            <span>Web Development</span>
            <span>Full-Stack Apps</span>
            <span>SaaS &amp; APIs</span>
            <span>Cloud &amp; DevOps</span>
          </div>
          <div style={{ color: "#F5F8FF", fontWeight: 600 }}>arulraj.dev</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
