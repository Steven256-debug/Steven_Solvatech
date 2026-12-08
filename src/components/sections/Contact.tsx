"use client";

import { ArrowUpRight, Check, Copy, Download, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { useZonedTime } from "@/lib/hooks";
import { useUI } from "@/components/providers/UIProvider";
import { Reveal } from "@/components/ui/motion";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

export default function Contact() {
  const { openContact, copyEmail, emailCopied } = useUI();
  const time = useZonedTime(site.timeZone);

  const links = [
    { href: site.socials.github, label: "GitHub", icon: <GithubIcon className="w-4 h-4" /> },
    { href: site.socials.linkedin, label: "LinkedIn", icon: <LinkedinIcon className="w-4 h-4" /> },
    { href: site.resume, label: "Résumé (PDF)", icon: <Download className="w-4 h-4" aria-hidden="true" /> },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-[var(--section-gap)] border-t border-[var(--color-rule)] scroll-mt-20">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <Reveal className="lg:col-span-6">
          <h2 id="contact-title" className="text-[clamp(2.75rem,6vw,5rem)] font-light tracking-[-0.04em] leading-[1] text-[var(--color-ink)] max-w-none">
            Get in touch
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-[var(--color-ink-2)] font-light leading-relaxed max-w-[38ch]">
            I&apos;m open to full-time roles in full-stack, ML and cloud security engineering, remote or in Accra. Email is the
            fastest way to reach me.
          </p>
        </Reveal>

        <Reveal index={1} className="lg:col-span-5 lg:col-start-8">
          <div className="glass-strong rounded-[28px] p-6 sm:p-8">
            <p className="eyebrow mb-3">Email</p>
            <button
              type="button"
              onClick={copyEmail}
              className="group flex w-full items-center justify-between gap-4 text-left cursor-pointer"
              aria-label={`Copy email address ${site.email}`}
            >
              <span className="min-w-0 text-lg sm:text-xl font-light tracking-tight text-[var(--color-ink)] [overflow-wrap:anywhere]">{site.email}</span>
              <span className="grid place-items-center shrink-0 w-10 h-10 rounded-full glass text-[var(--color-muted)] group-hover:text-[var(--color-ink)] transition-colors">
                {emailCopied ? <Check className="w-4 h-4 text-[var(--color-success)]" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              </span>
            </button>
            <p className="mt-1 h-5 text-xs text-[var(--color-success)]" aria-hidden="true">
              {emailCopied ? "Copied to clipboard" : ""}
            </p>

            <button type="button" onClick={openContact} className="btn-pill w-full !min-h-[52px] mt-4">
              Send a message
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <ul className="mt-8 pt-6 border-t border-[var(--color-rule)] space-y-1 text-sm">
              <li className="flex items-center justify-between py-2 text-[var(--color-muted)]">
                <span className="inline-flex items-center gap-2.5">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  {site.location}
                </span>
                {time && <span className="mono text-xs">{time} GMT</span>}
              </li>
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-2 text-[var(--color-ink-2)] hover:text-[var(--color-ink)] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      {l.icon}
                      {l.label}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[var(--color-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
