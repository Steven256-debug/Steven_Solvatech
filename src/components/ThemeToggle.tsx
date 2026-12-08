"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useUI } from "@/components/providers/UIProvider";

const RAYS = Array.from({ length: 8 }, (_, i) => i * 45);

/**
 * Sun / moon morph: the sun's disc grows into a full moon while a masking
 * circle slides in to carve the crescent, and the rays retract and spin away.
 */
export default function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme, themeAnimating } = useUI();
  const maskId = useId();
  const isDark = theme === "dark";
  const spring = { type: "spring", stiffness: 260, damping: 20 } as const;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      disabled={themeAnimating}
      aria-label={isDark ? "Switch to light mode (sunrise)" : "Switch to dark mode (sunset)"}
      title={isDark ? "Let the sun rise" : "Let the sun set"}
      className={cn(
        "group relative grid place-items-center w-9 h-9 rounded-full border border-[var(--color-rule)] text-[var(--color-ink-2)] hover:text-[var(--color-accent)] hover:border-[var(--color-rule-2)] transition-colors cursor-pointer overflow-hidden disabled:cursor-wait",
        className
      )}
    >
      {/* Tiny horizon glow that brightens on hover */}
      <span
        className="absolute inset-x-0 bottom-0 h-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-[color-mix(in_oklab,var(--color-accent)_22%,transparent)] to-transparent"
        aria-hidden="true"
      />
      <svg viewBox="0 0 24 24" className="relative w-[18px] h-[18px] transition-transform duration-500 group-hover:-translate-y-px" aria-hidden="true">
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <motion.circle r="7.5" fill="black" initial={false} animate={isDark ? { cx: 17, cy: 7 } : { cx: 30, cy: -6 }} transition={spring} />
        </mask>
        <motion.circle cx="12" cy="12" fill="currentColor" mask={`url(#${maskId})`} initial={false} animate={{ r: isDark ? 8.5 : 4.6 }} transition={spring} />
        <motion.g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ originX: "12px", originY: "12px" }}
          initial={false}
          animate={isDark ? { opacity: 0, scale: 0.3, rotate: -90 } : { opacity: 1, scale: 1, rotate: 0 }}
          transition={spring}
        >
          {RAYS.map((deg) => (
            <line key={deg} x1="12" y1="1.8" x2="12" y2="4.2" transform={`rotate(${deg} 12 12)`} />
          ))}
        </motion.g>
      </svg>
    </button>
  );
}
