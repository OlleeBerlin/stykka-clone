import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import CookieBanner from "./components/CookieBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Stykka — Setting new standards for sustainable kitchens",
  description: "Superior build quality. Beautiful by design. Built to last. Real wood, crisp edges, and hardware that feels premium every time you touch it. Honest materials, precise tolerances, serviceable finishes.",
  keywords: ["sustainable kitchens", "modular kitchens", "premium kitchens", "design kitchens", "Danish design"],
  authors: [{ name: "Stykka" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://stykka.com/",
    title: "Stykka — Setting new standards for sustainable kitchens",
    description: "Superior build quality. Beautiful by design. Built to last.",
    siteName: "Stykka",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stykka — Setting new standards for sustainable kitchens",
    description: "Superior build quality. Beautiful by design. Built to last.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SmoothScroll>
          <Header />
          {children}
          <Footer />
          <CookieBanner />
        </SmoothScroll>
      </body>
    </html>
  );
}
