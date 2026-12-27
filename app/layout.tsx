import localFont from "next/font/local";
import type { Metadata } from "next";

import PageTransition from "./components/PageTransition";
import { siteDescription, siteName, siteTitle, siteUrl } from "./utils/seo";
import "./globals.css";

// Fonts are self-hosted so a build never depends on reaching Google Fonts.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
});
const bricolage = localFont({
  src: "./fonts/bricolage-grotesque-latin-800.woff2",
  weight: "800",
  style: "normal",
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s | ${siteName}` },
  description: siteDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${bricolage.variable}`}>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
