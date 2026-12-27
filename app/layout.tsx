import type { Metadata } from "next";
import { Suspense } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/manrope";
import "./globals.css";
import Providers from "@/components/Providers";
import Script from "next/script";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import MetaPixel from "@/components/MetaPixel";
import AnalyticsPageTracker from "@/components/AnalyticsPageTracker";
import PhoneClickTracker from "@/components/PhoneClickTracker";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.assetliftlending.com"),
  title: {
    default: "Hard Money Loans | Fix & Flip, DSCR & Bridge | AssetLift",
    template: "%s | AssetLift Lending",
  },
  description:
    "Fix & flip, DSCR rental, bridge, construction, and commercial lending for real estate investors. Responses within 24 hours. Close in as fast as 5 days.",
  keywords: [
    "hard money loans",
    "fix and flip loans",
    "bridge loans",
    "DSCR loans",
    "real estate investor financing",
    "ground-up construction loans",
    "commercial lending",
    "private money lender",
    "asset-based lending",
  ],
  authors: [{ name: "AssetLift Lending" }],
  alternates: {
    canonical: "https://www.assetliftlending.com",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.assetliftlending.com",
    siteName: "AssetLift Lending",
    title: "Hard Money Loans | Fix & Flip, DSCR & Bridge | AssetLift",
    description:
      "Fix & flip, DSCR rental, bridge, construction, and commercial lending for real estate investors. Responses within 24 hours. Close in as fast as 5 days.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AssetLift Lending",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hard Money Loans | Fix & Flip, DSCR & Bridge | AssetLift",
    description:
      "Fix & flip, DSCR rental, bridge, construction, and commercial lending for real estate investors. Responses within 24 hours. Close in as fast as 5 days.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/assetlift-mark.png", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Anti-FOUC: set theme before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('asset-lift-theme');
                  // Dark (dusk) is the default look; only a saved choice of light, or of
                  // "system" on a light device, opts out.
                  var light = theme === 'light' || (theme === 'system' && !window.matchMedia('(prefers-color-scheme: dark)').matches);
                  if (!light) document.documentElement.classList.add('dark');
                } catch(e) {}
              })();
            `,
          }}
        />
        {/* Google "preferred sources" button library (renders [google-add-preferred-source-btn]) */}
        <script async src="https://news.google.com/swg/js/v1/publisher.js"></script>
        {/* GEO: llms.txt for AI crawlers */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt - AI-readable site description" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLMs-full.txt - Comprehensive AI-readable content" />
        {/* Sitewide Organization schema. Identity facts only (no state count, rates or loan
            sizes) so it never conflicts with program pages. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              '@id': 'https://www.assetliftlending.com/#organization',
              name: 'AssetLift Lending',
              url: 'https://www.assetliftlending.com',
              logo: 'https://www.assetliftlending.com/assetlift-logo.png',
              email: 'info@assetliftlending.com',
              telephone: '+1-929-639-2284',
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'sales',
                telephone: '+1-929-639-2284',
                email: 'info@assetliftlending.com',
                areaServed: 'US',
                availableLanguage: 'English',
              },
            }),
          }}
        />
        {/* Speakable schema for voice assistants */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              name: 'AssetLift Lending - Hard Money Loans for Real Estate Investors',
              url: 'https://www.assetliftlending.com',
              speakable: {
                '@type': 'SpeakableSpecification',
                cssSelector: ['h1', 'h2', '[data-speakable]', '.hero-description'],
              },
              mainEntity: {
                '@type': 'FinancialService',
                name: 'AssetLift Lending',
                parentOrganization: { '@id': 'https://www.assetliftlending.com/#organization' },
                description: 'Direct private lender for real estate investors in 40 states. Fast closings, direct communication, funded with our capital partners. Fix & flip, DSCR rental, bridge, construction, and commercial lending scenarios with responses within 24 hours and many files closing in as fast as 5 business days, subject to underwriting, valuation, title, and file complexity.',
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background antialiased">
        <Providers>
          <Suspense fallback={null}>
            <AnalyticsPageTracker />
          </Suspense>
          <PhoneClickTracker />
          {/* 3D Grid Background */}
          <div className="perspective-container" aria-hidden="true">
            <div className="grid-plane" />
            <div className="horizon-fade" />
          </div>
          {children}
          <ChatBot />
        </Providers>
        <GoogleAnalytics />
        <MetaPixel />
      </body>
    </html>
  );
}
