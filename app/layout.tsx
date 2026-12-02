import type { Metadata } from "next";
import { Spectral, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import MetaPixel from "./components/MetaPixel";
import FunnelTracker from "./components/FunnelTracker";
import { AUDIT_PRICE_USD, INSTALL_PRICE_USD, PROFESSIONAL_INSTALL_PRICE_USD } from "@/lib/pricing";

const spectral = Spectral({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-spectral",
});

const publicSans = Public_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-public-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: "AgentReady Local — AI-Readiness for Med Spas & Aesthetic Practices",
  description: "When someone asks ChatGPT for the best med spa in your city, does it know you exist? Free surface scan and 100-point Verified Audit by MetalMindTech LLC.",
  icons: {
    icon: "/logo.svg",
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://agentready.metalmindtech.com/#software",
      "name": "AgentReady Local",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "All",
      "description": "AI-Readiness surface scanner, 100-point verified audit, and machine-readable business fact implementation for medical spas and aesthetic practices.",
      "url": "https://agentready.metalmindtech.com",
      "author": {
        "@type": "Organization",
        "name": "MetalMindTech LLC",
        "url": "https://agentready.metalmindtech.com"
      },
      "offers": [
        {
          "@type": "Offer",
          "name": "Surface Scan",
          "price": "0",
          "priceCurrency": "USD"
        },
        {
          "@type": "Offer",
          "name": "Verified Audit",
          "price": String(AUDIT_PRICE_USD),
          "priceCurrency": "USD",
          "url": "https://agentready.metalmindtech.com/#pricing"
        },
        {
          "@type": "Offer",
          "name": "Starter Install",
          "price": String(INSTALL_PRICE_USD),
          "priceCurrency": "USD"
        },
        {
          "@type": "Offer",
          "name": "Professional Install",
          "price": String(PROFESSIONAL_INSTALL_PRICE_USD),
          "priceCurrency": "USD"
        }
      ]
    },
    {
      "@type": "Organization",
      "@id": "https://agentready.metalmindtech.com/#organization",
      "name": "MetalMindTech LLC",
      "url": "https://agentready.metalmindtech.com",
      "knowsAbout": ["AI Readiness", "GEO Search", "Schema Markup", "llms.txt", "Med Spa Optimization"]
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spectral.variable} ${publicSans.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="min-h-screen bg-[#FAFAF7] text-[#191C1A] font-sans antialiased">
        <MetaPixel />
        <FunnelTracker />
        {children}
      </body>
    </html>
  );
}


