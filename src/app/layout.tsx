import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/ui/ScrollToTop";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Inkluvo | AI-Assisted Solutions for Child & Youth Welfare",
    template: "%s | Inkluvo",
  },
  description:
    "Empowering child and youth welfare organizations with AI-assisted solutions. Streamline documentation, optimize staffing, and enhance care while keeping humans in control.",
  keywords: [
    "child welfare",
    "youth welfare",
    "AI assistance",
    "social work software",
    "welfare documentation",
    "staffing optimization",
    "care management",
  ],
  authors: [{ name: "Inkluvo" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Inkluvo",
    title: "Inkluvo | AI-Assisted Solutions for Child & Youth Welfare",
    description:
      "Empowering child and youth welfare organizations with AI-assisted solutions that prioritize human responsibility.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inkluvo | AI-Assisted Solutions for Child & Youth Welfare",
    description:
      "Empowering child and youth welfare organizations with AI-assisted solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        <ScrollToTop />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
