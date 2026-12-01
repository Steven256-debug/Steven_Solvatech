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

const principles = [
  { k: "Secure by default", v: "Least privilege, validated inputs, and secrets that never touch the client." },
  { k: "Measured, not guessed", v: "Every model and pipeline ships with the metric that proves it works." },
  { k: "Ship, then sharpen", v: "Small, reversible releases with automated checks on every change." },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="relative py-[var(--section-gap-s)] border-t border-[var(--color-rule)] scroll-mt-20"
    >
      <div className="container">
        <SectionHeading
          id="capabilities"
          index="02"
          label="Capabilities"
          title="Four disciplines, one engineer."
          lead="Cross-stack depth spanning generative models, distributed cloud infrastructure, and security posture."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {competencies.map((c, i) => {
            const Icon = ICONS[c.icon];
            return (
              <Reveal key={c.title} index={i} className="h-full">
                <Spotlight className="ticks h-full p-6 flex flex-col border border-[var(--color-rule)] group">
                  <div className="flex items-center justify-between mb-10">
                    <div className="w-11 h-11 rounded-[12px] border border-[var(--color-rule-2)] bg-[var(--color-paper-3)] grid place-items-center text-[var(--color-accent)] transition-all duration-500 group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-accent-ink)] group-hover:rotate-[-6deg] group-hover:scale-105">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="mono text-[11px] text-[var(--color-muted)]">0{i + 1}</span>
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

        <Reveal className="mt-5 grid grid-cols-1 md:grid-cols-3 rounded-[var(--radius-card)] border border-[var(--color-rule)] divide-y md:divide-y-0 md:divide-x divide-[var(--color-rule)] bg-[var(--color-paper-2)]/50">
          {principles.map((p, i) => (
            <div key={p.k} className="p-6">
              <p className="flex items-center gap-2 text-sm text-[var(--color-ink)] mb-1.5">
                <span className="mono text-[11px] text-[var(--color-accent)]">/{i + 1}</span>
                {p.k}
              </p>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">{p.v}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
