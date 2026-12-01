"use client";

import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { site } from "@/content/site";
import { useZonedTime } from "@/lib/hooks";
import { useUI } from "@/components/providers/UIProvider";
import { Magnetic, Reveal } from "@/components/ui/motion";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

export default function Contact() {
  const { openContact, copyEmail, emailCopied } = useUI();
  const time = useZonedTime(site.timeZone);

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-[var(--section-gap)] border-t border-[var(--color-rule)] overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
      <div className="glow-orb w-[700px] h-[700px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40 motion-safe:animate-[pulse_8s_ease-in-out_infinite]" aria-hidden="true" />

      <div className="container relative">
        <Reveal className="max-w-4xl mx-auto text-center">
          <p className="eyebrow mb-6 inline-flex items-center gap-3">
            <span className="text-[var(--color-accent)]">05</span>
            <span className="h-px w-10 bg-[var(--color-rule-2)]" aria-hidden="true" />
            Contact
          </p>
          <h2 id="contact-title" className="text-[clamp(2.5rem,7vw,5.5rem)] font-light tracking-[-0.045em] leading-[0.98] text-[var(--color-ink)] mb-6 mx-auto max-w-none">
            Have something <span className="text-accent-sheen">worth building?</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-muted)] max-w-xl mx-auto mb-10 leading-relaxed">
            Open to full-stack and ML engineering roles, research collaborations, and cloud security work. Remote or in Accra.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
            <Magnetic>
              <button type="button" onClick={openContact} className="btn-pill !min-h-[56px] !px-8 !text-base group">
                Send a message
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
              </button>
            </Magnetic>
            <Magnetic>
              <button type="button" onClick={copyEmail} className="btn-pill-line !min-h-[56px] !px-7 mono !text-[13px]">
                {emailCopied ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                    Copied to clipboard
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    {site.email}
                  </>
                )}
              </button>
            </Magnetic>
          </div>

          <div className="inline-flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[var(--color-muted)]">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
              </span>
              <span>
                {site.location}
                {time && <span className="mono text-[var(--color-ink-2)]"> · {time} GMT</span>}
              </span>
            </span>
            <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--color-ink)] transition-colors link-underline">
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--color-ink)] transition-colors link-underline">
              <LinkedinIcon className="w-4 h-4" /> LinkedIn
            </a>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--color-ink)] transition-colors link-underline">
              <Download className="w-4 h-4" aria-hidden="true" /> Résumé
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
