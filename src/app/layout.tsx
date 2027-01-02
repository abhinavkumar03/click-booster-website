
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import {
  getOrganizationSchema,
  getWebsiteSchema,
} from "@/lib/structured-data";
import { Suspense } from "react";
import { MetaPixelPageView } from "@/components/analytics/meta-pixel-page-view";
import { MetaPixel } from "@/components/analytics/meta-pixel";
import { MetaPixelEvents } from "@/components/analytics/meta-pixel-events";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://clickboosteragency.com"),
  title: {
    default: "Click Booster | Digital Marketing & Development Agency",
    template: "%s | Click Booster",
  },
  description:
    "Website development, Meta Ads, SEO, social media management and creative services for businesses.",
  openGraph: {
    type: "website",
    siteName: "Click Booster",
    title: "Click Booster | Digital Marketing & Development Agency",
    description:
      "Turn Your Business Potential Into Digital Growth.",
    url: "https://clickboosteragency.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={plusJakartaSans.variable}>
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebsiteSchema()} />
        <MetaPixel />
        <MetaPixelEvents />
        <Suspense fallback={null}>
            <MetaPixelPageView />
        </Suspense>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
