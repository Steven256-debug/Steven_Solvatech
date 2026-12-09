"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";
import { featuredProjects, otherProjects, type Project } from "@/content/site";
import { cn } from "@/lib/utils";
import { EASE_OUT, Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { useUI } from "@/components/providers/UIProvider";
import ProjectSheet, { cardImageSizes, mediaLayoutId } from "@/components/ProjectSheet";

export default function Work() {
  const { projectSlug, openProject, closeProject } = useUI();
  const [lead, ...rest] = featuredProjects;

  // Shared links like /#work/complygh open that case study, on load or when the hash changes.
  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#work\/([a-z0-9-]+)$/);
      if (m && featuredProjects.some((p) => p.slug === m[1])) openProject(m[1]);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [openProject]);

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-[var(--section-gap-s)] scroll-mt-20">
      <div className="container">
        <SectionHeading
          id="work"
          title="Selected work"
          lead="Five products running in production, from regulatory AI to point of sale. Open any of them for the architecture, the security model and the outcome."
        />

        <Reveal amount={0.15}>
          <ProjectCard project={lead} featured active={projectSlug === lead.slug} onOpen={openProject} />
        </Reveal>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((p, i) => (
            <Reveal key={p.slug} index={i % 2} amount={0.15} className="h-full">
              <ProjectCard project={p} active={projectSlug === p.slug} onOpen={openProject} />
            </Reveal>
          ))}
        </div>

        <OtherWork />
      </div>

      <ProjectSheet slug={projectSlug} onClose={closeProject} onNavigate={openProject} />
    </section>
  );
}

function Screenshot({ project: p, sizes }: { project: Project; sizes: string }) {
  return (
    <BrowserFrame url={p.liveUrl}>
      <div className="relative aspect-[227/100] overflow-hidden bg-[var(--color-paper-3)]">
        {p.image && (
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <div className="absolute inset-0" style={{ transform: `scale(${p.crop?.zoom ?? 1})`, transformOrigin: p.crop?.origin ?? "50% 0%" }}>
              <Image src={p.image} alt={p.imageAlt ?? `${p.name} interface`} fill sizes={sizes} className="object-cover object-top" />
            </div>
          </div>
        )}
      </div>
    </BrowserFrame>
  );
}

function ProjectCard({
  project: p,
  featured = false,
  active,
  onOpen,
}: {
  project: Project;
  featured?: boolean;
  active: boolean;
  onOpen: (slug: string) => void;
}) {
  const sizes = cardImageSizes(featured);

  return (
    <article
      className={cn(
        "group relative h-full glass rounded-3xl p-3 transition-transform duration-500 ease-out hover:-translate-y-1",
        featured && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-4"
      )}
    >
      {/* Screenshot opens the case study; the frame morphs into the sheet. */}
      <button
        type="button"
        onClick={() => onOpen(p.slug)}
        className={cn("relative block w-full text-left cursor-zoom-in rounded-2xl focus-visible:outline-offset-4", featured && "lg:col-span-7")}
        aria-label={`Open ${p.name} case study`}
      >
        {/* Invisible twin reserves the exact height while the frame is away in the sheet. */}
        <div className={cn(!active && "invisible")} aria-hidden="true">
          {active && <div className="rounded-xl border border-dashed border-[var(--color-rule-2)] visible h-full absolute inset-0" />}
          <div className="invisible">
            <Screenshot project={p} sizes={sizes} />
          </div>
        </div>
        {!active && (
          <motion.div layoutId={mediaLayoutId(p.slug)} transition={{ duration: 0.55, ease: EASE_OUT }} className="absolute inset-0">
            <Screenshot project={p} sizes={sizes} />
          </motion.div>
        )}
      </button>

      <div className={cn("flex flex-col p-4 pt-6 sm:p-5 sm:pt-6", featured && "lg:col-span-5 lg:p-8")}>
        <p className="eyebrow flex items-center gap-2 mb-3">
          {p.liveUrl && (
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-success)]" />
            </span>
          )}
          <span>{p.liveUrl ? "Live" : "Source"}</span>
          <span aria-hidden="true">·</span>
          <span>{p.kind}</span>
        </p>
        <h3 className={cn("tracking-tight text-[var(--color-ink)] max-w-none", featured ? "text-3xl sm:text-4xl font-light" : "text-2xl font-medium")}>{p.name}</h3>
        <p className={cn("mt-3 text-[var(--color-ink-2)] leading-relaxed", featured ? "text-base sm:text-lg" : "text-base")}>{p.summary}</p>

        {p.metric && (
          <p className="mt-5 flex items-baseline gap-2.5">
            <span className="text-3xl font-light tracking-tight text-[var(--color-ink)] num">{p.metric.value}</span>
            <span className="text-sm text-[var(--color-muted)]">{p.metric.label}</span>
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <button
            type="button"
            onClick={() => onOpen(p.slug)}
            className="font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors cursor-pointer link-underline"
          >
            Read case study
          </button>
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
            >
              Visit site
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function OtherWork() {
  return (
    <div className="mt-24">
      <Reveal>
        <h3 className="text-xl font-medium text-[var(--color-ink)] max-w-none">Research and earlier builds</h3>
        <p className="mt-2 text-sm text-[var(--color-muted)]">Models, an API and a hackathon win. Source on GitHub.</p>
      </Reveal>
      <ul className="mt-8 border-t border-[var(--color-rule)]">
        {otherProjects.map((p, i) => (
          <Reveal as="li" key={p.slug} index={i} className="border-b border-[var(--color-rule)]">
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-1 sm:grid-cols-12 gap-x-6 gap-y-1.5 py-5 sm:py-6 items-baseline"
            >
              <span className="sm:col-span-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-lg font-medium text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">{p.name}</span>
                {p.award && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent)]">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    {p.award}
                  </span>
                )}
              </span>
              <span className="sm:col-span-5 text-sm text-[var(--color-muted)] leading-relaxed">{p.summary}</span>
              <span className="sm:col-span-2 mono text-xs text-[var(--color-muted)]">{p.kind}</span>
              <span className="hidden sm:flex sm:col-span-1 justify-end">
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--color-muted)] transition-all duration-300 group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="visually-hidden"> (source on GitHub, opens in a new tab)</span>
            </a>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
