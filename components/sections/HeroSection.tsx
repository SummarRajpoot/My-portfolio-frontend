"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Download,
  Briefcase,
  Github,
  Linkedin,
  Youtube,
  Twitter,
  Mail,
  ChevronDown,
  Code2,
  Cpu,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { siteConfig } from "@/lib/constants";

type StatProps = {
  label: string;
  value: number;
  suffix?: string;
  duration?: number;
};

function useCountUp(target: number, duration = 1.2) {
  const [value, setValue] = React.useState(0);
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-20% 0px" });

  React.useEffect(() => {
    if (!isInView) return;

    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const next = Math.floor(progress * target);
      setValue(next);
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [isInView, target, duration]);

  return { ref, value };
}

function Stat({ label, value, suffix = "+", duration }: StatProps) {
  const { ref, value: animated } = useCountUp(value, duration);

  return (
    <div className="flex flex-col items-start gap-1">
      <span
        ref={ref}
        className="text-2xl font-semibold text-white md:text-3xl lg:text-4xl"
      >
        {animated}
        {suffix}
      </span>
      <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </span>
    </div>
  );
}

const TITLES = [
  "Full Stack Developer",
  "Software Engineer",
  "AI & ML Engineer",
  "Tech Educator",
  "Open Source Contributor",
] as const;

type Title = (typeof TITLES)[number];

export default function HeroSection() {
  const [activeTitleIndex, setActiveTitleIndex] = React.useState(0);
  const [displayedText, setDisplayedText] = React.useState<string>(TITLES[0]);
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const fullText = TITLES[activeTitleIndex];
    const current = displayedText;

    let timeout = 120;

    if (!isDeleting && current.length < fullText.length) {
      setDisplayedText(
        fullText.slice(0, Math.min(current.length + 1, fullText.length))
      );
    } else if (!isDeleting && current.length === fullText.length) {
      timeout = 2000;
      setIsDeleting(true);
    } else if (isDeleting && current.length > 0) {
      setDisplayedText(fullText.slice(0, Math.max(current.length - 1, 0)));
    } else if (isDeleting && current.length === 0) {
      setIsDeleting(false);
      setActiveTitleIndex((prev) => (prev + 1) % TITLES.length);
    }

    const id = window.setTimeout(() => {
      setDisplayedText((prev) => prev);
    }, timeout);

    return () => window.clearTimeout(id);
  }, [activeTitleIndex, displayedText, isDeleting]);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0F172A] text-white"
      style={{ minHeight: "100vh" }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-72 w-72 rounded-full bg-gradient-to-tr from-blue-500/40 via-sky-400/20 to-purple-500/30 blur-3xl filter animate-[pulse_10s_ease-in-out_infinite]" />
        <div className="absolute bottom-0 right-[-5rem] h-80 w-80 rounded-full bg-gradient-to-tr from-purple-500/40 via-indigo-500/20 to-pink-500/30 blur-3xl filter animate-[pulse_12s_ease-in-out_infinite]" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.15) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10">
        <div className="container mx-auto flex min-h-screen flex-col px-4 py-24 md:px-6 lg:px-8">
          <div className="grid flex-1 items-center gap-12 md:gap-16 lg:grid-cols-[3fr,2fr]">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/5 px-3 py-1 text-xs font-medium text-emerald-300 shadow-sm backdrop-blur">
                <span className="mr-2 inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <span>Available for hire</span>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-400">
                  Hi, I&apos;m
                </p>
                <h1 className="font-syne text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  <span className="block text-white">Muhammad Summar</span>
                  <span className="block bg-gradient-to-r from-blue-400 via-sky-400 to-purple-400 bg-clip-text text-transparent">
                    Usman Nasir
                  </span>
                </h1>

                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-sky-200 backdrop-blur">
                  <Sparkles className="h-4 w-4 text-sky-300" />
                  <span className="font-medium">
                    {displayedText}
                    <span className="ml-0.5 inline-block h-4 w-[1px] animate-pulse bg-sky-200 align-middle" />
                  </span>
                </div>
              </div>

              <p className="max-w-xl text-base text-slate-300 md:text-lg">
                Passionate software engineer with expertise in building scalable
                web applications, AI solutions, and educating the next
                generation of developers. Based in Pakistan, working with
                clients worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-6 rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4 shadow-sm backdrop-blur-lg md:gap-10 md:p-6">
                <Stat label="Years Experience" value={2} />
                <div className="hidden h-10 w-px bg-slate-700/70 md:block" />
                <Stat label="Projects Completed" value={2} />
                <div className="hidden h-10 w-px bg-slate-700/70 md:block" />
                <Stat label="Students Taught" value={100} suffix="+" />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => {
                    const element = document.getElementById('projects')
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                  View My Work
                  <ArrowRight size={16}/>
                </button>
                <a
                  href="/cv/Muhammad-Summar-Usman-Nasir-CV.pdf"
                  download="Muhammad-Summar-Usman-Nasir-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="lg" className="border-slate-600 bg-transparent text-slate-100 hover:border-slate-400 hover:bg-slate-800/60">
                    <Download size={16} className="mr-2"/>
                    Download CV
                  </Button>
                </a>
                <button
                  onClick={() => {
                    const element = document.getElementById('contact')
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-emerald-500/70 bg-emerald-500/5 px-6 py-3 text-sm font-medium text-emerald-200 shadow transition-colors hover:border-emerald-400 hover:bg-emerald-500/15 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                  <Briefcase size={16} className="mr-2"/>
                  Hire Me
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-slate-400">
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
                  Connect
                </span>
                <div className="flex items-center gap-2">
                  <a href={siteConfig.social.github} 
                     target="_blank" rel="noopener noreferrer"
                     className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-300 transition-transform transition-colors hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-500/10 hover:text-sky-300">
                    <Github size={20}/>
                  </a>
                  <a href={siteConfig.social.linkedin}
                     target="_blank" rel="noopener noreferrer"
                     className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-300 transition-transform transition-colors hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-500/10 hover:text-sky-300">
                    <Linkedin size={20}/>
                  </a>
                  <a href={siteConfig.social.youtube}
                     target="_blank" rel="noopener noreferrer"
                     className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-300 transition-transform transition-colors hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-500/10 hover:text-sky-300">
                    <Youtube size={20}/>
                  </a>
                  <a href={`mailto:${siteConfig.contact.email}`}
                     className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-300 transition-transform transition-colors hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-500/10 hover:text-sky-300">
                    <Mail size={20}/>
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="relative flex items-center justify-center"
            >
              <div className="relative flex h-[260px] w-[260px] items-center justify-center rounded-full border border-slate-700/70 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 shadow-2xl shadow-blue-900/40 sm:h-[280px] sm:w-[280px] lg:h-[320px] lg:w-[320px] overflow-visible">
                <div className="absolute inset-[-3px] rounded-full bg-gradient-to-tr from-blue-500 via-sky-400 to-purple-500 opacity-80 blur-sm" />
                <div className="relative w-[280px] h-[280px] rounded-full overflow-hidden ring-4 ring-blue-500/50">
                  <Image
                    src="/images/m-summar-photo.jpg"
                    alt="Muhammad Summar Usman Nasir"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>

                <FloatingBadge position="top-left">
                  <Code2 size={14} className="text-sky-400" />
                  <span>React</span>
                </FloatingBadge>

                <FloatingBadge position="top-right">
                  <Code2 size={14} className="text-blue-400" />
                  <span>Next.js</span>
                </FloatingBadge>

                <FloatingBadge position="bottom-left">
                  <Code2 size={14} className="text-emerald-500" />
                  <span>FastAPI</span>
                </FloatingBadge>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.25 }}
                className="absolute -bottom-10 right-2 w-[260px] max-w-full rounded-xl border border-slate-700/80 bg-slate-900/90 p-4 text-xs text-slate-200 shadow-xl backdrop-blur md:-bottom-14 md:right-4 md:w-[280px]"
              >
                <div className="mb-2 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </div>
                <pre className="font-mono text-[11px] leading-relaxed text-slate-100">
                  <span className="text-sky-300">const</span>{" "}
                  <span className="text-emerald-300">developer</span>{" "}
                  <span className="text-sky-300">=</span>{" "}
                  <span className="text-slate-200">{"{"}</span>
                  {"\n  "}
                  <span className="text-sky-300">name</span>
                  <span className="text-slate-200">: </span>
                  <span className="text-amber-300">&quot;Summar&quot;</span>,
                  {"\n  "}
                  <span className="text-sky-300">skills</span>
                  <span className="text-slate-200">: [</span>
                  <span className="text-amber-300">&quot;React&quot;</span>
                  <span className="text-slate-200">, </span>
                  <span className="text-amber-300">&quot;FastAPI&quot;</span>
                  <span className="text-slate-200">, </span>
                  <span className="text-amber-300">&quot;AI&quot;</span>
                  <span className="text-slate-200">],</span>
                  {"\n  "}
                  <span className="text-sky-300">available</span>
                  <span className="text-slate-200">: </span>
                  <span className="text-emerald-400">true</span>
                  {"\n"}
                  <span className="text-slate-200">{"};"}</span>
                </pre>
              </motion.div>
            </motion.div>
          </div>

          <div className="mt-10 flex justify-center md:mt-12">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-col items-center gap-2 text-xs text-slate-400"
            >
              <span className="uppercase tracking-[0.25em]">Scroll</span>
              <div className="flex flex-col items-center gap-1">
                <div className="h-10 w-6 rounded-full border border-slate-600/80 p-1">
                  <div className="h-full w-full animate-bounce rounded-full bg-slate-300" />
                </div>
                <ChevronDown className="h-4 w-4 animate-bounce text-slate-300" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

type FloatingBadgeProps = {
  children: React.ReactNode;
  position: "top-left" | "top-right" | "bottom-left";
};

function FloatingBadge({ children, position }: FloatingBadgeProps) {
  const base =
    "absolute flex items-center gap-1.5 bg-slate-800 border border-slate-600 rounded-full px-3 py-1.5 text-sm font-medium text-white shadow-lg backdrop-blur-sm";

  const posClass =
    position === "top-left"
      ? "-left-4 -top-4 sm:-left-6 sm:-top-6"
      : position === "top-right"
        ? "-right-4 -top-4 sm:-right-6 sm:-top-6"
        : "-left-4 bottom-0 sm:-left-6 sm:-bottom-4";

  return (
    <motion.div
      className={`${base} ${posClass}`}
      animate={{ y: [0, -8, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

type SocialIconProps = {
  href: string;
  label: string;
  children: React.ReactNode;
};

function SocialIcon({ href, label, children }: SocialIconProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-300 transition-transform transition-colors hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-500/10 hover:text-sky-300"
    >
      {children}
    </a>
  );
}

