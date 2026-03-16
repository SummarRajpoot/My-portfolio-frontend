 "use client";

import * as React from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Clock,
  ExternalLink,
  Globe,
  Play,
  Star,
  Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";

type StatItem = {
  label: string;
  value: number;
  suffix?: string;
};

type CoursePlatform = "YouTube";

type Course = {
  id: number;
  title: string;
  description: string;
  platform: CoursePlatform;
  platformColor: string;
  url: string;
  thumbnailGradient: string;
  students: string;
  rating: number;
  reviews: number;
  duration: string;
  lectures: number;
  level: string;
  language: string;
  price: "Free" | "Paid";
  badge: string;
  badgeColor: string;
  topics: string[];
};

const STATS: StatItem[] = [
  { label: "Total Students", value: 10_000, suffix: "+" },
  { label: "Free Courses", value: 5, suffix: "+" },
  { label: "Average Rating", value: 4.8, suffix: "★" },
  { label: "Countries Reached", value: 50, suffix: "+" },
];

const COURSES: Course[] = [
  {
    id: 3,
    title: "Full Stack Web Development Bootcamp",
    description:
      "Zero to hero full stack bootcamp. HTML, CSS, JavaScript, React, Node.js, MongoDB, and deployment. Perfect for beginners who want to become job-ready developers.",
    platform: "YouTube",
    platformColor: "from-red-500 to-red-600",
    url: "#",
    thumbnailGradient: "from-violet-600 to-pink-700",
    students: "5,000+",
    rating: 4.7,
    reviews: 890,
    duration: "45 hours",
    lectures: 220,
    level: "Beginner",
    language: "Urdu",
    price: "Free",
    badge: "Free",
    badgeColor: "bg-green-500",
    topics: ["HTML/CSS", "JavaScript", "React", "Node.js", "MongoDB", "Deployment"],
  },
  {
    id: 5,
    title: "React.js Complete Guide 2024",
    description:
      "Complete React.js guide with hooks, context API, Redux, React Query, and testing. Build production-level React applications with best practices.",
    platform: "YouTube",
    platformColor: "from-red-500 to-red-600",
    url: "#",
    thumbnailGradient: "from-cyan-600 to-blue-700",
    students: "4,200+",
    rating: 4.9,
    reviews: 620,
    duration: "38 hours",
    lectures: 200,
    level: "Beginner to Advanced",
    language: "Urdu",
    price: "Free",
    badge: "Free",
    badgeColor: "bg-green-500",
    topics: ["React 18", "Hooks", "Redux", "React Query", "Testing", "TypeScript"],
  },
];

type FilterKey = "all" | "youtube";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Courses" },
  { key: "youtube", label: "YouTube" },
];

function useCountUp(target: number, duration = 1.2) {
  const [value, setValue] = React.useState(0);
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });

  React.useEffect(() => {
    if (!inView) return;

    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const next = target % 1 === 0 ? Math.floor(progress * target) : progress * target;
      setValue(next);
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [inView, target, duration]);

  return { ref, value };
}

function CoursesSection() {
  const [filter, setFilter] = React.useState<FilterKey>("all");

  const filteredCourses = COURSES.filter((course) => {
    switch (filter) {
      case "youtube":
        return course.platform === "YouTube";
      default:
        return true;
    }
  });

  return (
    <section
      id="courses"
      className="bg-slate-950 py-20 text-white md:py-32"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 space-y-3 text-center md:mb-10">
          <p className="text-xs font-semibold tracking-[0.35em] text-blue-400">
            — COURSES &amp; TEACHING
          </p>
          <h2 className="font-syne text-3xl font-bold tracking-tight md:text-4xl">
            <span className="text-slate-50">Free Courses on </span>
            <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-purple-400 bg-clip-text text-transparent">
              YouTube
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-400 md:text-base">
            Learn for free — practical project-based courses in Urdu.
          </p>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-sm backdrop-blur md:mb-12 md:p-6"
        >
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {STATS.map((stat, index) => (
              <Stat key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {FILTERS.map((item) => {
            const isActive = filter === item.key;
            return (
              <Button
                key={item.key}
                type="button"
                size="sm"
                variant={isActive ? "default" : "ghost"}
                className={
                  isActive
                    ? "rounded-full bg-blue-600 px-4 text-white hover:bg-blue-500"
                    : "rounded-full border border-slate-700 bg-slate-900/40 px-4 text-slate-200 hover:border-slate-500 hover:bg-slate-800/60"
                }
                onClick={() => setFilter(item.key)}
              >
                {item.label}
              </Button>
            );
          })}
        </div>

        <div className="text-center py-20">
          <BookOpen size={64} 
            className="text-slate-600 mx-auto mb-4"/>
          <h3 className="text-xl font-bold text-white mb-2">
            Courses Coming Soon
          </h3>
          <p className="text-slate-400">
            YouTube courses coming soon. 
            Subscribe to get notified!
          </p>
          <a 
            href={siteConfig.social.youtube}
            target="_blank"
            className="mt-6 inline-flex items-center gap-2 
              px-6 py-3 bg-red-600 hover:bg-red-700 
              rounded-xl text-white font-medium transition-all"
          >
            <Youtube size={20} />
            Subscribe on YouTube
          </a>
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="mt-12 rounded-2xl bg-gradient-to-r from-blue-600 via-sky-500 to-purple-600 p-[1px]"
        >
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-slate-950 px-6 py-6 text-center md:flex-row md:text-left">
            <div>
              <h3 className="font-syne text-xl font-semibold text-white md:text-2xl">
                Want to Learn More?
              </h3>
              <p className="mt-1 max-w-xl text-sm text-slate-200 md:text-base">
                Follow me on YouTube for free tutorials and practical project code.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-8 text-sm font-medium text-white transition-all hover:bg-red-500 active:scale-95"
              >
                <Play className="h-4 w-4" />
                YouTube Channel
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

type StatProps = {
  stat: StatItem;
  index: number;
};

function Stat({ stat, index }: StatProps) {
  const { ref, value } = useCountUp(stat.value, 1.2 + index * 0.1);

  const display =
    stat.value % 1 === 0
      ? Math.floor(value).toLocaleString()
      : value.toFixed(1);

  return (
    <div className="flex items-center gap-3">
      <div>
        <span
          ref={ref}
          className="block text-xl font-semibold text-white md:text-2xl"
        >
          {display}
          {stat.suffix}
        </span>
        <span className="text-xs text-slate-400">{stat.label}</span>
      </div>
    </div>
  );
}

type CourseCardProps = {
  course: Course;
};

function CourseCard({ course }: CourseCardProps) {
  const icon = <Youtube className="h-10 w-10 text-white" />;
  const topicsToShow = course.topics.slice(0, 4);
  const remaining = course.topics.length - topicsToShow.length;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-sm backdrop-blur transition-transform transition-shadow hover:-translate-y-1.5 hover:border-blue-500/70 hover:shadow-xl hover:shadow-blue-900/40"
    >
      {/* Thumbnail */}
      <div className={`relative h-52 bg-gradient-to-br ${course.thumbnailGradient}`}>
        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-black/40" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span
            className={`rounded-full bg-gradient-to-r ${course.platformColor} px-3 py-1 text-xs font-semibold text-white shadow`}
          >
            {course.platform}
          </span>
        </div>
        <div className="absolute right-4 top-4">
          <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-100">
            {course.price}
          </span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/20 backdrop-blur">
            {icon}
          </div>
        </div>
        <div className="absolute left-4 bottom-4">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold text-white shadow ${course.badgeColor} ${
              course.badge === "Best Seller" ? "animate-pulse" : ""
            }`}
          >
            {course.badge}
          </span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
          <a
            href={course.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-xl bg-white/90 px-3 text-sm font-medium text-slate-900 transition-all hover:bg-white active:scale-95"
          >
            View Course
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-200">
            {course.level}
          </span>
          <span className="text-[11px] text-slate-400">
            {course.students} students
          </span>
        </div>

        <h3 className="line-clamp-2 text-base font-semibold text-white md:text-lg">
          {course.title}
        </h3>
        <p className="line-clamp-3 text-sm text-slate-400">
          {course.description}
        </p>

        {/* Stats row */}
        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-300">
          <span className="flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-400" />
            <span>{course.rating.toFixed(1)}</span>
            <span className="text-slate-500">
              ({course.reviews.toLocaleString()} reviews)
            </span>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            <span>{course.duration}</span>
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5 text-slate-400" />
            <span>{course.lectures} lectures</span>
          </span>
        </div>

        {/* Language + level */}
        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-300">
          <span className="flex items-center gap-1">
            <Globe className="h-3.5 w-3.5 text-slate-400" />
            <span>{course.language}</span>
          </span>
          <span className="flex items-center gap-1">
            <BarChart3 className="h-3.5 w-3.5 text-slate-400" />
            <span>{course.level}</span>
          </span>
        </div>

        {/* Topics */}
        <div className="mt-2 flex flex-wrap gap-2">
          {topicsToShow.map((topic) => (
            <span
              key={topic}
              className="rounded-full bg-slate-900 px-2 py-1 text-[11px] text-slate-300"
            >
              {topic}
            </span>
          ))}
          {remaining > 0 && (
            <span className="rounded-full bg-slate-900 px-2 py-1 text-[11px] text-slate-400">
              +{remaining} more
            </span>
          )}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="border-t border-slate-800 bg-slate-900/90 p-4">
        <a
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-3 text-sm font-medium text-white transition-all hover:bg-red-500 active:scale-95"
        >
          Watch Free on YouTube
          <Play className="h-4 w-4" />
        </a>
      </div>
    </motion.article>
  );
}

export default CoursesSection;

