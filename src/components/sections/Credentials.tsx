import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/content/site";
import { Reveal, Spotlight } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-title"
      className="relative py-[var(--section-gap-s)] border-t border-[var(--color-rule)] scroll-mt-20"
    >
      <div className="container">
        <SectionHeading
          id="credentials"
          index="04"
          label="Credentials"
          title="Verified, not just claimed."
          lead="Credentials from Amazon Web Services, Google, Cisco, and The University of Tokyo, on top of a degree in IT."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Reveal className="lg:row-span-2">
            <Spotlight className="ticks h-full p-7 sm:p-8 border border-[var(--color-rule)] flex flex-col overflow-hidden">
              <div className="glow-orb w-64 h-64 -right-20 -top-20 opacity-60" aria-hidden="true" />
              <div className="relative w-12 h-12 rounded-[12px] bg-[var(--color-accent)] text-[var(--color-accent-ink)] grid place-items-center mb-10">
                <GraduationCap className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="eyebrow mb-3">Education · {education.status}</p>
              <h3 className="text-2xl sm:text-3xl font-light text-[var(--color-ink)] mb-4">{education.name}</h3>
              <p className="text-sm text-[var(--color-ink-2)] leading-relaxed">{education.focus}</p>
              <div className="mt-auto pt-10">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-light text-[var(--color-ink)] num">{certifications.length}</span>
                  <span className="text-sm text-[var(--color-muted)]">professional certifications</span>
                </div>
              </div>
            </Spotlight>
          </Reveal>

          <ul className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((c, i) => (
              <Reveal as="li" key={c.name} index={i}>
                <Spotlight className="h-full p-6 border border-[var(--color-rule)] flex flex-col group">
                  <div className="flex items-start justify-between gap-3 mb-6">
                    <span className="text-xs text-[var(--color-accent)] font-medium">{c.issuer}</span>
                    <Award
                      className="w-4 h-4 text-[var(--color-muted)] group-hover:text-[var(--color-accent)] group-hover:scale-110 transition-all duration-300 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-base sm:text-lg font-light text-[var(--color-ink)] leading-snug mb-5">{c.name}</h3>
                  <p className="mt-auto mono text-[11px] text-[var(--color-muted)]">{c.date}</p>
                </Spotlight>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
