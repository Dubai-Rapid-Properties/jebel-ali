import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { listing } from "@/content/listing";
import { site } from "@/content/site";
import { asset } from "@/content/asset";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-inter",
});

/** Absolute URLs — the site lives in a subfolder, so root-relative paths
 *  resolved against the origin alone would lose it. */
const pageUrl = `${site.url}/`;
const ogImageUrl = `${site.url}${listing.meta.ogImage}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: listing.meta.title,
  description: listing.meta.description,
  applicationName: site.brand,
  authors: [{ name: site.agent.name }],
  keywords: [
    "Palm Jebel Ali",
    "Frond A",
    "Wave Crest",
    "beach villa Dubai",
    "beachfront villa",
    "Beach Collection",
    "Nakheel",
    "5 bedroom villa Dubai",
    "Dubai Rapid Properties",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: pageUrl,
    siteName: site.brand,
    title: listing.meta.title,
    description: listing.meta.description,
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Wave Crest beach villa on Frond A of Palm Jebel Ali, seen from the beach.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: listing.meta.title,
    description: listing.meta.description,
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#2e2e2e",
  width: "device-width",
  initialScale: 1,
};

/** Structured data so the listing reads correctly to search engines. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SingleFamilyResidence",
  name: "Wave Crest · 5 Bedroom Beach Villa",
  description: listing.meta.description,
  numberOfBedrooms: 5,
  floorSize: { "@type": "QuantitativeValue", value: 8368, unitCode: "FTK" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Palm Jebel Ali, Frond A",
    addressRegion: "Dubai",
    addressCountry: "AE",
  },
  image: ogImageUrl,
  offers: {
    "@type": "Offer",
    price: 22600000,
    priceCurrency: "AED",
    availability: "https://schema.org/InStock",
    seller: {
      "@type": "RealEstateAgent",
      name: site.agent.name,
      worksFor: { "@type": "Organization", name: site.brand },
      areaServed: "Dubai",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        {/* Preload the hero at the width the device will actually use */}
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href={asset("/images/hero-beachfront-1200.webp")}
          imageSrcSet={[480, 768, 1200, 1920]
            .map((w) => `${asset(`/images/hero-beachfront-${w}.webp`)} ${w}w`)
            .join(", ")}
          imageSizes="100vw"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
