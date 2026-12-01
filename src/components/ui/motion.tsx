"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, delay: Math.min(i * 0.07, 0.42), ease: EASE_OUT },
  }),
};

const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

/** Reveals children once when scrolled into view. Falls back to opacity only for reduced motion. */
export function Reveal({
  index = 0,
  className,
  children,
  as = "div",
  amount = 0.2,
  ...rest
}: {
  index?: number;
  className?: string;
  children: ReactNode;
  as?: "div" | "article" | "li" | "section" | "header";
  amount?: number;
} & Omit<HTMLMotionProps<"div">, "children">) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={reduce ? fadeOnly : fadeUp}
      custom={index}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/**
 * Word-by-word masked rise for display headlines. Pure CSS so it plays on first paint,
 * before hydration (good for LCP). The full string stays available to assistive tech.
 */
export function SplitWords({
  text,
  className,
  delay = 0,
  highlight,
}: {
  text: string;
  className?: string;
  delay?: number;
  highlight?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <span className="word-rise" style={{ "--d": `${delay + i * 0.08}s` } as React.CSSProperties}>
              {highlight && w.replace(/[.,]/g, "") === highlight ? <span className="text-accent-sheen">{w}</span> : w}
            </span>
            {i < words.length - 1 && "\u00A0"}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Animated number that counts up once when visible. */
export function CountUp({
  value,
  decimals = 0,
  duration = 1.6,
  className,
}: {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [animated, setAnimated] = useState(0);
  const display = reduce ? value : animated;

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT,
      onUpdate: (v) => setAnimated(v),
    });
    return () => controls.stop();
  }, [inView, value, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{display.toFixed(decimals).padStart(decimals ? 0 : 2, "0")}</span>
      <span className="visually-hidden">{value.toFixed(decimals)}</span>
    </span>
  );
}

/** Surface whose light and border follow the pointer. Updates CSS vars directly (no re-render). */
export function Spotlight({
  className,
  children,
  as: Tag = "div",
  ...rest
}: {
  className?: string;
  children: ReactNode;
  as?: "div" | "article" | "li";
} & React.HTMLAttributes<HTMLElement>) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag onPointerMove={onMove} className={cn("spotlight", className)} {...rest}>
      <span className="spotlight-border" aria-hidden="true" />
      {children}
    </Tag>
  );
}

/** Pulls its child toward the pointer. Inert on touch and for reduced motion. */
export function Magnetic({ children, strength = 0.28, className }: { children: ReactNode; strength?: number; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={reset} className={cn("inline-flex", className)}>
      {children}
    </motion.span>
  );
}
