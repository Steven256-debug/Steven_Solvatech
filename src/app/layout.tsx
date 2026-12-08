import type { Metadata, Viewport } from "next";
import { Geologica, JetBrains_Mono } from "next/font/google";
import { site } from "@/content/site";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

// Self-hosted at build time: no runtime requests to Google, no layout shift.
const geologica = Geologica({
  subsets: ["latin"],
  variable: "--font-geologica",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0f13" },
    { media: "(prefers-color-scheme: light)", color: "#f9f8f3" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} Portfolio`,
  keywords: [
    "Full-Stack Developer",
    "Machine Learning Engineer",
    "Cybersecurity",
    "Agentic RAG",
    "AWS",
    "Cloud Architecture",
    "FinTech",
    "Ghana",
    "Accra",
    site.name,
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  formatDetection: { email: false, telephone: false, address: false },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: `${site.name} Portfolio`,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${site.name}, Full-Stack, ML & Cybersecurity Engineer` }],
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-theme is finalised by the inline script before paint, so the attribute may differ from SSR.
    <html lang="en" className={`${geologica.variable} ${jetbrains.variable}`} data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
