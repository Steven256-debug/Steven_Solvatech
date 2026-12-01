import { techStack } from "@/content/site";

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {techStack.map((t) => (
        <li key={t} className="flex items-center gap-10 text-sm sm:text-base text-[var(--color-muted)] font-light whitespace-nowrap">
          <span>{t}</span>
          <span className="w-1 h-1 rounded-full bg-[var(--color-accent)]/60" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export default function TechMarquee() {
  return (
    <section aria-label="Technologies I work with" className="relative py-7 border-y border-[var(--color-rule)] bg-[var(--color-paper-2)]/40">
      <div className="marquee">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
