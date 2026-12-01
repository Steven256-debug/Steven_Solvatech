import { Reveal } from "./motion";

export function SectionHeading({
  index,
  label,
  title,
  lead,
  id,
}: {
  index: string;
  label: string;
  title: string;
  lead?: string;
  id: string;
}) {
  return (
    <Reveal as="header" className="mb-10 md:mb-14 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
      <div className="lg:col-span-7">
        <div className="eyebrow flex items-center gap-3 mb-5">
          <span className="text-[var(--color-accent)]">{index}</span>
          <span className="h-px w-10 bg-[var(--color-rule-2)]" aria-hidden="true" />
          <span>{label}</span>
        </div>
        <h2 id={`${id}-title`} className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[var(--color-ink)]">
          {title}
        </h2>
      </div>
      {lead && (
        <p className="lg:col-span-5 text-sm sm:text-base text-[var(--color-muted)] leading-relaxed max-w-md lg:justify-self-end">
          {lead}
        </p>
      )}
    </Reveal>
  );
}
