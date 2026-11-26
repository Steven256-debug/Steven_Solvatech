"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Check, Copy, AlertCircle, Loader2, Mail, Building2, User, MessageSquare } from "lucide-react";
import { useState } from "react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [subject, setSubject] = useState("Technical Opportunity / Project Inquiry");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const resetForm = () => {
    setName("");
    setEmail("");
    setOrganization("");
    setSubject("Technical Opportunity / Project Inquiry");
    setMessage("");
    setSuccess(false);
    setError(null);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      if (success) resetForm();
    }, 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok && (data.success || data.pendingActivation)) {
        setSuccess(true);
      } else {
        setError(data.error || "Failed to dispatch message. Please try copying the email directly.");
      }
    } catch (err) {
      setError("Network or server connection issue. Please copy the email directly.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("steventesla756@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0c0d10]/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="relative w-full max-w-xl hud-glass-solid rounded-3xl p-6 sm:p-8 border border-[#d6c7b2]/25 shadow-[0_20px_60px_rgba(0,0,0,0.8)] z-10 overflow-hidden my-auto"
          >
            {/* Corner HUD Marks */}
            <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#00d4ff]/80 pointer-events-none" />
            <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#00d4ff]/80 pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#00d4ff]/80 pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#00d4ff]/80 pointer-events-none" />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#d6c7b2]/15">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00d4ff] animate-ping" />
                  <span className="font-mono text-[10px] tracking-widest text-[#00d4ff] uppercase font-semibold">
                    DIRECT DISPATCH CHANNEL
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Send Direct Inquiry
                </h3>
                <p className="text-xs text-[#a6a29a] font-mono">
                  Delivered straight to Steven&apos;s personal inbox
                </p>
              </div>

              <button
                onClick={handleClose}
                className="p-2 rounded-full hud-glass text-white/70 hover:text-white hover:border-[#00d4ff]/40 transition-colors shrink-0"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            {success ? (
              /* Success State */
              <div className="py-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full hud-glass mx-auto flex items-center justify-center border border-[#00d4ff]/60 shadow-[0_0_24px_rgba(0,212,255,0.3)]">
                  <Check className="w-8 h-8 text-[#00d4ff]" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Transmission Successful</h4>
                  <p className="text-xs sm:text-sm text-[#a6a29a] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-[#00d4ff] font-semibold">{name}</span>. Your message has been routed directly to Steven&apos;s inbox. You will receive a response shortly.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleClose}
                    className="w-full sm:w-auto bg-[#d6c7b2] text-[#121316] font-semibold text-xs px-6 py-3 rounded-full hover:bg-[#00d4ff] hover:text-[#060c12] transition-colors"
                  >
                    Done / Close
                  </button>
                  <button
                    onClick={resetForm}
                    className="w-full sm:w-auto hud-glass text-white text-xs px-5 py-3 rounded-full hover:border-[#00d4ff]/40 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              /* Form State */
              <form onSubmit={handleSubmit} className="pt-5 space-y-4">
                {error && (
                  <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-300">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <span>{error}</span>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="block mt-1 font-mono text-[11px] text-[#00d4ff] underline hover:text-white"
                      >
                        {copiedEmail ? "Copied steventesla756@gmail.com!" : "Copy email address directly"}
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono tracking-wider text-[#d6c7b2] uppercase">
                      Your Name <span className="text-[#00d4ff]">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3 w-4 h-4 text-[#a6a29a]" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Alex Morgan"
                        className="w-full bg-[#121316]/90 border border-[#d6c7b2]/20 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-[#a6a29a]/50 focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff]/40 transition-all"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono tracking-wider text-[#d6c7b2] uppercase">
                      Email Address <span className="text-[#00d4ff]">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3 w-4 h-4 text-[#a6a29a]" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full bg-[#121316]/90 border border-[#d6c7b2]/20 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-[#a6a29a]/50 focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff]/40 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Organization */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono tracking-wider text-[#a6a29a] uppercase">
                      Company / Organization
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-3.5 top-3 w-4 h-4 text-[#a6a29a]" />
                      <input
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Company or institution"
                        className="w-full bg-[#121316]/90 border border-[#d6c7b2]/20 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-[#a6a29a]/50 focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff]/40 transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono tracking-wider text-[#d6c7b2] uppercase">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#121316]/90 border border-[#d6c7b2]/20 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff]/40 transition-all cursor-pointer"
                    >
                      <option value="Technical Opportunity / Full-Time Role">Full-Time / Engineering Role</option>
                      <option value="Contract / Freelance Project">Contract / AI Development Project</option>
                      <option value="Cybersecurity / Cloud Consultation">Cybersecurity / AWS Cloud Consultation</option>
                      <option value="Research & Collaboration">Applied AI Research & Collaboration</option>
                      <option value="General Technical Inquiry">General Technical Inquiry</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-mono tracking-wider text-[#d6c7b2] uppercase">
                    Your Message <span className="text-[#00d4ff]">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-3 w-4 h-4 text-[#a6a29a]" />
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe the role, project, timeline, or question..."
                      className="w-full bg-[#121316]/90 border border-[#d6c7b2]/20 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-[#a6a29a]/50 focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff]/40 transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#d6c7b2]/10">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-xs font-mono text-[#a6a29a] hover:text-[#00d4ff] flex items-center gap-1.5 transition-colors order-2 sm:order-1"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#00d4ff]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? "Copied Email!" : "steventesla756@gmail.com"}</span>
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto bg-[#d6c7b2] text-[#121316] font-semibold text-xs px-7 py-3 rounded-full hover:bg-[#00d4ff] hover:text-[#060c12] transition-all duration-300 shadow-[0_0_20px_rgba(0,212,255,0.2)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed order-1 sm:order-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#121316]" />
                        <span>Transmitting Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
