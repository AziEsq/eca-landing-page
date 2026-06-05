import { ImageResponse } from "next/og";

// Next.js renders this JSX to a PNG at request time. The result is served
// at /opengraph-image and referenced automatically as the OG / Twitter card.

export const runtime = "edge";

export const alt =
  "Emerald City Automation — The data is yours. The advantage is built.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Fetch a Google Font subset (only the glyphs we use) as TTF for Satori.
// Google serves TTF when the User-Agent is recognized as a desktop browser.
async function loadGoogleFont(
  family: string,
  text: string,
  italic = false
): Promise<ArrayBuffer> {
  const familyParam = italic
    ? `${family}:ital@1`
    : family;
  const url = `https://fonts.googleapis.com/css2?family=${familyParam}&text=${encodeURIComponent(
    text
  )}`;
  const css = await (
    await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    })
  ).text();
  const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!match) {
    throw new Error(`Could not parse Google Fonts CSS for ${family}`);
  }
  const fontResp = await fetch(match[1]);
  return await fontResp.arrayBuffer();
}

export default async function OpengraphImage() {
  // Subset text — only the glyphs we render
  const regularText =
    "The data is yours. The advantage is . § 01 Skokie, IL · Est. 2022 Emerald City Automation emeraldcityautomation.com";
  const italicText = "built.";

  const [fraunces, frauncesItalic] = await Promise.all([
    loadGoogleFont("Fraunces", regularText, false),
    loadGoogleFont("Fraunces", italicText, true),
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
          padding: "72px 80px",
          fontFamily: "Fraunces",
        }}
      >
        {/* Top eyebrow row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            fontSize: 22,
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

        {/* Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 128,
            lineHeight: 0.95,
            letterSpacing: "-0.025em",
            color: "#0e1f18",
          }}
        >
          <div style={{ display: "flex" }}>The data is yours.</div>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span>The advantage is</span>
            <span
              style={{
                fontStyle: "italic",
                color: "#0f5132",
                marginLeft: 24,
                borderBottom: "4px solid #b08d57",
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
            fontSize: 22,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#2b3a33",
            borderTop: "1px solid rgba(14,31,24,0.2)",
            paddingTop: 24,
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
