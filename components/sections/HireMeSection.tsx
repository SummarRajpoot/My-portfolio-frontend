"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Brain,
  BookOpen,
  Monitor,
  Mail,
  Linkedin,
  MessageSquare,
  Clock,
  Globe,
  Briefcase,
  Users,
  Star,
} from "lucide-react";
import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";

// ─── Service cards data ────────────────────────────────────────────────────────

const SERVICES = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Full stack apps with Next.js & FastAPI",
  },
  {
    icon: Brain,
    title: "AI Integration",
    desc: "LLMs, ML models and intelligent features",
  },
  {
    icon: BookOpen,
    title: "Tech Consulting",
    desc: "Architecture, code review and guidance",
  },
  {
    icon: Monitor,
    title: "Teaching & Mentoring",
    desc: "1-on-1 mentoring and team training",
  },
];

const MINI_STATS = [
  { icon: Briefcase, label: "20+ Projects Delivered" },
  { icon: Users, label: "10K+ Students Taught" },
  { icon: Star, label: "5.0 Average Rating" },
  { icon: Clock, label: "2 Years Remote Experience" },
];

const FLAGS = ["🇺🇸", "🇬🇧", "🇦🇪", "🇨🇦", "🇩🇪", "🇦🇺", "🇸🇬", "🇵🇰"];

// ─── Component ─────────────────────────────────────────────────────────────────

export default function HireMeSection() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  return (
    <section
      id="hireme"
      ref={ref}
      className="relative overflow-hidden bg-slate-950 py-20 text-white md:py-32"
    >
      {/* Dramatic gradient background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 100%, rgba(124,58,237,0.10) 0%, transparent 70%)",
        }}
      />
      {/* Grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container relative mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
          {/* ── LEFT COLUMN ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-8"
          >
            {/* Label */}
            <motion.div variants={itemVariants} className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              <span className="text-xs font-semibold tracking-[0.3em] text-green-400">
                — AVAILABLE FOR WORK
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div variants={itemVariants}>
              <h2 className="font-syne text-4xl font-bold leading-tight tracking-tight md:text-6xl">
                <span className="text-white">Let&apos;s Build Something</span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
                  Amazing Together
                </span>
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="max-w-lg text-base leading-relaxed text-slate-400"
            >
              I am available for freelance projects, full-time remote positions
              and consulting work. Whether you need a complete web application,
              API development, AI integration or technical guidance — I am here
              to help bring your vision to life.
            </motion.p>

            {/* Service cards 2×2 grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {SERVICES.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="group flex gap-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4 transition-all duration-200 hover:border-blue-500/40 hover:bg-slate-800/80 hover:shadow-lg hover:shadow-blue-900/20"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600/15 text-blue-400 transition-colors group-hover:bg-blue-600/25">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Availability */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-2.5"
            >
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Available from January 2024
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Clock className="h-4 w-4 text-slate-400" />
                Response within 24 hours
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Globe className="h-4 w-4 text-slate-400" />
                Working with clients worldwide
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT COLUMN: CTA Card ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.2 }}
          >
            <div
              className="rounded-2xl p-[1px] shadow-2xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(59,130,246,0.5) 0%, rgba(139,92,246,0.5) 100%)",
              }}
            >
              <div className="flex flex-col gap-6 rounded-2xl bg-slate-900 p-6 md:p-8">
                {/* Heading */}
                <h3 className="font-syne text-xl font-bold text-white">
                  Start a Project
                </h3>

                {/* Quick contact buttons */}
                <div className="flex flex-col gap-3">
                  <a href={`mailto:${siteConfig.email}`}>
                    <Button className="w-full bg-blue-600">
                      <Mail className="mr-2 h-4 w-4"/>
                      Send an Email
                    </Button>
                  </a>
                  <a href={siteConfig.social.linkedin}
                     target="_blank"
                     rel="noopener noreferrer">
                    <Button className="w-full bg-indigo-600">
                      <Linkedin className="mr-2 h-4 w-4"/>
                      Connect on LinkedIn
                    </Button>
                  </a>
                  <a
                    href="#"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-slate-500 hover:bg-slate-700 hover:text-white"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Schedule a Call
                  </a>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-slate-800" />
                  <span className="text-xs text-slate-500">
                    or fill the contact form below
                  </span>
                  <div className="h-px flex-1 bg-slate-800" />
                </div>

                {/* Mini stats */}
                <div className="grid grid-cols-2 gap-3">
                  {MINI_STATS.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-800/60 px-3 py-2"
                    >
                      <Icon className="h-4 w-4 flex-shrink-0 text-blue-400" />
                      <span className="text-xs text-slate-300">{label}</span>
                    </div>
                  ))}
                </div>

                {/* Trusted by flags */}
                <div className="border-t border-slate-800 pt-4">
                  <p className="mb-2 text-xs text-slate-500">
                    Trusted by companies from:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {FLAGS.map((flag) => (
                      <span
                        key={flag}
                        className="text-xl leading-none"
                        role="img"
                      >
                        {flag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    USA, UK, UAE, Canada, Germany, Australia &amp; more
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
