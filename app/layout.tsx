import { Bricolage_Grotesque, Inter } from "next/font/google";
import type { Metadata } from "next";

import PageTransition from "./components/PageTransition";
import { siteDescription, siteName, siteTitle, siteUrl } from "./utils/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "800"],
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
