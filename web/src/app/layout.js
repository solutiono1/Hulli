import { Suspense } from "react";
import { headers } from "next/headers";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import CookieNotice from "@/components/CookieNotice";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const DESCRIPTION =
  "Hulli turns stablecoin into spendable, bank-freeze-safe local currency for students, with proof of delivery for whoever sent it.";

export const metadata = {
  metadataBase: new URL("https://hulli-phi.vercel.app"),
  title: "Hulli",
  description: DESCRIPTION,
  openGraph: {
    title: "Hulli",
    description: DESCRIPTION,
    url: "https://hulli-phi.vercel.app",
    siteName: "Hulli",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hulli",
    description: DESCRIPTION,
  },
};

// The CSP nonce below is read fresh per request (middleware.js), which is
// the whole point of a nonce, so this layout can't produce a static shell.
// Setting this on the root layout opts the whole app out of that
// requirement in one place rather than page by page. See
// node_modules/next/dist/docs/app/api-reference/file-conventions/route-segment-config/instant.md.
export const instant = false;

export default async function RootLayout({ children }) {
  // Reading this is what makes Next.js apply the same nonce the CSP header
  // carries (set in middleware.js) to its own hydration scripts; nothing
  // else needs to reference the value directly. See middleware.js for why
  // this is a per-request nonce rather than a static next.config.mjs header.
  await headers();

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
        {/* CookieNotice reads the pathname, which is runtime-only data, so it
            needs its own Suspense boundary or every route fails to prerender. */}
        <Suspense fallback={null}>
          <CookieNotice />
        </Suspense>
      </body>
    </html>
  );
}
