import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site, img } from "@/lib/content";
import { businessSchema } from "@/lib/schema";
import "./globals.css";

/* Cormorant Garamond — local woff2, section headings (h2, h3) */
const serif = localFont({
  src: [
    { path: "./fonts/cormorant.woff2", style: "normal" },
    { path: "./fonts/cormorant-italic.woff2", style: "italic" },
  ],
  variable: "--font-serif",
  weight: "300 700",
  display: "swap",
});

/* Inter — local woff2, used as sans fallback while Jost loads from Google */
const sans = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: [
    "premium tattoo studio Pune",
    "tattoo studio in Pune",
    "best tattoo artist Pune",
    "black and grey realism tattoo Pune",
    "fine line tattoo Pune",
    "cover-up tattoo Pune",
    "body piercing Pune",
    "Koregaon Park tattoo",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  category: "Tattoo & Piercing Studio",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.title,
    title: site.title,
    description: site.description,
    images: [{ url: img.hero.src, width: 1200, height: 675, alt: img.hero.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [img.hero.src],
  },
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Pune",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${serif.variable}`}>
      <head>
        {/* Bodoni Moda (logo + hero h1) and Jost (body) — loaded from Google Fonts at runtime */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,600;0,6..96,700;1,6..96,400&family=Jost:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema()).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
