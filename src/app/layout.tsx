import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yours Store — Curated Luxury for the Modern Individual",
  description: "Discover premium fragrances, watches, shoes, accessories, and fashion essentials at Yours Store. Shop authentic luxury products with free shipping.",
  keywords: ["Yours Store", "luxury", "fashion", "perfumes", "watches", "shoes", "accessories", "online store", "premium"],
  authors: [{ name: "Yours Store" }],
  openGraph: {
    title: "Yours Store — Curated Luxury",
    description: "Premium fragrances, accessories, and fashion essentials for the discerning individual.",
    siteName: "Yours Store",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yours Store",
    description: "Curated luxury for the modern individual.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
