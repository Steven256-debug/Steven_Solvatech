"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Briefcase, Copy, CornerDownLeft, Download, FolderGit2, Layers, Award, Moon, Search, Send, Sparkles, Sun } from "lucide-react";
import { flagshipProjects, site } from "@/content/site";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/BrandIcons";
import { useDialog } from "@/lib/hooks";
import { copyText, cn, scrollToId } from "@/lib/utils";
import { useUI } from "@/components/providers/UIProvider";

interface Command {
  id: string;
  label: string;
  group: "Navigate" | "Projects" | "Actions" | "Elsewhere";
  icon: React.ComponentType<{ className?: string }>;
  keywords?: string;
  run: () => void;
}

export default function CommandPalette({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  // Body mounts fresh on every open, so query and selection always start clean.
  return <AnimatePresence>{isOpen && <PaletteBody onClose={onClose} />}</AnimatePresence>;
}

function PaletteBody({ onClose }: { onClose: () => void }) {
  const { openContact, theme, toggleTheme } = useUI();
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const uid = useId();

  useDialog(panelRef, true, onClose);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const commands = useMemo<Command[]>(() => {
    const go = (id: string) => () => {
      onClose();
      // Wait for the dialog to release scroll lock before scrolling.
      setTimeout(() => scrollToId(id, Boolean(reduce)), 60);
    };
    const open = (url: string) => () => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };
    return [
      { id: "work", label: "Selected work", group: "Navigate", icon: Layers, run: go("work") },
      { id: "capabilities", label: "Capabilities", group: "Navigate", icon: Sparkles, keywords: "skills stack", run: go("capabilities") },
      { id: "experience", label: "Experience", group: "Navigate", icon: Briefcase, keywords: "jobs timeline", run: go("experience") },
      {
        id: "credentials",
        label: "Credentials",
        group: "Navigate",
        icon: Award,
        keywords: "certifications education degree",
        run: go("credentials"),
      },
      ...flagshipProjects.map<Command>((p) => ({
        id: `p-${p.id}`,
        label: p.name,
        group: "Projects",
        icon: FolderGit2,
        keywords: p.tags.join(" "),
        run: open(p.repo),
      })),
      {
        id: "theme",
        label: theme === "dark" ? "Switch to light mode (sunrise)" : "Switch to dark mode (sunset)",
        group: "Actions",
        icon: theme === "dark" ? Sun : Moon,
        keywords: "theme light dark mode appearance sun moon",
        run: () => {
          onClose();
          setTimeout(toggleTheme, 120);
        },
      },
      { id: "contact", label: "Send a message", group: "Actions", icon: Send, keywords: "email hire contact", run: openContact },
      {
        id: "copy",
        label: "Copy email address",
        group: "Actions",
        icon: Copy,
        run: async () => {
          const ok = await copyText(site.email);
          setToast(ok ? "Email copied" : "Copy failed");
          setTimeout(() => {
            setToast(null);
            onClose();
          }, 900);
        },
      },
      { id: "resume", label: "Download résumé", group: "Actions", icon: Download, keywords: "cv pdf", run: open(site.resume) },
      { id: "github", label: "GitHub", group: "Elsewhere", icon: Github, run: open(site.socials.github) },
      { id: "linkedin", label: "LinkedIn", group: "Elsewhere", icon: Linkedin, run: open(site.socials.linkedin) },
    ];
  }, [onClose, openContact, reduce, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.group} ${c.keywords ?? ""}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[active]?.run();
    }
  };

  let lastGroup = "";

  return (
    <div className="fixed inset-0 z-[var(--z-modal)] flex items-start justify-center px-4 pt-[12vh]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="absolute inset-0 bg-[var(--backdrop)] backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: -6 }}
        transition={{ type: "spring", stiffness: 500, damping: 36 }}
        className="relative w-full max-w-lg rounded-[16px] border border-[var(--color-rule-2)] bg-[var(--color-paper-2)]/95 backdrop-blur-xl shadow-[0_40px_120px_-20px_var(--shadow-c)] overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 border-b border-[var(--color-rule)]">
          <Search className="w-4 h-4 text-[var(--color-muted)] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Jump to a section, project, or action"
            className="flex-1 bg-transparent py-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none"
            role="combobox"
            aria-expanded="true"
            aria-controls={`${uid}-list`}
            aria-activedescendant={filtered[active] ? `${uid}-${filtered[active].id}` : undefined}
            aria-autocomplete="list"
            maxLength={80}
          />
          <kbd>esc</kbd>
        </div>

        <ul ref={listRef} id={`${uid}-list`} role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <li className="px-3 py-8 text-center text-sm text-[var(--color-muted)]">No matches for &ldquo;{query}&rdquo;</li>
          )}
          {filtered.map((c, i) => {
            const showGroup = c.group !== lastGroup;
            lastGroup = c.group;
            const Icon = c.icon;
            const selected = i === active;
            return (
              <li key={c.id} role="presentation">
                {showGroup && <div className="eyebrow px-3 pt-3 pb-1.5 !text-[10px]">{c.group}</div>}
                <div
                  id={`${uid}-${c.id}`}
                  role="option"
                  aria-selected={selected}
                  data-index={i}
                  onMouseMove={() => setActive(i)}
                  onClick={() => c.run()}
                  className={cn(
                    "relative flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm cursor-pointer transition-colors",
                    selected ? "text-[var(--color-ink)]" : "text-[var(--color-ink-2)]",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${uid}-hl`}
                      className="absolute inset-0 rounded-[10px] bg-[var(--color-paper-3)] border border-[var(--color-rule-2)]"
                      transition={{ type: "spring", stiffness: 600, damping: 40 }}
                      aria-hidden="true"
                    />
                  )}
                  <Icon
                    className={cn("relative w-4 h-4 shrink-0", selected ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]")}
                  />
                  <span className="relative flex-1 truncate">{c.label}</span>
                  {selected && <ArrowRight className="relative w-3.5 h-3.5 text-[var(--color-muted)]" aria-hidden="true" />}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-t border-[var(--color-rule)] text-[11px] text-[var(--color-muted)]">
          <span className="flex items-center gap-1.5">
            <kbd>↑</kbd>
            <kbd>↓</kbd> to move{" "}
            <kbd className="ml-1.5 inline-flex items-center">
              <CornerDownLeft className="w-2.5 h-2.5" />
            </kbd>{" "}
            to select
          </span>
          <AnimatePresence>
            {toast && (
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-[var(--color-accent)]"
                role="status"
              >
                {toast}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
