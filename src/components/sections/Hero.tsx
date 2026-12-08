"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, Check, Copy, MapPin } from "lucide-react";
import { rotatingRoles, site, stats } from "@/content/site";
import { useZonedTime } from "@/lib/hooks";
import { scrollToId } from "@/lib/utils";
import { useUI } from "@/components/providers/UIProvider";
import { CountUp, EASE_OUT, Magnetic, SplitWords } from "@/components/ui/motion";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

// Canvas is purely decorative: keep it out of the server bundle and initial JS parse.
const PointCloud = dynamic(() => import("./PointCloud"), { ssr: false });

export default function Hero() {
  const { openContact } = useUI();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % rotatingRoles.length), 2800);
    return () => clearInterval(id);
  }, [reduce]);

  // Content drifts up and fades as the hero leaves the viewport.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-16 sm:pt-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
      <PointCloud />
      <div className="glow-orb w-[520px] h-[520px] -left-40 -top-40 opacity-50" aria-hidden="true" />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <div
              className="rise inline-flex items-center gap-2.5 pl-2 pr-3.5 py-1.5 max-w-full rounded-full border border-[var(--color-rule-2)] bg-[var(--color-paper-2)]/70 backdrop-blur-md text-xs mb-8"
            >
              <span className="relative flex h-5 items-center gap-1.5 px-2 rounded-full bg-[var(--color-accent)]/12 text-[var(--color-accent)] font-medium whitespace-nowrap shrink-0">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                </span>
                Open to work
              </span>
              <span className="text-[var(--color-muted)]">in</span>
              <span className="relative inline-grid overflow-hidden h-4 min-w-[9.5rem] sm:min-w-[11rem] text-[var(--color-ink)]" aria-live="off">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={roleIndex}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE_OUT }}
                    className="col-start-1 row-start-1 leading-4 whitespace-nowrap"
                  >
                    {rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>

            <h1
              id="hero-title"
              className="text-[clamp(2.9rem,8vw,6.5rem)] font-light tracking-[-0.045em] leading-[0.95] text-[var(--color-ink)] mb-7 max-w-none"
            >
              <SplitWords text="Build with intelligence." highlight="intelligence" delay={0.1} />
            </h1>

            <p
              style={{ "--d": "0.45s" } as React.CSSProperties}
              className="rise text-lg sm:text-xl text-[var(--color-ink-2)] font-light leading-relaxed max-w-[44ch] mb-10"
            >
              I&apos;m <span className="text-[var(--color-ink)]">Steven</span>, a full-stack engineer shipping{" "}
              <span className="text-[var(--color-ink)]">applied AI</span>,{" "}
              <span className="text-[var(--color-ink)]">AWS cloud systems</span>, and{" "}
              <span className="text-[var(--color-ink)]">secure-by-design</span> software for fintech and beyond.
            </p>

            <div style={{ "--d": "0.55s" } as React.CSSProperties} className="rise flex flex-wrap items-center gap-3 mb-14">
              <Magnetic>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId("work", Boolean(reduce));
                  }}
                  className="btn-pill !min-h-[52px] !px-7 group"
                >
                  View selected work
                  <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-[-45deg]" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic>
                <button type="button" onClick={openContact} className="btn-pill-line !min-h-[52px] !px-7">
                  Start a conversation
                </button>
              </Magnetic>
            </div>

            <dl
              style={{ "--d": "0.7s" } as React.CSSProperties}
              className="rise grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-6 pt-8 border-t border-[var(--color-rule)] max-w-2xl"
            >
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-xs text-[var(--color-muted)] mt-1.5">{s.label}</dt>
                  <dd className="text-3xl sm:text-4xl font-light text-[var(--color-ink)] num tracking-tight">
                    <CountUp value={s.value} decimals={s.decimals} />
                    {s.suffix && <span className="u">{s.suffix}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div style={{ "--d": "0.35s" } as React.CSSProperties} className="rise lg:col-span-5 lg:pl-6">
            <DossierCard />
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#work"
        onClick={(e) => {
          e.preventDefault();
          scrollToId("work", Boolean(reduce));
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="hidden [@media(min-width:768px)_and_(min-height:1000px)]:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
        aria-label="Scroll to selected work"
      >
        <span className="eyebrow !text-[10px]">Scroll</span>
        <span className="relative h-10 w-px bg-[var(--color-rule-2)] overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-[var(--color-accent)] motion-safe:animate-[scrollcue_1.8s_ease-in-out_infinite]" />
        </span>
      </motion.a>
    </section>
  );
}

/** Identity card with a gentle 3D tilt and glare that follow the pointer. */
function DossierCard() {
  const { copyEmail, emailCopied } = useUI();
  const reduce = useReducedMotion();
  const time = useZonedTime(site.timeZone);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  const glare = useMotionTemplate`radial-gradient(500px circle at ${gx}% ${gy}%, oklch(100% 0 0 / 0.07), transparent 45%)`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 10);
    rx.set((0.5 - py) * 10);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
        className="ticks relative rounded-[20px] border border-[var(--color-rule-2)] bg-[var(--color-paper-2)]/80 backdrop-blur-xl p-5 sm:p-6 shadow-[0_40px_100px_-30px_var(--shadow-c)]"
      >
        <motion.div className="absolute inset-0 rounded-[20px] pointer-events-none" style={{ background: glare }} aria-hidden="true" />

        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--color-rule)]">
          <span className="eyebrow">Engineer dossier</span>
          <span className="mono text-[11px] text-[var(--color-muted)] flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-[var(--color-accent)]" aria-hidden="true" />
            Accra{time ? ` · ${time} GMT` : ""}
          </span>
        </div>

        <div className="flex items-center gap-4 mb-6" style={{ transform: "translateZ(30px)" }}>
          <div className="relative shrink-0">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-[var(--color-accent)] to-transparent opacity-60 blur-[2px]" aria-hidden="true" />
            <div className="relative w-[72px] h-[72px] rounded-full overflow-hidden border-2 border-[var(--color-paper-2)] bg-[var(--color-paper-3)]">
              <Image src={site.portrait} alt={`Portrait of ${site.name}`} width={144} height={144} className="object-cover w-full h-full" priority />
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-lg font-normal text-[var(--color-ink)] leading-tight">{site.name}</p>
            <p className="text-xs text-[var(--color-muted)] mt-1">BSc Information Technology</p>
            <p className="text-xs text-[var(--color-accent)] mt-0.5">AWS & Google certified</p>
          </div>
        </div>

        <ul className="space-y-2.5 mb-6 text-sm">
          {[
            ["Focus", "Agentic RAG · Cloud security"],
            ["Stack", "TypeScript · Python · AWS"],
            ["Domain", "FinTech · RegTech · HealthTech"],
          ].map(([k, v]) => (
            <li key={k} className="flex items-baseline justify-between gap-4">
              <span className="mono text-[11px] text-[var(--color-muted)] uppercase tracking-wider">{k}</span>
              <span className="text-[var(--color-ink-2)] text-right">{v}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-[var(--color-rule)] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="group inline-flex items-center gap-2 text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer min-w-0"
            aria-label={`Copy email address ${site.email}`}
          >
            {emailCopied ? (
              <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span className={emailCopied ? "text-[var(--color-accent)]" : "truncate mono"}>{emailCopied ? "Copied" : site.email}</span>
          </button>
          <div className="flex items-center gap-1 shrink-0">
            <a
              href={site.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid place-items-center w-9 h-9 rounded-full border border-[var(--color-rule)] text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid place-items-center w-9 h-9 rounded-full border border-[var(--color-rule)] text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
