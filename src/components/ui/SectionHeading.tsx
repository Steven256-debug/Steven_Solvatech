import { Reveal } from "./motion";

export function SectionHeading({ title, lead, id }: { title: string; lead?: string; id: string }) {
  return (
    <Reveal as="header" className="mb-12 md:mb-16 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
      <h2 id={`${id}-title`} className="lg:col-span-6 text-4xl sm:text-5xl font-light tracking-tight text-[var(--color-ink)]">
        {title}
      </h2>
      {lead && (
        <p className="lg:col-span-6 lg:col-start-7 text-base sm:text-lg text-[var(--color-muted)] leading-relaxed max-w-xl lg:justify-self-end">
          {lead}
        </p>
      )}
    </Reveal>
  );
}
