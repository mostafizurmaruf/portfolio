import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { owner, siteDescription, siteKeywords, siteUrl } from "@/data/site";
import { getTheme } from "@/lib/data";
import { themeVars } from "@/lib/theme";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false, // only used for small details
});

const display = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const defaultTitle = `${owner.name} — ${owner.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${owner.name}`,
  },
  description: siteDescription,
  applicationName: owner.name,
  keywords: siteKeywords,
  authors: [{ name: owner.name, url: siteUrl }],
  creator: owner.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: owner.name,
    title: defaultTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0c16" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // The brand color comes from the database, so never bake it in at build time
  await connection();
  const { brandColor } = await getTheme();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
      style={themeVars(brandColor) as CSSProperties}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}