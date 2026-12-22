import { Suspense } from "react";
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

export default function RootLayout({ children }) {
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
