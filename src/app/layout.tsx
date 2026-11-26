import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://stevenasante-poku.dev"),
  title: "Steven Asante-Poku Jnr | Full-Stack Developer, ML & Cybersecurity Engineer",
  description:
    "Portfolio of Steven Asante-Poku Jnr — Full-Stack Developer, Machine Learning, Cloud Architecture, and Cybersecurity professional. AWS & Google certified.",
  keywords: [
    "Full-Stack Developer",
    "Machine Learning",
    "Cybersecurity",
    "Agentic RAG",
    "AWS",
    "Cloud Computing",
    "Portfolio",
    "Steven Asante-Poku Jnr",
    "Data Science",
  ],
  authors: [{ name: "Steven Asante-Poku Jnr" }],
  openGraph: {
    title: "Steven Asante-Poku Jnr | Full-Stack Developer, ML & Cybersecurity Engineer",
    description:
      "Full-Stack Developer, Cloud & AI Solutions Engineer blending applied machine learning, hands-on AWS service design, and cybersecurity fundamentals.",
    url: "https://stevenasante-poku.dev",
    siteName: "Steven Asante-Poku Jnr Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Steven Asante-Poku Jnr — Full-Stack Developer, ML & Cybersecurity Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Steven Asante-Poku Jnr | Full-Stack Developer, ML & Cybersecurity Engineer",
    description:
      "Full-Stack Developer, Cloud & AI Solutions Engineer blending applied machine learning, hands-on AWS service design, and cybersecurity fundamentals.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" style={{ colorScheme: "dark" }}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
