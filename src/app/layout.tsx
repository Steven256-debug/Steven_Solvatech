import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Steven Asante-Poku Jnr | Full-Stack Developer, ML & Cybersecurity Engineer",
  description:
    "Portfolio of Steven Asante-Poku Jnr: Full-Stack Developer, Machine Learning, Cloud Architecture, and Cybersecurity professional. AWS and Google certified.",
  keywords: [
    "Full-Stack Developer",
    "Machine Learning",
    "Cybersecurity",
    "Agentic RAG",
    "AWS",
    "Cloud Computing",
    "Portfolio",
    "Steven Asante-Poku",
    "Data Science",
  ],
  authors: [{ name: "Steven Asante-Poku Jnr" }],
  openGraph: {
    title: "Steven Asante-Poku Jnr | Full-Stack Developer, ML & Cybersecurity Engineer",
    description:
      "Full-Stack Developer, Cloud & AI Solutions Engineer blending applied machine learning, hands-on AWS service design, and cybersecurity fundamentals.",
    type: "website",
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
