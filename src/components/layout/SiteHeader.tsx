"use client";

import { useEffect, useState, useSyncExternalStore, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Command, Download, Menu, Send, X } from "lucide-react";
import { navLinks, site } from "@/content/site";
import { useActiveSection } from "@/lib/hooks";
import { cn, scrollToId } from "@/lib/utils";
import { useUI } from "@/components/providers/UIProvider";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_IDS = navLinks.map((l) => l.id);
const noopSubscribe = () => () => {};

export default function SiteHeader() {
  const { openContact, openPalette } = useUI();
  const reduce = useReducedMotion();
  const active = useActiveSection(NAV_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const isMac = useSyncExternalStore(
    noopSubscribe,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => true
  );

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  // Condense on scroll; hide when scrolling down past the hero, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(!menuOpen && y > 640 && y > prev + 4);
    if (y < prev - 4) setHidden(false);
  });

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const onNav = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToId(id, Boolean(reduce));
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 inset-x-0 z-[var(--z-sticky-nav)] pt-3 px-3 sm:pt-4 sm:px-4"
      >
        <div
          className={cn(
            "mx-auto max-w-[1200px] rounded-full border transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500",
            scrolled || menuOpen
              ? "bg-[var(--color-paper)]/70 border-[var(--color-rule-2)] backdrop-blur-xl shadow-[0_10px_40px_-12px_var(--shadow-c)]"
              : "bg-transparent border-transparent"
          )}
        >
          <div className="h-14 pl-4 pr-2 sm:pl-5 flex items-center justify-between gap-4">
            <a
              href="#top"
              onClick={(e) => onNav(e, "top")}
              className="group flex items-center gap-2.5 text-sm font-medium tracking-tight shrink-0"
              aria-label={`${site.name}, back to top`}
            >
              <span className="relative grid place-items-center w-8 h-8 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] mono text-[11px] font-semibold transition-transform duration-500 group-hover:rotate-[360deg]">
                {site.initials}
              </span>
              <span className="hidden sm:inline text-[var(--color-ink)]">{site.name}</span>
            </a>

            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-1 text-[13px]">
                {navLinks.map((link) => {
                  const isActive = active === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => onNav(e, link.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "relative px-3.5 py-2 rounded-full transition-colors duration-200",
                          isActive ? "text-[var(--color-ink)]" : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="nav-active"
                            className="absolute inset-0 rounded-full bg-[var(--color-paper-3)] border border-[var(--color-rule-2)]"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative">{link.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-1.5">
              <ThemeToggle />
              <button
                type="button"
                onClick={openPalette}
                className="hidden lg:inline-flex items-center gap-2 h-9 pl-3 pr-2 rounded-full border border-[var(--color-rule)] text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-rule-2)] transition-colors text-xs cursor-pointer"
                aria-label="Open command menu"
                aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
              >
                <Command className="w-3.5 h-3.5" aria-hidden="true" />
                <kbd className="!text-[10px]">{isMac ? "⌘K" : "Ctrl K"}</kbd>
              </button>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-line !min-h-[36px] !px-3.5 !text-xs hidden sm:inline-flex"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Résumé
              </a>
              <button type="button" onClick={openContact} className="btn-pill !min-h-[36px] !px-4 !text-xs hidden sm:inline-flex">
                Let&apos;s talk
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="md:hidden grid place-items-center w-10 h-10 rounded-full border border-[var(--color-rule-2)] text-[var(--color-ink)] cursor-pointer"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={menuOpen ? "x" : "m"}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    {menuOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden mx-auto max-w-[1200px] mt-2 rounded-[24px] border border-[var(--color-rule-2)] bg-[var(--color-paper)]/90 backdrop-blur-xl p-3 shadow-[0_20px_60px_-12px_var(--shadow-c)]"
            >
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.05 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => onNav(e, link.id)}
                      className="flex items-center justify-between px-4 py-3.5 rounded-[14px] text-lg font-light text-[var(--color-ink)] hover:bg-[var(--color-paper-2)] transition-colors"
                    >
                      {link.label}
                      <span className="mono text-[11px] text-[var(--color-muted)]">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-2 pt-3 mt-2 border-t border-[var(--color-rule)]">
                <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn-pill-line w-full !text-xs">
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Résumé
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openContact();
                  }}
                  className="btn-pill w-full !text-xs"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  Let&apos;s talk
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Reading progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress, transformOrigin: "0% 50%" }}
        className="fixed top-0 inset-x-0 h-[2px] z-[var(--z-toast)] bg-gradient-to-r from-[var(--color-accent)]/40 via-[var(--color-accent)] to-[var(--color-accent-hi)]"
      />
    </>
  );
}
