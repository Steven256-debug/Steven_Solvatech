"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, Building2, Check, Copy, Loader2, Mail, MessageSquare, Send, User, X } from "lucide-react";
import { site } from "@/content/site";
import {
  CONTACT_LIMITS,
  CONTACT_TOPICS,
  cleanBody,
  cleanLine,
  validateContact,
  type ContactTopicId,
  type FieldErrors,
} from "@/lib/contact";
import { useDialog } from "@/lib/hooks";
import { copyText, cn } from "@/lib/utils";
import { EASE_OUT } from "@/components/ui/motion";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Status = "idle" | "sending" | "sent";

const inputBase =
  "w-full pl-10 pr-3 py-3 rounded-[10px] bg-[var(--color-paper)] border text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/25 transition-[border-color,box-shadow] duration-200";

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState<ContactTopicId>(CONTACT_TOPICS[0].id);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [shakeKey, setShakeKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [pendingActivation, setPendingActivation] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const startedAt = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const reduce = useReducedMotion();
  const uid = useId();

  useDialog(panelRef, isOpen, onClose);

  useEffect(() => {
    if (!isOpen) return;
    startedAt.current = Date.now();
    const t = setTimeout(() => nameRef.current?.focus(), 80);
    return () => clearTimeout(t);
  }, [isOpen]);

  // Cancel an in-flight request if the dialog unmounts.
  useEffect(() => () => abortRef.current?.abort(), []);

  const currentTopic = CONTACT_TOPICS.find((t) => t.id === topic) ?? CONTACT_TOPICS[0];

  const reset = () => {
    setName("");
    setEmail("");
    setOrganization("");
    setTopic(CONTACT_TOPICS[0].id);
    setMessage("");
    setWebsite("");
    setStatus("idle");
    setFormError(null);
    setFieldErrors({});
    setPendingActivation(false);
    startedAt.current = Date.now();
  };

  const handleClose = () => {
    onClose();
    if (status === "sent") setTimeout(reset, 300);
  };

  const fail = (msg: string, fields: FieldErrors = {}) => {
    setFormError(msg);
    setFieldErrors(fields);
    setShakeKey((k) => k + 1);
    const firstInvalid = (["name", "email", "organization", "message"] as const).find((f) => fields[f]);
    if (firstInvalid) document.getElementById(`${uid}-${firstInvalid}`)?.focus();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const clean = {
      name: cleanLine(name, CONTACT_LIMITS.name + 1),
      email: cleanLine(email, CONTACT_LIMITS.email + 1),
      organization: cleanLine(organization, CONTACT_LIMITS.organization + 1),
      message: cleanBody(message, CONTACT_LIMITS.message + 1),
      topic,
    };
    const errors = validateContact(clean);
    if (Object.keys(errors).length) {
      fail("A couple of fields need attention.", errors);
      return;
    }

    setStatus("sending");
    setFormError(null);
    setFieldErrors({});
    abortRef.current = new AbortController();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clean, website, startedAt: startedAt.current }),
        signal: abortRef.current.signal,
      });
      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        pendingActivation?: boolean;
        error?: string;
        fields?: FieldErrors;
      };
      if (res.ok && data.success) {
        setPendingActivation(Boolean(data.pendingActivation));
        setStatus("sent");
      } else {
        setStatus("idle");
        fail(data.error || "Unable to send right now. You can copy my email below.", data.fields);
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setStatus("idle");
      fail("Connection interrupted. You can copy my email below instead.");
    }
  };

  const handleCopy = async () => {
    const ok = await copyText(site.email);
    if (!ok) {
      window.location.href = `mailto:${site.email}`;
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const clearField = (f: keyof FieldErrors) => {
    if (fieldErrors[f]) setFieldErrors((prev) => ({ ...prev, [f]: undefined }));
    if (formError) setFormError(null);
  };

  const fieldClass = (f: keyof FieldErrors) =>
    cn(
      inputBase,
      fieldErrors[f]
        ? "border-[var(--color-error)] focus:border-[var(--color-error)]"
        : "border-[var(--color-rule-2)] focus:border-[var(--color-accent)] hover:border-[var(--color-muted)]/50"
    );

  const sending = status === "sending";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[var(--z-modal)] flex items-end sm:items-center justify-center sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[oklch(8%_0.01_235/0.78)] backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${uid}-title`}
            aria-describedby={`${uid}-desc`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.98 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 340, damping: 32, mass: 0.8 }}
            className="relative w-full sm:max-w-xl max-h-[92dvh] overflow-y-auto overscroll-contain [scrollbar-width:thin] bg-[var(--color-paper-2)] border border-[var(--color-rule-2)] rounded-t-[20px] sm:rounded-[16px] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)]"
          >
            {/* Progress hairline while sending */}
            <AnimatePresence>
              {sending && (
                <motion.div
                  initial={{ scaleX: 0, opacity: 1 }}
                  animate={{ scaleX: 0.9 }}
                  exit={{ scaleX: 1, opacity: 0 }}
                  transition={{ duration: 2.4, ease: "easeOut" }}
                  style={{ transformOrigin: "left" }}
                  className="sticky top-0 h-[2px] bg-[var(--color-accent)] z-20 -mb-[2px]"
                />
              )}
            </AnimatePresence>

            {/* Drag handle hint on mobile */}
            <div className="sm:hidden flex justify-center pt-3" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[var(--color-rule-2)]" />
            </div>

            <div className="px-6 pt-5 pb-5 sm:px-8 sm:pt-7 border-b border-[var(--color-rule)] flex items-start justify-between gap-4">
              <div>
                <div className="eyebrow flex items-center gap-2 mb-2">
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-70 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                  </span>
                  Direct to inbox
                </div>
                <h2 id={`${uid}-title`} className="text-2xl sm:text-3xl font-light tracking-tight text-[var(--color-ink)]">
                  Let&apos;s build something.
                </h2>
                <p id={`${uid}-desc`} className="text-sm text-[var(--color-muted)] mt-1.5">
                  I usually reply within one business day.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="p-2.5 rounded-full border border-[var(--color-rule)] text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:rotate-90 transition-all duration-300 cursor-pointer shrink-0"
                aria-label="Close contact dialog"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {status === "sent" ? (
                  <motion.div
                    key="sent"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                    className="py-4 text-center"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="relative w-16 h-16 mx-auto mb-6">
                      {!reduce && (
                        <motion.span
                          className="absolute inset-0 rounded-full border border-[var(--color-accent)]"
                          initial={{ scale: 0.8, opacity: 0.8 }}
                          animate={{ scale: 1.8, opacity: 0 }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                          aria-hidden="true"
                        />
                      )}
                      <div className="w-16 h-16 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/40 flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-[var(--color-accent)]" aria-hidden="true">
                          <motion.path
                            d="M5 13l4 4L19 7"
                            stroke="currentColor"
                            strokeWidth={2.2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: reduce ? 1 : 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT }}
                          />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-2xl font-light text-[var(--color-ink)] mb-2">Message sent</h3>
                    <p className="text-sm text-[var(--color-muted)] max-w-sm mx-auto mb-7 leading-relaxed">
                      {pendingActivation
                        ? "Your message is queued. The inbox relay is finishing a one-time activation, so delivery may take a little longer."
                        : `Thanks, ${name.trim().split(" ")[0] || "friend"}. Your ${currentTopic.label.toLowerCase()} note is on its way. I'll reply to ${email.trim()}.`}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button type="button" onClick={handleClose} className="btn-pill w-full sm:w-auto">
                        Done
                      </button>
                      <button type="button" onClick={reset} className="btn-pill-line w-full sm:w-auto">
                        Send another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                    aria-busy={sending}
                  >
                    <div aria-live="assertive">
                      <AnimatePresence>
                        {formError && (
                          <motion.div
                            key={`err-${shakeKey}`}
                            role="alert"
                            initial={{ opacity: 0, y: -6 }}
                            animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, x: [0, -6, 6, -3, 3, 0] }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.36 }}
                            className="p-3.5 rounded-[10px] bg-[var(--color-error)]/10 border border-[var(--color-error)]/35 flex items-start gap-2.5 text-sm text-[var(--color-ink)]"
                          >
                            <AlertCircle className="w-4 h-4 text-[var(--color-error)] shrink-0 mt-0.5" aria-hidden="true" />
                            <p>{formError}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <fieldset>
                      <legend className="block text-xs text-[var(--color-ink-2)] font-medium mb-2">What&apos;s this about?</legend>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-[12px] bg-[var(--color-paper)] border border-[var(--color-rule)]">
                        {CONTACT_TOPICS.map((t) => {
                          const active = topic === t.id;
                          return (
                            <label
                              key={t.id}
                              className={cn(
                                "relative py-2.5 px-2 rounded-[8px] text-xs font-medium text-center cursor-pointer transition-colors whitespace-nowrap has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--color-focus)]",
                                active ? "text-[var(--color-accent-ink)]" : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                              )}
                            >
                              <input
                                type="radio"
                                name={`${uid}-topic`}
                                value={t.id}
                                checked={active}
                                onChange={() => setTopic(t.id)}
                                className="visually-hidden"
                              />
                              {active && (
                                <motion.span
                                  layoutId={`${uid}-topic-pill`}
                                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                  className="absolute inset-0 rounded-[8px] bg-[var(--color-accent)]"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="relative">{t.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field id={`${uid}-name`} label="Name" required error={fieldErrors.name} icon={<User className="w-4 h-4" />}>
                        <input
                          ref={nameRef}
                          id={`${uid}-name`}
                          type="text"
                          autoComplete="name"
                          maxLength={CONTACT_LIMITS.name}
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            clearField("name");
                          }}
                          placeholder="Ada Lovelace"
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={fieldErrors.name ? `${uid}-name-err` : undefined}
                          className={fieldClass("name")}
                        />
                      </Field>
                      <Field id={`${uid}-email`} label="Email" required error={fieldErrors.email} icon={<Mail className="w-4 h-4" />}>
                        <input
                          id={`${uid}-email`}
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          maxLength={CONTACT_LIMITS.email}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            clearField("email");
                          }}
                          placeholder="you@company.com"
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={fieldErrors.email ? `${uid}-email-err` : undefined}
                          className={fieldClass("email")}
                        />
                      </Field>
                    </div>

                    <Field
                      id={`${uid}-organization`}
                      label="Company or role"
                      hint="optional"
                      error={fieldErrors.organization}
                      icon={<Building2 className="w-4 h-4" />}
                    >
                      <input
                        id={`${uid}-organization`}
                        type="text"
                        autoComplete="organization"
                        maxLength={CONTACT_LIMITS.organization}
                        value={organization}
                        onChange={(e) => {
                          setOrganization(e.target.value);
                          clearField("organization");
                        }}
                        placeholder="Team, company, or institution"
                        className={fieldClass("organization")}
                      />
                    </Field>

                    <Field
                      id={`${uid}-message`}
                      label="Message"
                      required
                      error={fieldErrors.message}
                      icon={<MessageSquare className="w-4 h-4" />}
                      iconTop
                      counter={`${message.length} / ${CONTACT_LIMITS.message}`}
                    >
                      <textarea
                        id={`${uid}-message`}
                        rows={4}
                        maxLength={CONTACT_LIMITS.message}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          clearField("message");
                        }}
                        placeholder="Project scope, role details, timelines, or just hello."
                        aria-invalid={Boolean(fieldErrors.message)}
                        aria-describedby={fieldErrors.message ? `${uid}-message-err` : undefined}
                        className={cn(fieldClass("message"), "resize-y min-h-[120px]")}
                      />
                    </Field>

                    {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
                    <div aria-hidden="true" className="visually-hidden">
                      <label>
                        Website
                        <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} name="website" />
                      </label>
                    </div>

                    <div className="pt-5 border-t border-[var(--color-rule)] flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] inline-flex items-center gap-1.5 transition-colors cursor-pointer mono"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                            <span className="text-[var(--color-accent)]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{site.email}</span>
                          </>
                        )}
                      </button>
                      <button type="submit" disabled={sending} className="btn-pill w-full sm:w-auto disabled:opacity-60 disabled:cursor-wait">
                        {sending ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                            <span>Sending</span>
                          </>
                        ) : (
                          <>
                            <span>Send message</span>
                            <Send className="w-4 h-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  icon,
  iconTop,
  counter,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  icon: React.ReactNode;
  iconTop?: boolean;
  counter?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-xs text-[var(--color-ink-2)] font-medium">
          {label}
          {required && (
            <span className="text-[var(--color-accent)] ml-0.5" aria-hidden="true">
              *
            </span>
          )}
          {hint && <span className="text-[var(--color-muted)] font-normal ml-1.5">({hint})</span>}
        </label>
        {counter && <span className="text-[11px] text-[var(--color-muted)] mono">{counter}</span>}
      </div>
      <div className="relative group">
        <span
          className={cn(
            "absolute left-3.5 text-[var(--color-muted)] group-focus-within:text-[var(--color-accent)] transition-colors pointer-events-none",
            iconTop ? "top-3.5" : "top-1/2 -translate-y-1/2"
          )}
          aria-hidden="true"
        >
          {icon}
        </span>
        {children}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-err`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-xs text-[var(--color-error)]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
