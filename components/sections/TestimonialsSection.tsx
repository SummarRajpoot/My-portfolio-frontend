"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────

import { testimonialsApi, type TestimonialResponse } from "@/lib/api/testimonials-api";
import { TestimonialCardSkeleton } from "@/components/ui/SkeletonCard";

type TestimonialType = "client" | "student";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  country: string;
  flag: string;
  message: string;
  rating: number;
  avatarInitials: string;
  avatarGradient: string;
  type: TestimonialType;
  project: string;
}

type FilterTab = "All" | "Clients" | "Students";

// ─── Data (from API) ───────────────────────────────────────────────────────────

const FILTER_TABS: FilterTab[] = ["All", "Clients", "Students"];

const STATS = [
  { value: "100%", label: "Client Satisfaction" },
  { value: "5.0★", label: "Average Rating" },
  { value: "10K+", label: "Happy Students" },
  { value: "20+", label: "Countries" },
];

// ─── Stars ─────────────────────────────────────────────────────────────────────

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
        />
      ))}
    </div>
  );
}

// ─── Marquee Card ───────────────────────────────────────────────────────────────

function MarqueeCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div
      className="group mx-3 flex w-[360px] flex-shrink-0 flex-col gap-4 rounded-2xl border border-slate-700/60 bg-slate-800/80 p-5 shadow-lg backdrop-blur-sm"
      style={{
        borderTop: `2px solid transparent`,
        backgroundImage: `linear-gradient(rgb(30 41 59 / 0.8), rgb(30 41 59 / 0.8)), linear-gradient(to right, var(--tw-gradient-stops))`,
      }}
    >
      {/* Top: avatar + stars */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.avatarGradient} text-sm font-bold text-white shadow`}
          >
            {testimonial.avatarInitials}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              {testimonial.name}
            </p>
            <p className="text-xs text-slate-400">
              {testimonial.role} · {testimonial.company}
            </p>
          </div>
        </div>
        <Stars count={testimonial.rating} />
      </div>

      {/* Country */}
      <p className="text-xs text-slate-500">
        {testimonial.flag} {testimonial.country}
      </p>

      {/* Message */}
      <p className="line-clamp-4 text-sm italic leading-relaxed text-slate-300">
        &ldquo;{testimonial.message}&rdquo;
      </p>

      {/* Project badge */}
      <div className="mt-auto">
        <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
          {testimonial.project}
        </span>
      </div>
    </div>
  );
}

// ─── Marquee Row ───────────────────────────────────────────────────────────────

function MarqueeRow({
  items,
  direction,
}: {
  items: Testimonial[];
  direction: "left" | "right";
}) {
  // Duplicate for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="group/marquee relative overflow-hidden py-2">
      <div
        className={`flex ${
          direction === "left"
            ? "animate-marquee-left"
            : "animate-marquee-right"
        } group-hover/marquee:[animation-play-state:paused]`}
        style={{
          width: "max-content",
          animation: `${
            direction === "left" ? "scrollLeft" : "scrollRight"
          } 45s linear infinite`,
        }}
      >
        {doubled.map((t, i) => (
          <MarqueeCard key={`${t.name}-${i}`} testimonial={t} />
        ))}
      </div>
    </div>
  );
}

// ─── Featured Testimonial ──────────────────────────────────────────────────────

function FeaturedTestimonial({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative mx-auto mt-16 max-w-3xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl md:p-12"
    >
      {/* Big background quote */}
      <Quote
        className="pointer-events-none absolute left-6 top-6 h-24 w-24 text-blue-500/10"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center gap-6 text-center">
        <Stars count={testimonial.rating} />

        <p className="text-lg font-medium italic leading-relaxed text-white md:text-xl">
          &ldquo;{testimonial.message}&rdquo;
        </p>

        <div className="flex flex-col items-center gap-2">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.avatarGradient} text-lg font-bold text-white shadow-lg`}
          >
            {testimonial.avatarInitials}
          </div>
          <p className="font-syne text-base font-bold text-white">
            {testimonial.name}
          </p>
          <p className="text-sm text-slate-400">
            {testimonial.role} · {testimonial.company}
          </p>
          <p className="text-sm text-slate-500">
            {testimonial.flag} {testimonial.country}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Section ───────────────────────────────────────────────────────────────

export default function TestimonialsSection() {
  const [activeFilter, setActiveFilter] = React.useState<FilterTab>("All");
  const [testimonials, setTestimonials] = React.useState<Testimonial[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15% 0px" });

  React.useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const res = await testimonialsApi.getAllTestimonials();
        if (!controller.signal.aborted) {
          const mapped: Testimonial[] = res.map((t: TestimonialResponse) => ({
            name: t.name,
            role: t.role ?? "",
            company: t.company ?? "",
            country: t.country ?? "",
            flag: t.flag ?? "",
            message: t.message,
            rating: t.rating,
            avatarInitials: t.avatar_initials ?? "",
            avatarGradient: t.avatar_gradient ?? "from-slate-500 to-slate-700",
            type: (t.type as TestimonialType) ?? "client",
            project: t.project ?? "",
          }));
          setTestimonials(mapped);
          setLoading(false);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        // eslint-disable-next-line no-console
        console.error("Failed to load testimonials", err);
        setError("Failed to load testimonials. Please try again.");
        setLoading(false);
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, []);

  const filtered = React.useMemo<Testimonial[]>(() => {
    if (activeFilter === "All") return testimonials;
    if (activeFilter === "Clients") return testimonials.filter((t) => t.type === "client");
    return testimonials.filter((t) => t.type === "student");
  }, [activeFilter, testimonials]);

  const row1 = filtered.slice(0, Math.ceil(filtered.length / 2));
  const row2 = filtered.slice(Math.ceil(filtered.length / 2));
  const paddedRow1 = row1.length < 3 ? [...row1, ...row1, ...row1] : row1;
  const paddedRow2 = row2.length < 3 ? [...row2, ...row2, ...row2] : row2;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative overflow-hidden bg-slate-950 py-20 text-white md:py-32"
    >
      {/* CSS keyframes injected inline */}
      <style>{`
        @keyframes scrollLeft {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes scrollRight {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
      `}</style>

      {/* Background dots */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(148,163,184,1) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto px-4 md:px-6 lg:px-8">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 space-y-3 text-center"
        >
          <p className="text-xs font-semibold tracking-[0.35em] text-blue-400">
            — TESTIMONIALS
          </p>
          <h2 className="font-syne text-3xl font-black tracking-tight md:text-5xl">
            <span className="text-slate-50">What Clients &amp; </span>
            <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              Students Say
            </span>
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-400 md:text-base">
            Real feedback from people I have worked with and taught around the
            world
          </p>
        </motion.div>

        {/* ── Stats Row ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="container mx-auto mb-10"
        >
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 md:grid-cols-4 md:p-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
                <span className="font-syne text-2xl font-black text-white md:text-3xl">
                  {stat.value}
                </span>
                <span className="text-xs text-slate-400">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Filter Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
          className="mb-10 flex justify-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                    : "border border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-500 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </motion.div>

        {/* ── Loading State ── */}
        {loading && (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <TestimonialCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* ── Error State ── */}
        {/* ── Error State ── */}
        {!loading && error && (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <p className="text-sm text-red-400">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500"
            >
              Retry
            </button>
          </div>
        )}

        {/* ── Testimonials Display ── */}
        {!loading && !error && filtered.length > 0 && (
          <div className="space-y-4">
            <MarqueeRow items={paddedRow1} direction="left" />
            <MarqueeRow items={paddedRow2} direction="right" />
          </div>
        )}

        {/* ── Empty state (Coming Soon) ── */}
        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20">
            <Star size={64} 
              className="text-slate-600 mx-auto mb-4"/>
            <h3 className="text-xl font-bold text-white mb-2">
              Testimonials Coming Soon
            </h3>
            <p className="text-slate-400">
              Currently collecting feedback from clients 
              and students.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export { TestimonialsSection };
