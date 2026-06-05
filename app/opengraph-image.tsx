import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// Next.js renders this JSX to a PNG. Served at /opengraph-image and
// auto-referenced as the OG / Twitter card.

export const runtime = "nodejs";

export const alt =
  "Emerald City Automation — The data is yours. The advantage is built.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpengraphImage() {
  // Load Fraunces variable fonts bundled in /app/fonts via Node fs.
  // Works at both build-time prerender and request-time. No external
  // fetch — no chance of an upstream CDN failing.
  const fontsDir = path.join(process.cwd(), "app", "fonts");
  const [fraunces, frauncesItalic] = await Promise.all([
    readFile(path.join(fontsDir, "Fraunces.ttf")),
    readFile(path.join(fontsDir, "Fraunces-Italic.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#f4f1ea",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          fontFamily: "Fraunces",
        }}
      >
        {/* Top eyebrow row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            fontSize: 20,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#2b3a33",
          }}
        >
          <span>Skokie, IL · Est. 2022</span>
          <span
            style={{
              flex: 1,
              height: 1,
              backgroundColor: "rgba(14,31,24,0.2)",
              display: "flex",
            }}
          />
          <span style={{ color: "#0f5132" }}>§ 01</span>
        </div>

        {/* Headline — locked to two lines, tight kerning */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 108,
            lineHeight: 0.98,
            letterSpacing: "-0.035em",
            color: "#0e1f18",
          }}
        >
          <div style={{ display: "flex", whiteSpace: "nowrap" }}>
            The data is yours.
          </div>
          <div
            style={{
              display: "flex",
              whiteSpace: "nowrap",
              alignItems: "baseline",
              marginTop: 4,
            }}
          >
            <span>The advantage is</span>
            <span
              style={{
                fontStyle: "italic",
                color: "#0f5132",
                marginLeft: 16,
                borderBottom: "5px solid #b08d57",
                paddingBottom: 2,
              }}
            >
              built.
            </span>
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#2b3a33",
            borderTop: "1px solid rgba(14,31,24,0.2)",
            paddingTop: 20,
          }}
        >
          <span style={{ color: "#0e1f18" }}>Emerald City Automation</span>
          <span>emeraldcityautomation.com</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Fraunces",
          data: fraunces,
          style: "normal",
          weight: 400,
        },
        {
          name: "Fraunces",
          data: frauncesItalic,
          style: "italic",
          weight: 400,
        },
      ],
    }
  );
}
