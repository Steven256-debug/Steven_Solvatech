"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import { site } from "@/content/site";
import { copyText } from "@/lib/utils";
import { applyTheme, getServerTheme, getTheme, subscribeTheme, type Theme } from "@/lib/theme";
import ContactModal from "@/components/ContactModal";
import CommandPalette from "@/components/CommandPalette";
import SkyTransition, { SKY_DURATION_MS, SKY_SWAP_AT } from "@/components/SkyTransition";

interface UIContextValue {
  openContact: () => void;
  openPalette: () => void;
  copyEmail: () => Promise<void>;
  emailCopied: boolean;
  theme: Theme;
  toggleTheme: () => void;
  themeAnimating: boolean;
  /** Slug of the project whose case study is open, if any. */
  projectSlug: string | null;
  openProject: (slug: string) => void;
  closeProject: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <UIProvider>");
  return ctx;
}

export function UIProvider({ children }: { children: ReactNode }) {
  const [contactOpen, setContactOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [sky, setSky] = useState<{ direction: "rise" | "set"; key: number } | null>(null);
  const [themeAnnouncement, setThemeAnnouncement] = useState("");
  const [projectSlug, setProjectSlug] = useState<string | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skyTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  // The <html data-theme> attribute (set before paint by the init script) is the source of truth.
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);

  const openContact = useCallback(() => {
    setPaletteOpen(false);
    setContactOpen(true);
  }, []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const openProject = useCallback((slug: string) => {
    setPaletteOpen(false);
    setProjectSlug(slug);
  }, []);
  const closeProject = useCallback(() => setProjectSlug(null), []);

  const copyEmail = useCallback(async () => {
    const ok = await copyText(site.email);
    if (!ok) {
      window.location.href = `mailto:${site.email}`;
      return;
    }
    setEmailCopied(true);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setEmailCopied(false), 2200);
  }, []);

  /**
   * Sunrise into light mode, sunset into dark mode. The sky covers the page,
   * the theme swaps underneath at SKY_SWAP_AT, then the sky fades away.
   * Reduced-motion users get an instant switch.
   */
  const toggleTheme = useCallback(() => {
    if (skyTimers.current.length) return; // one sky at a time
    const next: Theme = getTheme() === "dark" ? "light" : "dark";
    const announce = () => setThemeAnnouncement(next === "light" ? "Light mode on" : "Dark mode on");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme(next);
      announce();
      return;
    }

    setSky({ direction: next === "light" ? "rise" : "set", key: Date.now() });
    skyTimers.current = [
      setTimeout(() => {
        applyTheme(next);
        announce();
      }, SKY_DURATION_MS * SKY_SWAP_AT),
      setTimeout(() => {
        setSky(null);
        skyTimers.current = [];
      }, SKY_DURATION_MS + 50),
    ];
  }, []);

  // Global shortcut: Ctrl/Cmd + K toggles the command palette.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const timers = skyTimers;
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const value = useMemo(
    () => ({
      openContact,
      openPalette,
      copyEmail,
      emailCopied,
      theme,
      toggleTheme,
      themeAnimating: sky !== null,
      projectSlug,
      openProject,
      closeProject,
    }),
    [openContact, openPalette, copyEmail, emailCopied, theme, toggleTheme, sky, projectSlug, openProject, closeProject]
  );

  return (
    <UIContext.Provider value={value}>
      <MotionConfig reducedMotion="user">
        {children}
        <ContactModal isOpen={contactOpen} onClose={closeContact} />
        <CommandPalette isOpen={paletteOpen} onClose={closePalette} />
        {sky && <SkyTransition key={sky.key} direction={sky.direction} />}
        <div role="status" aria-live="polite" className="visually-hidden">
          {emailCopied ? "Email address copied to clipboard" : themeAnnouncement}
        </div>
      </MotionConfig>
    </UIContext.Provider>
  );
}
