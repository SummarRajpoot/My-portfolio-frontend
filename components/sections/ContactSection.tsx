"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Linkedin,
  MessageSquare,
  Clock,
  CheckCircle,
  Github,
  Youtube,
  Twitter,
  Instagram,
  SendHorizonal,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { siteConfig } from "@/lib/constants";
import { useContactForm } from "@/hooks/useContactForm";

// ─── Types ─────────────────────────────────────────────────────────────────────

// ─── Constants ─────────────────────────────────────────────────────────────────

const SUBJECT_OPTIONS = [
  "Web Development Project",
  "AI/ML Integration",
  "Consulting & Code Review",
  "Course Related Query",
  "Mentoring & Teaching",
  "Other",
];

const BUDGET_OPTIONS = [
  "Under $500",
  "$500 - $1,000",
  "$1,000 - $5,000",
  "$5,000 - $10,000",
  "$10,000+",
  "Let's Discuss",
];

const SOCIAL_LINKS = [
  { icon: Github, href: siteConfig.social.github, color: "hover:text-white hover:border-slate-500" },
  { icon: Linkedin, href: siteConfig.social.linkedin, color: "hover:text-blue-400 hover:border-blue-500" },
  { icon: Youtube, href: siteConfig.social.youtube, color: "hover:text-red-400 hover:border-red-500" },
  { icon: Twitter, href: siteConfig.social.twitter, color: "hover:text-sky-400 hover:border-sky-500" },
  { icon: Instagram, href: siteConfig.social.instagram, color: "hover:text-pink-400 hover:border-pink-500" },
];

const CONTACT_CARDS = [
  {
    icon: Mail,
    title: "Email Me",
    value: siteConfig.email,
    hint: "Best for project inquiries",
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    value: "linkedin.com/in/summar-usman",
    hint: "Best for professional networking",
    href: siteConfig.social.linkedin,
  },
  {
    icon: MessageSquare,
    title: "Schedule Call",
    value: "Book a free 30-min call",
    hint: "Best for discussing large projects",
    href: "#",
  },
];

// ─── PKT Clock ─────────────────────────────────────────────────────────────────

function PKTClock() {
  const [time, setTime] = React.useState<string>("");

  React.useEffect(() => {
    function update() {
      const now = new Date();
      const pkt = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Karachi" })
      );
      setTime(
        pkt.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    }
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return <>{time}</>;
}

// ─── Form field wrapper ─────────────────────────────────────────────────────────

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
      <AlertCircle className="h-3 w-3" />
      {msg}
    </p>
  );
}

// ─── Main Section ───────────────────────────────────────────────────────────────

export default function ContactSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-10% 0px" });

  const {
    formData,
    errors,
    status,
    errorMessage,
    handleChange,
    handleSubmit,
    reset,
  } = useContactForm();

  const [shake, setShake] = React.useState(false);

  const inputCls =
    "w-full rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50";
  const selectCls = `${inputCls} cursor-pointer`;
  const labelCls = "mb-1.5 block text-xs font-medium text-slate-300";

  // Stagger for left cards
  const cardVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" as const, delay: i * 0.1 },
    }),
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-slate-900 py-20 text-white md:py-32"
    >
      {/* Subtle background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(148,163,184,1) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container relative mx-auto px-4 md:px-6 lg:px-8">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14 space-y-3 text-center"
        >
          <p className="text-xs font-semibold tracking-[0.35em] text-blue-400">
            — GET IN TOUCH
          </p>
          <h2 className="font-syne text-3xl font-black tracking-tight md:text-5xl">
            <span className="text-slate-50">Contact </span>
            <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-400 md:text-base">
            Have a project in mind or want to discuss an opportunity? I would
            love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* ── LEFT: Contact Info ── */}
          <div className="flex flex-col gap-6">
            {/* Contact cards */}
            {CONTACT_CARDS.map((card, i) => (
              <motion.a
                key={card.title}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="group block rounded-xl border border-slate-800 bg-slate-900/80 p-5 transition-all hover:border-blue-500/40 hover:bg-slate-800/80 hover:shadow-lg hover:shadow-blue-900/20"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400 transition-colors group-hover:bg-blue-600/25">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-white">
                      {card.title}
                    </p>
                    <p className="mt-0.5 truncate text-sm text-blue-300">
                      {card.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{card.hint}</p>
                  </div>
                </div>
              </motion.a>
            ))}

            {/* Social icons */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
              className="flex gap-3"
            >
              {SOCIAL_LINKS.map(({ icon: Icon, href, color }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-800/60 text-slate-400 transition-all hover:scale-110 hover:shadow-lg ${color}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </motion.div>

            {/* Working hours card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.38 }}
              className="rounded-xl border border-slate-800 bg-slate-900/80 p-5"
            >
              <div className="mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-400" />
                <span className="text-sm font-semibold text-white">
                  Working Hours
                </span>
              </div>
              <div className="space-y-1.5 text-sm text-slate-400">
                <div className="flex justify-between">
                  <span>Mon–Fri</span>
                  <span className="text-slate-300">9:00 AM – 6:00 PM PKT</span>
                </div>
                <div className="flex justify-between">
                  <span>Current PKT time</span>
                  <span className="font-medium text-blue-300">
                    <PKTClock />
                  </span>
                </div>
                <p className="pt-1 text-xs text-slate-500">
                  Available for urgent work on weekends
                </p>
              </div>
            </motion.div>

            {/* Quick response */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.45 }}
              className="flex items-center gap-2.5 text-sm text-slate-300"
            >
              <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-400" />
              I typically respond within 24 hours
            </motion.div>
          </div>

          {/* ── RIGHT: Contact Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.15 }}
          >
            <motion.form
              onSubmit={async (e) => {
                const prevStatus = status;
                await handleSubmit(e);
                if (prevStatus !== "error" && status === "error") {
                  setShake(true);
                  setTimeout(() => setShake(false), 600);
                }
              }}
              noValidate
              animate={shake ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl md:p-8"
            >
              {/* Row 1: First + Last name */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>
                    First Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                    placeholder="John"
                    className={`${inputCls} ${errors.firstName ? "border-red-500" : ""}`}
                  />
                  <FieldError msg={errors.firstName} />
                </div>
                <div>
                  <label className={labelCls}>
                    Last Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                    placeholder="Doe"
                    className={`${inputCls} ${errors.lastName ? "border-red-500" : ""}`}
                  />
                  <FieldError msg={errors.lastName} />
                </div>
              </div>

              {/* Row 2: Email + Phone */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="john@example.com"
                    className={`${inputCls} ${errors.email ? "border-red-500" : ""}`}
                  />
                  <FieldError msg={errors.email} />
                </div>
                <div>
                  <label className={labelCls}>Phone (optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="+1 234 567 8900"
                    className={inputCls}
                  />
                </div>
              </div>

              {/* Row 3: Subject */}
              <div>
                <label className={labelCls}>
                  Subject <span className="text-red-400">*</span>
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  className={`${selectCls} ${errors.subject ? "border-red-500" : ""}`}
                >
                  <option value="" disabled>
                    Select a subject...
                  </option>
                  {SUBJECT_OPTIONS.map((o) => (
                    <option key={o} value={o} className="bg-slate-800">
                      {o}
                    </option>
                  ))}
                </select>
                <FieldError msg={errors.subject} />
              </div>

              {/* Row 4: Budget */}
              <div>
                <label className={labelCls}>Budget Range</label>
                <select
                  value={formData.budgetRange}
                  onChange={(e) => handleChange("budgetRange", e.target.value)}
                  className={selectCls}
                >
                  <option value="" disabled>
                    Select budget range...
                  </option>
                  {BUDGET_OPTIONS.map((o) => (
                    <option key={o} value={o} className="bg-slate-800">
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              {/* Row 5: Message */}
              <div>
                <label className={labelCls}>
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Tell me about your project, timeline and any specific requirements..."
                  className={`${inputCls} resize-none ${errors.message ? "border-red-500" : ""}`}
                />
                <FieldError msg={errors.message} />
              </div>

              {/* Row 6: Checkbox */}
              <div>
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={formData.agreed}
                    onChange={(e) => handleChange("agreed", e.target.checked)}
                    className="mt-0.5 h-4 w-4 flex-shrink-0 accent-blue-600"
                  />
                  <span className="text-sm text-slate-400">
                    I agree to be contacted about this inquiry
                  </span>
                </label>
                <FieldError msg={errors.agreed} />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className={`mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed ${
                  status === "success"
                    ? "bg-emerald-600 text-white"
                    : status === "error"
                      ? "border border-red-500/40 bg-red-600/10 text-red-400"
                      : "bg-blue-600 text-white hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-900/40 disabled:opacity-60"
                }`}
              >
                {status === "idle" && (
                  <>
                    Send Message
                    <SendHorizonal className="h-4 w-4" />
                  </>
                )}
                {status === "loading" && (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                )}
                {status === "success" && (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    Message Sent! I will reply within 24 hours
                  </>
                )}
                {status === "error" && (
                  <>
                    <AlertCircle className="h-4 w-4" />
                    {errorMessage || "Failed to send. Please try email directly."}
                  </>
                )}
              </button>

              {/* Reset error state */}
              {status === "error" && (
                <button
                  type="button"
                  onClick={() => setShake(false)}
                  className="text-center text-xs text-slate-500 underline hover:text-slate-300"
                >
                  Try again
                </button>
              )}
            </motion.form>
          </motion.div>
        </div>
        {/* Success card */}
        {status === "success" && (
          <div className="mt-8 flex flex-col items-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
              <CheckCircle className="h-10 w-10 text-emerald-400 animate-pulse" />
            </div>
            <h3 className="text-lg font-semibold text-slate-50">
              Message Sent Successfully!
            </h3>
            <p className="mt-2 max-w-md text-sm text-slate-400">
              Thank you {formData.firstName || "so much"}! Check your email for confirmation. I will get back to you within 24 hours.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-4 inline-flex items-center rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-slate-700"
            >
              Send Another Message
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export { ContactSection };
