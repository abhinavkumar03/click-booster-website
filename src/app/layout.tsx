
import type { Metadata } from "next";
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
    default: "Click Booster | Digital Growth Solutions",
    template: "%s | Click Booster",
  },
  description:
    "Click Booster helps businesses grow through website development, digital marketing, SEO and creative solutions.",
  openGraph: {
    type: "website",
    siteName: "Click Booster",
    title: "Click Booster | Digital Growth Solutions",
    description: "Turn Your Business Potential Into Digital Growth.",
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
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
