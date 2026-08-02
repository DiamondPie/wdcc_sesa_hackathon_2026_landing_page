import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/*
 * Display face: an engraved, slightly wonky old-advertising serif — the
 * memory-palace lineage read through a scientific-instrument catalogue.
 * Variable on purpose: `opsz` keeps the stems from thinning out at the small
 * display sizes (logo, footer, accordion) that a single-weight Didone loses
 * on a near-black field, and `wght` gives hierarchy without a size jump.
 */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["WONK", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Memloc — The Offline AR Memory Palace for Spatial Note-Taking",
    template: "%s | Memloc",
  },
  description:
    "Memloc anchors your notes, PDFs and screenshots to real places in your room using offline augmented reality. No feed, no algorithm, no internet — just spatial memory that makes knowledge easier to retrieve.",
  keywords: [
    "offline AR notes",
    "AR memory palace",
    "spatial note-taking",
    "method of loci app",
    "distraction-free study app",
    "augmented reality productivity",
    "spatial memory anchors",
    "digital declutter",
  ],
  authors: [{ name: "Memloc" }],
  category: "productivity",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Memloc",
    title: "Memloc — Your world becomes your memory palace",
    description:
      "An offline augmented-reality spatial note-taking system. Place your documents in real space, walk to them, remember them.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Memloc — Your world becomes your memory palace",
    description:
      "Offline AR spatial note-taking. No feed. No algorithm. Just you, your camera, and your data.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-bone">
        {children}
      </body>
    </html>
  );
}
