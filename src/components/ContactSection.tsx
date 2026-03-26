"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Github, Linkedin, Mail, Send, AlertCircle, Loader2, CheckCheck, X, Sparkles } from "lucide-react";

// ── Cool Success Modal Popup ──────────────────────────────────────────────────
function SuccessModal({ onClose }: { onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0, y: 60 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 40 }}
          transition={{ type: "spring", bounce: 0.5, duration: 0.7 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-md w-full bg-[#0d0d0d] border border-white/10 rounded-3xl p-10 text-center shadow-[0_0_80px_rgba(34,211,238,0.15)] overflow-hidden"
        >
          {/* Ambient top radial glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-cyan-500/20 blur-[60px] pointer-events-none rounded-full" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
          >
            <X size={14} />
          </button>

          {/* Animated check icon */}
          <div className="relative flex items-center justify-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", bounce: 0.6 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.3)]"
            >
              <CheckCheck size={36} className="text-cyan-400" strokeWidth={2.5} />
            </motion.div>
            {/* Orbiting sparkle dots */}
            {[0, 60, 120, 180, 240, 300].map((deg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                transition={{ delay: 0.5 + i * 0.07, duration: 0.8 }}
                className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400"
                style={{
                  top: `${50 - 42 * Math.cos((deg * Math.PI) / 180)}%`,
                  left: `${50 + 42 * Math.sin((deg * Math.PI) / 180)}%`,
                }}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles size={14} className="text-cyan-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Message Sent</span>
              <Sparkles size={14} className="text-cyan-400" />
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-3">You're all set! 🎉</h3>
            <p className="text-gray-400 text-sm font-light leading-relaxed mb-8">
              Your message has been delivered directly to my inbox. I'll get back to you as soon as possible!
            </p>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600/80 to-purple-600/80 hover:from-cyan-500 hover:to-purple-500 text-white text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:scale-[1.02]"
            >
              Awesome, thanks!
            </button>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Status = "idle" | "loading" | "success" | "error";

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});

  const isValid =
    form.name.trim().length >= 1 &&
    isValidEmail(form.email) &&
    form.message.trim().length >= 5;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setStatus("loading");

    const serviceId  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID  ?? "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
    const publicKey  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY  ?? "";

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name:    form.name,
          from_email:   form.email,
          subject:      form.subject || "Portfolio Contact",
          message:      form.message,
          to_email:     "abhiprabhakar64@gmail.com",
        },
        publicKey
      );
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTouched({});
    } catch {
      setStatus("error");
    }
  };

  const inputBase =
    "w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none transition-all duration-300 focus:bg-white/10";
  const getInputClass = (field: keyof FormState, required = true) => {
    const hasError = touched[field] && required && (field === "email" ? !isValidEmail(form.email) : form[field].trim().length < 2);
    return `${inputBase} ${hasError ? "border-red-500/50 focus:border-red-500" : "border-white/10 focus:border-cyan-500/70 focus:shadow-[0_0_15px_rgba(34,211,238,0.15)]"}`;
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-6 md:px-12">
      {/* Header */}
      <div className="flex flex-col items-center mb-16 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-24 bg-cyan-700/15 blur-[80px] pointer-events-none rounded-full" />
        <h2 className="relative z-10 text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 mb-4">
          Let's Connect
        </h2>
        <div className="relative z-10 w-28 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-full shadow-[0_0_12px_rgba(34,211,238,0.4)] mb-5" />
        <p className="relative z-10 text-gray-400 text-center max-w-md text-sm md:text-base font-light">
          I'm open to opportunities, collaborations, or just a quick chat.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-start">

        {/* ── LEFT: Profile Card ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="md:col-span-2 flex flex-col items-center justify-center p-8 bg-white/[0.03] backdrop-blur-xl border border-white/8 rounded-3xl text-center"
        >
          {/* Glowing avatar ring */}
          <div className="relative mb-6">
            <div className="w-36 h-36 rounded-full bg-gradient-to-br from-cyan-500/30 via-purple-500/20 to-pink-500/10 animate-pulse absolute inset-0 scale-110 blur-xl pointer-events-none" />
            <div className="relative w-36 h-36 rounded-full border-2 border-cyan-500/40 shadow-[0_0_30px_rgba(34,211,238,0.3)] overflow-hidden bg-gradient-to-br from-cyan-900/60 to-purple-900/60">
              <img
                src="/profile.png"
                alt="Abhimanyu Prabhakar"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).nextElementSibling!.removeAttribute('style');
                }}
              />
              <span className="text-4xl font-black text-white select-none tracking-tight absolute inset-0 flex items-center justify-center" style={{ display: 'none' }}>AP</span>
            </div>
          </div>

          <h3 className="text-xl font-bold text-white mb-1 tracking-wide">Abhimanyu Prabhakar</h3>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6 leading-relaxed">
            Full Stack Developer<br />Java · Spring · React · DSA
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Abhimanyuprabhakar"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all duration-300"
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/abhimanyu-prabhakar-0699a7298/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(34,211,238,0.15)] transition-all duration-300"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="mailto:abhiprabhakar64@gmail.com"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-500/40 hover:bg-purple-500/10 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all duration-300"
            >
              <Mail size={16} />
            </a>
          </div>

          {/* Ambient divider */}
          <div className="w-full h-px bg-white/5 my-8" />
          <p className="text-xs text-gray-500 leading-relaxed font-light">
            📍 Phagwara, Punjab · India<br />
            🎓 LPU — B.Tech CSE · 2027
          </p>
        </motion.div>

        {/* ── RIGHT: Contact Form ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3, delay: 0.1 }}
          className="md:col-span-3"
        >
          <div className="relative p-8 md:p-10 bg-white/[0.03] backdrop-blur-xl border border-white/8 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.3)]">
            {/* Ambient glow behind form */}
            <div className="absolute -top-10 right-10 w-40 h-40 bg-purple-700/10 blur-[60px] pointer-events-none rounded-full" />

            {/* Success Modal Portal */}
            {status === "success" && <SuccessModal onClose={() => setStatus("idle")} />}
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl mb-6 text-red-400 text-sm font-medium"
              >
                <AlertCircle size={18} className="shrink-0" />
                Something went wrong. Please try emailing me directly at abhiprabhakar64@gmail.com
              </motion.div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={() => handleBlur("name")}
                    placeholder="Your full name"
                    className={getInputClass("name")}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur("email")}
                    placeholder="you@example.com"
                    className={getInputClass("email")}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, collaboration, etc."
                  className={`${inputBase} border-white/10 focus:border-cyan-500/70 focus:shadow-[0_0_15px_rgba(34,211,238,0.15)]`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  onBlur={() => handleBlur("message")}
                  rows={5}
                  placeholder="Tell me about your project or just say hello..."
                  className={`${getInputClass("message")} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={!isValid || status === "loading"}
                className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all duration-300 overflow-hidden disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none
                  bg-gradient-to-r from-cyan-600/80 to-purple-600/80 text-white border border-white/10
                  hover:from-cyan-500 hover:to-purple-500 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:scale-[1.02]"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
