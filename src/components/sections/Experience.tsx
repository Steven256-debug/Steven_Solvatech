"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/content/site";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative py-[var(--section-gap-s)] border-t border-[var(--color-rule)] scroll-mt-20"
    >
      <div className="container">
        <SectionHeading
          id="experience"
          index="03"
          label="Experience"
          title="Where the work happened."
          lead="Research in knowledge retrieval, defensive security analysis, and keeping a bank's infrastructure running."
        />

        <ol ref={listRef} className="relative">
          {/* Rail with a scroll-drawn accent line */}
          <span className="absolute left-[7px] md:left-[calc(25%+7px)] top-2 bottom-2 w-px bg-[var(--color-rule)]" aria-hidden="true" />
          <motion.span
            style={{ scaleY: reduce ? 1 : line, transformOrigin: "top" }}
            className="absolute left-[7px] md:left-[calc(25%+7px)] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--color-accent)] via-[var(--color-accent)] to-[var(--color-accent)]/0"
            aria-hidden="true"
          />

          {experience.map((e, i) => (
            <Reveal as="li" key={e.role} index={i} className="relative grid grid-cols-1 md:grid-cols-4 gap-x-10 pb-12 last:pb-0">
              <div className="pl-8 md:pl-0 md:pr-10 md:text-right mb-2 md:mb-0 pt-0.5">
                <p className="mono text-xs text-[var(--color-accent)]">{e.period}</p>
                <p className="text-xs text-[var(--color-muted)] mt-1">{e.organization}</p>
              </div>

              <span
                className="absolute left-0 md:left-[25%] top-1.5 w-[15px] h-[15px] rounded-full border border-[var(--color-accent)] bg-[var(--color-paper)] grid place-items-center"
                aria-hidden="true"
              >
                <span className="w-[5px] h-[5px] rounded-full bg-[var(--color-accent)]" />
              </span>

              <div className="pl-8 md:col-span-3 md:pl-10 group">
                <h3 className="text-xl sm:text-2xl font-light text-[var(--color-ink)] mb-2.5 max-w-none">{e.role}</h3>
                <p className="text-sm sm:text-[15px] text-[var(--color-ink-2)] leading-relaxed max-w-2xl mb-4">{e.detail}</p>
                <ul className="flex flex-wrap gap-1.5" aria-label="Focus areas">
                  {e.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
