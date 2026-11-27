import { ImageResponse } from "next/og";

export const alt = "Dafa Wahyu Ananta | Backend-Focused Software Engineer";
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
          background: "#f5f5f5",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "10px 18px",
            borderRadius: 999,
            background: "#e8e8e8",
            color: "#262626",
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: 1,
          }}
        >
          OPEN TO ROLES: FULLSTACK · DATA · ML
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 68,
            lineHeight: 1.05,
            fontWeight: 600,
            letterSpacing: -2,
            color: "#000000",
            maxWidth: 950,
          }}
        >
          Backend engineer at heart, full-stack by necessity.
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            fontSize: 26,
            color: "#404040",
          }}
        >
          <span style={{ fontWeight: 600, color: "#000000" }}>Dafa Wahyu Ananta</span>
          <span>Flutter · Laravel · Supabase · TensorFlow</span>
        </div>
      </div>
    ),
    size,
  );
}
