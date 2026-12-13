import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import "./globals.css";

const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  authors: [{ name: site.name, url: site.gitHub.href }],
  openGraph: { type: "website", title: site.title, description: site.description, locale: "en_US" },
};

export const viewport: Viewport = { themeColor: "#010817" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body>{children}</body>
    </html>
  );
}
