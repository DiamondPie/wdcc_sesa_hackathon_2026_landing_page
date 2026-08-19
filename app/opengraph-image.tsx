import { ImageResponse } from "next/og";

export const alt =
  "Memloc — your world becomes your memory palace. An offline AR memory palace for spatial note-taking.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#08090b";
const BONE = "#ede7dc";
const SIGNAL = "#ff5e1f";
const DIM = "#8e897f";

/**
 * Rendered by Satori, which supports flexbox and inline styles only — no
 * grid, no external CSS, no web fonts unless they are fetched at build time.
 * Kept to the default face deliberately so the build needs no network.
 */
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
          background: INK,
          padding: 72,
          position: "relative",
        }}
      >
        {/* Receding floor lines */}
        {[0, 1, 2, 3, 4].map((row) => (
          <div
            key={row}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 300 + row * row * 14 + row * 26,
              height: 1,
              background: "rgba(255,255,255,0.07)",
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 320,
            background:
              "radial-gradient(600px 260px at 50% 0%, rgba(255,94,31,0.22), rgba(8,9,11,0))",
          }}
        />

        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="34" height="37" viewBox="0 0 24 26" fill="none">
            <path
              d="M12 1.5 19.5 9.5 12 17.5 4.5 9.5 12 1.5Z"
              stroke={BONE}
              strokeWidth="1.4"
            />
            <circle cx="12" cy="9.5" r="2.6" fill={SIGNAL} />
            <path d="M12 17.5V24.5" stroke={BONE} strokeWidth="1.4" />
          </svg>
          <div style={{ display: "flex", fontSize: 34, color: BONE }}>
            Memloc
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 84,
              lineHeight: 1.05,
              color: BONE,
              letterSpacing: -2,
              maxWidth: 960,
            }}
          >
            Your world becomes your&nbsp;
            <span style={{ color: SIGNAL }}>memory palace.</span>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: DIM }}>
            Offline AR spatial note-taking. No feed, no algorithm, no internet.
          </div>
        </div>

        {/* Footer row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 21,
            color: DIM,
            letterSpacing: 3,
          }}
        >
          <div style={{ display: "flex" }}>WDCC × SESA 2026</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: 9,
                background: "#6fe0a8",
              }}
            />
            <div style={{ display: "flex" }}>OFFLINE BY DESIGN</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
