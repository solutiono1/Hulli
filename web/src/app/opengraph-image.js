import { ImageResponse } from "next/og";

export const alt =
  "Hulli: turn stablecoin into spendable money, for students, on Base";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SPIRAL_PATH =
  "M50.00,44.00 L50.91,43.63 L51.92,43.41 L53.00,43.35 L54.14,43.47 L55.30,43.79 L56.45,44.31 L57.55,45.04 L58.57,45.97 L59.46,47.09 L60.21,48.38 L60.77,49.83 L61.11,51.40 L61.22,53.07 L61.07,54.79 L60.66,56.53 L59.97,58.24 L59.00,59.89 L57.76,61.41 L56.26,62.78 L54.53,63.95 L52.60,64.88 L50.49,65.53 L48.25,65.87 L45.92,65.88 L43.56,65.55 L41.21,64.86 L38.93,63.81 L36.78,62.41 L34.81,60.68 L33.07,58.63 L31.61,56.29 L30.49,53.72 L29.72,50.96 L29.36,48.05 L29.42,45.06 L29.92,42.05 L30.86,39.08 L32.25,36.23 L34.06,33.55 L36.29,31.12 L38.88,29.00 L41.80,27.23 L45.00,25.88 L48.43,24.98 L52.00,24.58 L55.66,24.69 L59.32,25.34 L62.91,26.51 L66.35,28.22 L69.56,30.44 L72.47,33.13 L75.00,36.25 L77.10,39.76 L78.69,43.59 L79.74,47.66 L80.21,51.90 L80.06,56.23 L79.29,60.55 L77.90,64.77 L75.89,68.81";

/* This is the same mark and dark card treatment already shipped as the
   app's favicon (web/src/app/icon.svg) and sidebar mark, from the
   brand-logo branch. Kept identical on purpose so the link preview and the
   app itself read as the same brand, not two different logos. */
async function loadGoogleFont(family, weight) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(
      "Hulli Turn stablecoin into spendable money Base Sepolia NGN KES UGX TZS"
    )}`,
    { cache: "force-cache" }
  ).then((res) => res.text());
  const match = css.match(/src: url\(([^)]+)\) format\('(opentype|truetype)'\)/);
  if (!match) throw new Error(`Could not load font: ${family}`);
  return fetch(match[1], { cache: "force-cache" }).then((res) => res.arrayBuffer());
}

export default async function Image() {
  const [frauncesSemibold, interMedium] = await Promise.all([
    loadGoogleFont("Fraunces", 600),
    loadGoogleFont("Inter", 500),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#120F0C",
          padding: "72px 80px",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <svg width="34" height="34" viewBox="0 0 100 100" fill="none">
            <path
              d={SPIRAL_PATH}
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
          <span
            style={{
              fontFamily: "Fraunces",
              fontSize: 34,
              color: "#FDEFDA",
              fontWeight: 600,
            }}
          >
            Hulli
          </span>
        </div>

        <div
          style={{
            display: "flex",
            fontFamily: "Fraunces",
            fontWeight: 600,
            fontSize: 76,
            lineHeight: 1.12,
            color: "#FDEFDA",
            maxWidth: 920,
          }}
        >
          Turn stablecoin into spendable money
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              height: 6,
              width: 56,
              borderRadius: 3,
              backgroundColor: "#F7B96B",
            }}
          />
          <span style={{ fontSize: 22, color: "#DFAE72", letterSpacing: 1 }}>
            BASE SEPOLIA &nbsp;&middot;&nbsp; NGN &nbsp;KES &nbsp;UGX &nbsp;TZS
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: frauncesSemibold, weight: 600, style: "normal" },
        { name: "Inter", data: interMedium, weight: 500, style: "normal" },
      ],
    }
  );
}
