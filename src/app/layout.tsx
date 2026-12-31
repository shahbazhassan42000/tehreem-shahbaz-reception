import type { Metadata, Viewport } from "next";
import { Amiri, Bellefair, Charm } from "next/font/google";
import { invite } from "@/lib/invite";
import "./globals.css";

const script = Charm({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const text = Bellefair({ weight: "400", subsets: ["latin"], variable: "--font-text" });
const arabic = Amiri({ weight: "400", subsets: ["arabic"], variable: "--font-arabic" });

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = `The walima of ${invite.groom.name} & ${invite.bride.name}`;
const description = `${invite.weekday}, ${invite.date} at 5 pm. ${invite.venue.name}, Lahore.`;

export const metadata: Metadata = {
  metadataBase: new URL(site ? `https://${site}` : "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f3c9b4", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${text.variable} ${arabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
