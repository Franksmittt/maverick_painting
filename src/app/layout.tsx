import type { Metadata } from "next";
import { Partytown } from "@builder.io/partytown/react";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { organizationId, postalAddressSchema } from "@/lib/schema-helpers";
import { siteConfig } from "@/lib/seo";
import { GoogleTagManager } from "@/components/analytics/gtm-partytown"; // <--- NEW IMPORT

// FIX: Add 'display: swap' and EXPLICITLY set 'preload: true' for non-blocking optimization.
const inter = Inter({ subsets: ["latin"], display: "swap", preload: true });

const baseUrl = siteConfig.url.replace(/\/$/, "");
const defaultOgImage = `${baseUrl}/images/munyaka-midrand.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl), // Use normalized baseUrl for consistency
  applicationName: siteConfig.shortName,
  title: {
    default: `${siteConfig.name} | Gauteng Painting Contractors`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  category: "construction",
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: baseUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Gauteng Painting Contractors`,
    description: siteConfig.description,
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 628,
        alt: "Maverick Painting Contractors - Interior, exterior and industrial painting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@maverickpainting",
    title: `${siteConfig.name} | Gauteng Painting Contractors`,
    description: siteConfig.description,
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? {
          "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION,
        }
      : undefined,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": organizationId,
    name: siteConfig.name,
    url: baseUrl,
    legalName: siteConfig.legalName,
    slogan: siteConfig.slogan,
    description: siteConfig.description,
    image: defaultOgImage,
    email: siteConfig.email,
    telephone: siteConfig.phoneNumber,
    priceRange: siteConfig.priceRange,
    openingHours: siteConfig.openingHours,
    areaServed: siteConfig.serviceAreas.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    sameAs: [
      ...Object.values(siteConfig.social).filter(Boolean),
      siteConfig.googleMapsUrl,
    ],
    address: postalAddressSchema(),
    geo: siteConfig.address.latitude
      ? {
          "@type": "GeoCoordinates",
          latitude: siteConfig.address.latitude,
          longitude: siteConfig.address.longitude,
        }
      : undefined,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phoneNumber,
        contactType: "customer service",
        areaServed: "ZA",
        availableLanguage: ["English"],
      },
    ],
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Owner Supervised Painting, Stucco Finishes & Industrial Coatings",
    provider: { "@id": organizationId },
    areaServed: siteConfig.serviceAreas,
    serviceType: [
      "Interior & Exterior Painting",
      "Stucco & Decorative Wall Finishes",
      "Body Corporate Painting",
      "Industrial & Warehouse Painting",
      "Epoxy Floor Coatings",
      "Roof Painting",
      "High-Access Rope Painting",
    ],
  };

  return (
    <html lang="en-ZA">
      <head>
        <Partytown debug={false} forward={["dataLayer.push"]} />
      </head>
      <body className={inter.className}>
        
        {/* --- ANALYTICS INJECTION (Off-Main Thread) --- */}
        {/* GTM Container ID from environment variable, falls back to empty string if not set */}
        {process.env.NEXT_PUBLIC_GTM_ID && (
          <GoogleTagManager containerId={process.env.NEXT_PUBLIC_GTM_ID} />
        )}

        <Header />

        <main className="flex-grow bg-primary text-primary-foreground antialiased">
          {children}
        </main>

        <Footer />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      </body>
    </html>
  );
}