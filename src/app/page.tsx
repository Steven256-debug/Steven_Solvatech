import { certifications, education, site } from "@/content/site";
import { UIProvider } from "@/components/providers/UIProvider";
import Aurora from "@/components/Aurora";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Hero from "@/components/sections/Hero";
import TechMarquee from "@/components/sections/TechMarquee";
import Work from "@/components/sections/Work";
import Capabilities from "@/components/sections/Capabilities";
import Experience from "@/components/sections/Experience";
import Credentials from "@/components/sections/Credentials";
import Contact from "@/components/sections/Contact";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}${site.portrait}`,
  jobTitle: "Full-Stack Developer, ML & Cybersecurity Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
  sameAs: [site.socials.github, site.socials.linkedin],
  knowsAbout: ["Machine Learning", "Retrieval-Augmented Generation", "AWS", "Cybersecurity", "Next.js", "TypeScript", "Python"],
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", name: education.name, credentialCategory: "degree" },
    ...certifications.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: c.issuer },
    })),
  ],
};

export default function Home() {
  return (
    <UIProvider>
      <script
        type="application/ld+json"
        // Escape "<" so content can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <a href="#main" className="skip-link btn-pill">
        Skip to content
      </a>
      <Aurora />
      <div className="grain" aria-hidden="true" />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <TechMarquee />
        <Work />
        <Capabilities />
        <Experience />
        <Credentials />
        <Contact />
      </main>
      <SiteFooter />
    </UIProvider>
  );
}
