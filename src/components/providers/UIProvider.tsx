"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { site } from "@/content/site";
import { copyText } from "@/lib/utils";
import ContactModal from "@/components/ContactModal";
import CommandPalette from "@/components/CommandPalette";

interface UIContextValue {
  openContact: () => void;
  openPalette: () => void;
  copyEmail: () => Promise<void>;
  emailCopied: boolean;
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
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openContact = useCallback(() => {
    setPaletteOpen(false);
    setContactOpen(true);
  }, []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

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

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  const value = useMemo(
    () => ({ openContact, openPalette, copyEmail, emailCopied }),
    [openContact, openPalette, copyEmail, emailCopied]
  );

  return (
    <UIContext.Provider value={value}>
      <MotionConfig reducedMotion="user">
        {children}
        <ContactModal isOpen={contactOpen} onClose={closeContact} />
        <CommandPalette isOpen={paletteOpen} onClose={closePalette} />
        <div role="status" aria-live="polite" className="visually-hidden">
          {emailCopied ? "Email address copied to clipboard" : ""}
        </div>
      </MotionConfig>
    </UIContext.Provider>
  );
}
