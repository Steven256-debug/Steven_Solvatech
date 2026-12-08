"use client";

import { useMemo } from "react";

export const SKY_DURATION_MS = 2600;
/** Fraction of the animation at which the theme swaps (sky fully covers the page). */
export const SKY_SWAP_AT = 0.7;

interface Star {
  top: number;
  left: number;
  size: number;
  delay: number;
}

/** Deterministic star field (seeded LCG) so render stays pure. */
function makeStars(count: number, seed = 7): Star[] {
  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    top: rand() * 100,
    left: rand() * 100,
    size: rand() < 0.85 ? 1 + rand() * 1.4 : 2.4 + rand() * 1.2,
    delay: rand() * 1.6,
  }));
}

function Palm({ className, style, flip }: { className?: string; style?: React.CSSProperties; flip?: boolean }) {
  return (
    <svg viewBox="0 0 60 90" className={className} style={{ ...style, transform: flip ? "scaleX(-1)" : undefined }} aria-hidden="true">
      <path d="M29 90 C 31 72 27 55 33 34" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <g fill="currentColor">
        <path d="M33 34 C 22 24 10 25 2 33 C 13 28 23 30 33 36 Z" />
        <path d="M33 34 C 24 18 14 12 5 14 C 16 17 25 24 33 36 Z" />
        <path d="M33 34 C 36 20 44 12 54 12 C 45 17 39 25 34 36 Z" />
        <path d="M33 34 C 44 25 54 26 60 33 C 50 29 42 31 34 37 Z" />
        <path d="M33 34 C 31 22 33 12 38 4 C 36 14 36 24 35 36 Z" />
      </g>
    </svg>
  );
}

function Bird({ style }: { style: React.CSSProperties }) {
  return (
    <div className="sky-bird" style={style}>
      <svg viewBox="0 0 26 12" aria-hidden="true">
        <path d="M1 3 Q 7 0 13 9 Q 19 0 25 3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Cinematic sunrise / sunset played over the page during a theme change.
 * Decorative only: hidden from assistive tech (the theme change is announced separately).
 */
export default function SkyTransition({ direction }: { direction: "rise" | "set" }) {
  const stars = useMemo(() => makeStars(90), []);

  return (
    <div className="sky" data-dir={direction} style={{ ["--sky-dur" as string]: `${SKY_DURATION_MS}ms` }} aria-hidden="true">
      <div className="sky-layer sky-night" />
      <div className="sky-layer sky-dawn" />
      <div className="sky-layer sky-day" />

      <div className="sky-stars">
        {stars.map((st, i) => (
          <span
            key={i}
            className="sky-star"
            style={{ top: `${st.top}%`, left: `${st.left}%`, width: st.size, height: st.size, animationDelay: `${st.delay}s` }}
          />
        ))}
      </div>
      <div className="sky-shooting" />
      <div className="sky-moon" />

      <div className="sky-sun">
        <div className="sky-sun-rays" />
        <div className="sky-sun-core" />
      </div>

      <Bird style={{ left: "8%", top: "42%", animationDelay: "0ms" }} />
      <Bird style={{ left: "4%", top: "46%", animationDelay: "90ms", scale: "0.8" }} />
      <Bird style={{ left: "12%", top: "47%", animationDelay: "160ms", scale: "0.65" }} />

      <svg className="sky-hills" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
        <path className="hill-back" d="M0 210 C 180 150 320 170 480 190 C 640 210 760 120 940 140 C 1120 160 1260 110 1440 150 L1440 400 L0 400 Z" />
        <path className="hill-mid" d="M0 270 C 160 230 300 250 460 260 C 640 272 760 210 960 230 C 1140 248 1280 220 1440 240 L1440 400 L0 400 Z" />
        <path className="hill-front" d="M0 330 C 200 300 360 320 560 315 C 760 310 900 290 1100 305 C 1250 316 1360 300 1440 310 L1440 400 L0 400 Z" />
      </svg>
      <Palm className="sky-palm" style={{ left: "9%" }} />
      <Palm className="sky-palm" style={{ left: "13.5%", height: "8vh", bottom: "6.5vh" }} flip />
      <Palm className="sky-palm" style={{ right: "11%", height: "9.5vh" }} flip />

      <div className="sky-bloom" />

      <p className="sky-caption">
        {direction === "rise" ? (
          <>
            <b>06:00</b> · Sunrise over Accra
          </>
        ) : (
          <>
            <b>18:30</b> · Sunset over Accra
          </>
        )}
      </p>
    </div>
  );
}
