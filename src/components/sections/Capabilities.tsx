import { Cloud, Cpu, Shield, Terminal } from "lucide-react";
import { competencies, type CompetencyIcon } from "@/content/site";
import { Reveal, Spotlight } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICONS: Record<CompetencyIcon, React.ComponentType<{ className?: string }>> = {
  cpu: Cpu,
  cloud: Cloud,
  shield: Shield,
  terminal: Terminal,
};

export default function Capabilities() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="relative py-[var(--section-gap-s)] border-t border-[var(--color-rule)] scroll-mt-20"
    >
      <div className="container">
        <SectionHeading
          id="expertise"
          title="Expertise"
          lead="I work across the stack, so the model, the infrastructure it runs on and the interface people use are designed together."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {competencies.map((c, i) => {
            const Icon = ICONS[c.icon];
            return (
              <Reveal key={c.title} index={i} className="h-full">
                <Spotlight className="h-full p-7 flex flex-col border border-[var(--color-rule)] group">
                  <div className="mb-10 w-11 h-11 rounded-[12px] glass grid place-items-center text-[var(--color-accent)] transition-transform duration-500 group-hover:-translate-y-0.5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-light text-[var(--color-ink)] mb-3">{c.title}</h3>
                  <p className="text-sm text-[var(--color-ink-2)] leading-relaxed mb-6">{c.desc}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-5 border-t border-[var(--color-rule)]" aria-label="Tools">
                    {c.tools.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
