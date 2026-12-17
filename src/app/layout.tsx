import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter/opsz.css";
import "./globals.css";
import { site } from "@/lib/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ClientBoot } from "@/components/ClientBoot";

const title = site.name ? `${site.name}: ${site.tagline}` : site.tagline;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: site.name ? `%s · ${site.name}` : "%s" },
  description: site.description,
  ...(site.name ? { applicationName: site.name } : {}),
  openGraph: {
    type: "website",
    url: "/",
    ...(site.name ? { siteName: site.name } : {}),
    title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
        <Footer />
        <ClientBoot />
      </body>
    </html>
  );
}
