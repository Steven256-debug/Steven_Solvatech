"use client";

import { useRef, useSyncExternalStore, type PointerEvent } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, Award, Check, Code2, Copy, Download, MapPin, Sparkles } from "lucide-react";
import { site, stats } from "@/content/site";
import { useZonedTime } from "@/lib/hooks";
import { scrollToId } from "@/lib/utils";
import { useUI } from "@/components/providers/UIProvider";
import { CountUp, SplitWords } from "@/components/ui/motion";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

// Canvas is purely decorative: keep it out of the server bundle and initial JS parse.
const PointCloud = dynamic(() => import("./PointCloud"), { ssr: false });

const DESKTOP = "(min-width: 1024px)";
function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Drift-and-fade parallax only on desktop, where the hero fits one screen. On phones the
  // hero is taller than the viewport, so any fade would catch content while it's being read.
  const isDesktop = useSyncExternalStore(subscribeDesktop, () => window.matchMedia(DESKTOP).matches, () => true);
  const parallax = isDesktop && !reduce;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["end end", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, parallax ? -80 : 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, parallax ? 0 : 1]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-16 sm:pt-32 overflow-hidden"
    >
      <PointCloud />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 xl:col-span-7 @container">
            <p className="rise inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-xs text-[var(--color-ink-2)] mb-8">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-success)]" />
              </span>
              Available for full-time roles
            </p>

            <h1
              id="hero-title"
              className="text-[clamp(2.75rem,13cqi,5.75rem)] font-light tracking-[-0.045em] leading-[0.98] text-[var(--color-ink)] mb-7 max-w-none"
            >
              {/* "Asante-Poku Jnr" is joined with a no-break space, and the size follows this column's width
                  (13cqi), so the surname line always fits and "Jnr" never wraps on its own. */}
              <SplitWords text={site.name.replace(/ (\S+)$/, " $1")} delay={0.1} />
            </h1>

            <p
              style={{ "--d": "0.45s" } as React.CSSProperties}
              className="rise text-lg sm:text-2xl text-[var(--color-ink-2)] leading-snug max-w-[34ch] mb-10"
            >
              Full-stack engineer in Accra building <span className="text-accent-sheen">AI and cloud systems</span> for financial
              services.
            </p>

            <div style={{ "--d": "0.55s" } as React.CSSProperties} className="rise flex flex-wrap items-center gap-3 mb-14">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("work", Boolean(reduce));
                }}
                className="btn-pill !min-h-[52px] !px-7 group"
              >
                View selected work
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
              <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn-pill-line !min-h-[52px] !px-7">
                <Download className="w-4 h-4" aria-hidden="true" />
                Download résumé
              </a>
            </div>

            <dl
              style={{ "--d": "0.7s" } as React.CSSProperties}
              className="rise grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-6 pt-8 border-t border-[var(--color-rule)] max-w-2xl"
            >
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="text-xs text-[var(--color-muted)] mt-1.5 leading-snug">{s.label}</dt>
                  <dd className="text-3xl sm:text-4xl font-light text-[var(--color-ink)] num tracking-tight">
                    <CountUp value={s.value} decimals={s.decimals} />
                    {s.suffix && <span className="u">{s.suffix}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div style={{ "--d": "0.35s" } as React.CSSProperties} className="rise lg:col-span-6 xl:col-span-5 lg:pl-6">
            <ProfileCard />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/** Profile card with a gentle 3D tilt and glare that follow the pointer. */
function ProfileCard() {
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
    ry.set((px - 0.5) * 6);
    rx.set((0.5 - py) * 6);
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
        className="relative rounded-3xl glass-strong p-5 sm:p-6"
      >
        <motion.div className="absolute inset-0 rounded-3xl pointer-events-none" style={{ background: glare }} aria-hidden="true" />

        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--color-rule)]">
          <span className="eyebrow">Profile</span>
          <span className="mono text-xs text-[var(--color-muted)] flex items-center gap-1.5">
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
            <p className="text-lg font-normal text-[var(--color-ink)] leading-tight">Full-stack engineer</p>
            <p className="text-sm text-[var(--color-muted)] mt-1">Applied AI · Cloud · Security</p>
          </div>
        </div>

        <ul className="space-y-3 mb-6 text-sm text-[var(--color-ink-2)]">
          {[
            { icon: Sparkles, text: "Agentic RAG and cloud security" },
            { icon: Code2, text: "TypeScript, Python and AWS" },
            { icon: Award, text: "BSc IT, AWS and Google certified" },
          ].map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <Icon className="w-4 h-4 shrink-0 text-[var(--color-muted)]" aria-hidden="true" />
              {text}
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
