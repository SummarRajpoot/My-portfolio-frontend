"use client";

import * as React from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Github, ExternalLink, Star, Users, Clock, Zap, Award } from "lucide-react";

import { siteConfig } from "@/lib/constants";
import { projectsApi, type ProjectResponse } from "@/lib/api/projects-api";
import { ProjectCardSkeleton } from "@/components/ui/SkeletonCard";
import { Button } from "@/components/ui/button";

// ─── Types ────────────────────────────────────────────────────────────────────

type ProjectCategory = "All" | "Full Stack" | "AI/ML" | "DevOps";

const FILTER_TABS: ProjectCategory[] = ["All", "Full Stack", "AI/ML", "DevOps"];

interface EnhancedProject extends ProjectResponse {
  techStack: string[];
  stats: { users: string; rating: string; duration: string };
  gradient: string;
  isReal?: boolean;
  badge?: string;
  badgeColor?: string;
}

const REAL_PROJECTS: EnhancedProject[] = [
  {
    id: 991,
    title: "Universal Translator Agent",
    description: "AI-powered full-stack translation tool built as part of Agentic AI course at SMIT. Translates between multiple languages using AI agents. Built from ground up with real-world production deployment.",
    tech_stack: ["Python", "Streamlit", "AI Agents", "LangChain", "SMIT"],
    techStack: ["Python", "Streamlit", "AI Agents", "LangChain", "SMIT"],
    category: "AI/ML",
    featured: true,
    isReal: true,
    live_url: "https://universal-translator-summar.streamlit.app/",
    github_url: "https://github.com/SummarRajpoot/universal-translator-agent",
    gradient: "from-blue-600 to-cyan-600",
    badge: "Live Project",
    badgeColor: "bg-green-500",
    stats: { users: "Active", rating: "5.0", duration: "SMIT Project" },
    order_index: 0,
    published: true,
    created_at: new Date().toISOString()
  },
  {
    id: 992,
    title: "AI Job Alert Agent",
    description: "Fully automated job search agent that fetches international jobs daily, matches with CV using AI, sends alerts via Email & WhatsApp, filters duplicates, tracks applications and sends weekly summaries.",
    tech_stack: ["Python", "Flask", "Twilio", "Gmail API", "Remotive API", "RemoteOK API"],
    techStack: ["Python", "Flask", "Twilio", "Gmail API", "Remotive API", "RemoteOK API"],
    category: "AI/ML",
    featured: true,
    isReal: true,
    live_url: "",
    github_url: "https://github.com/SummarRajpoot/job-alert-agent",
    gradient: "from-purple-600 to-pink-600",
    badge: "AI Agent",
    badgeColor: "bg-purple-500",
    stats: { users: "Personal Use", rating: "5.0", duration: "SMIT Project" },
    order_index: 0,
    published: true,
    created_at: new Date().toISOString()
  }
];

// ─── Animated Count ───────────────────────────────────────────────────────────

function AnimatedStat({ value, label, icon }: { value: string; label: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-blue-400">{icon}</span>
      <span className="text-sm font-semibold text-white">{value}</span>
      <span className="text-xs text-slate-400">{label}</span>
    </div>
  );
}

// ─── Featured Card ────────────────────────────────────────────────────────────

function FeaturedCard({
  project,
  index,
}: {
  project: EnhancedProject;
  index: number;
}) {
  const orderNum = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
      className={`group relative overflow-hidden rounded-2xl border ${project.isReal ? 'border-yellow-500/50 shadow-yellow-500/10 ring-1 ring-yellow-500/20' : 'border-slate-800'} bg-slate-900 shadow-xl`}
    >
      {project.isReal && (
        <div className="absolute top-0 right-0 z-20 overflow-hidden rounded-bl-xl">
          <div className="bg-yellow-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
            Real Project
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row">
        {/* ── Gradient Panel ── */}
        <div
          className={`relative flex min-h-[220px] flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br ${project.gradient} p-6 lg:min-h-[300px] lg:w-[58%] lg:p-8`}
        >
          {/* Huge faded number */}
          <span
            className="pointer-events-none absolute -bottom-4 -right-2 select-none font-syne text-[9rem] font-black leading-none text-white/10 lg:text-[12rem]"
            aria-hidden="true"
          >
            {orderNum}
          </span>

          {/* Gold badge */}
          <div className="flex items-start justify-between">
            <span className={`inline-flex items-center gap-1.5 rounded-full border border-yellow-400/40 bg-yellow-400/10 px-3 py-1 text-xs font-semibold text-yellow-300`}>
              <Star className="h-3 w-3 fill-yellow-300 text-yellow-300" />
              Featured Project
            </span>
            {project.badge && (
              <span className={`inline-flex items-center gap-1.5 rounded-full ${project.badgeColor || 'bg-blue-500'} px-3 py-1 text-[10px] font-bold text-white shadow-lg`}>
                {project.badge === "Live Project" && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                )}
                {project.badge}
              </span>
            )}
          </div>

          {/* Floating tech badges */}
          <div className="relative z-10 mt-auto flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* ── Content Panel ── */}
        <div className="flex flex-col justify-between gap-5 p-6 lg:w-[42%] lg:p-8">
          <div className="space-y-4">
            {/* Category */}
            <span className="inline-block rounded-full border border-blue-500/40 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
              {project.category}
            </span>

            {/* Title */}
            <h3 className="font-syne text-xl font-bold text-white md:text-2xl flex items-center gap-2">
              {project.title}
              {project.isReal && <Award className="h-5 w-5 text-yellow-400" />}
            </h3>

            {/* Description */}
            <p className="line-clamp-4 text-sm leading-relaxed text-slate-400">
              {project.description}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 border-t border-slate-800 pt-4">
              <AnimatedStat
                value={project.stats.users}
                label="users"
                icon={<Users className="h-3.5 w-3.5" />}
              />
              <AnimatedStat
                value={project.stats.rating}
                label="rating"
                icon={<Star className="h-3.5 w-3.5" />}
              />
              <AnimatedStat
                value={project.stats.duration}
                label=""
                icon={<Clock className="h-3.5 w-3.5" />}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            {project.title === "Universal Translator Agent" ? (
              <>
                <a
                  href="https://universal-translator-summar.streamlit.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <ExternalLink size={16} className="mr-2"/>
                    Live Demo
                  </Button>
                </a>
                <a
                  href="https://github.com/SummarRajpoot/universal-translator-agent"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline">
                    <Github size={16} className="mr-2"/>
                    View Code
                  </Button>
                </a>
              </>
            ) : project.title === "AI Job Alert Agent" ? (
              <a
                href="https://github.com/SummarRajpoot/job-alert-agent"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline">
                  <Github size={16} className="mr-2"/>
                  View Code
                </Button>
              </a>
            ) : (
              <>
                <a
                  href={project.github_url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-700"
                >
                  <Github className="h-3.5 w-3.5" />
                  View Code
                </a>
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-500"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Regular Card ─────────────────────────────────────────────────────────────

function RegularCard({
  project,
  index,
}: {
  project: EnhancedProject;
  index: number;
}) {
  const orderNum = String(project.id).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border ${project.isReal ? 'border-yellow-500/40 ring-1 ring-yellow-500/20' : 'border-slate-800'} bg-slate-900 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:border-slate-600 hover:shadow-2xl`}
    >
      {/* Banner */}
      {project.isReal && (
        <div className="absolute top-0 right-0 z-20">
          <div className="bg-yellow-500 px-2 py-0.5 text-[9px] font-bold uppercase text-black">
            Real Project
          </div>
        </div>
      )}

      {/* Hover glow ring */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-inset ring-white/10 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Gradient Header */}
      <div
        className={`relative flex h-[120px] items-end overflow-hidden bg-gradient-to-br ${project.gradient} p-4`}
      >
        <span
          className="pointer-events-none absolute -right-2 -top-2 select-none font-syne text-[5.5rem] font-black leading-none text-white/10"
          aria-hidden="true"
        >
          {orderNum}
        </span>
        <div className="relative z-10 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-300">
              {project.category}
            </span>
            {project.badge && (
              <span className={`inline-flex items-center gap-1 rounded-full ${project.badgeColor || 'bg-blue-500'} px-2 py-0.5 text-[9px] font-bold text-white`}>
                {project.badge}
              </span>
            )}
          </div>
          <h3 className="font-syne text-base font-bold text-white leading-snug">
            {project.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-slate-400">
            {project.description}
          </p>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap gap-3 border-t border-slate-800 pt-3">
          <AnimatedStat
            value={project.stats.users}
            label="users"
            icon={<Users className="h-3 w-3" />}
          />
          <AnimatedStat
            value={project.stats.rating}
            label="★"
            icon={null}
          />
          <AnimatedStat
            value={project.stats.duration}
            label=""
            icon={<Clock className="h-3 w-3" />}
          />
        </div>

        {/* Tech pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300 transition-colors group-hover:bg-slate-700/80"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-auto flex gap-2 pt-1">
          {project.title === "Universal Translator Agent" ? (
            <>
              <a
                href="https://universal-translator-summar.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-blue-600 hover:bg-blue-700 h-9 text-[11px] px-3">
                  <ExternalLink size={16} className="mr-2"/>
                  Live Demo
                </Button>
              </a>
              <a
                href="https://github.com/SummarRajpoot/universal-translator-agent"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="h-9 text-[11px] px-3">
                  <Github size={16} className="mr-2"/>
                  View Code
                </Button>
              </a>
            </>
          ) : project.title === "AI Job Alert Agent" ? (
            <a
              href="https://github.com/SummarRajpoot/job-alert-agent"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="h-9 text-[11px] px-3">
                <Github size={16} className="mr-2"/>
                View Code
              </Button>
            </a>
          ) : (
            <>
              <a
                href={project.github_url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-700"
              >
                <Github className="h-3 w-3" />
                Code
              </a>
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-500"
                >
                  <ExternalLink className="h-3 w-3" />
                  Live
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = React.useState<ProjectCategory>("All");
  const [projects, setProjects] = React.useState<ProjectResponse[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const res = await projectsApi.getAllProjects();
        if (!controller.signal.aborted) {
          setProjects(res);
          setLoading(false);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error("Failed to load projects", err);
        setError("Failed to load projects. Please try again.");
        setLoading(false);
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, []);

  const mappedProjects = React.useMemo(() => {
    const enhance = (p: ProjectResponse) => ({
      ...p,
      techStack: p.tech_stack,
      stats: {
        users: p.stats_users ?? "",
        rating: p.stats_rating ?? "",
        duration: p.stats_duration ?? "",
      },
      gradient: p.thumbnail_gradient || "from-slate-700 to-slate-800",
      isReal: true
    });

    const apiProjects = projects.map(enhance);
    
    // Combine hardcoded and API projects, removing duplicates by title
    const allProjects = [...REAL_PROJECTS, ...apiProjects];
    const uniqueProjects = Array.from(new Map(allProjects.map(p => [p.title, p])).values());
    
    return uniqueProjects;
  }, [projects]);

  const filteredProjects = React.useMemo(() => {
    if (activeFilter === "All") return mappedProjects;
    return mappedProjects.filter((p) => p.category === activeFilter);
  }, [activeFilter, mappedProjects]);

  // Ensure real projects are always first in featured section
  const featuredProjects = filteredProjects.filter((p) => p.featured)
    .sort((a, b) => (b.isReal ? 1 : 0) - (a.isReal ? 1 : 0));

  const otherProjects = filteredProjects.filter((p) => !p.featured);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15% 0px" });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden bg-slate-950 py-20 text-white md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container relative mx-auto px-4 md:px-6 lg:px-8">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12 space-y-3 text-center"
        >
          <p className="text-xs font-semibold tracking-[0.35em] text-blue-400">
            — PROJECTS
          </p>
          <h2 className="font-syne text-3xl font-black tracking-tight md:text-5xl">
            <span className="text-slate-50">Things I Have </span>
            <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              Built
            </span>
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-400 md:text-base">
            A selection of real-world projects I have designed, built and shipped
          </p>
        </motion.div>

        {/* ── Filter Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
          className="mb-12 flex flex-wrap justify-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${isActive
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
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <ProjectCardSkeleton key={i} />
            ))}
          </div>
        )}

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

        {/* ── Featured Projects ── */}
        <AnimatePresence mode="wait">
          {!loading && !error && featuredProjects.length > 0 && (
            <motion.div
              key={`featured-${activeFilter}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-12 space-y-6"
            >
              {featuredProjects.map((project, index) => (
                <FeaturedCard key={project.id} project={project} index={index} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Other Projects Grid ── */}
        <AnimatePresence mode="wait">
          {!loading && !error && otherProjects.length > 0 && (
            <motion.div
              key={`grid-${activeFilter}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {featuredProjects.length > 0 && (
                <div className="mb-8 flex items-center gap-4">
                  <div className="h-px flex-1 bg-slate-800" />
                  <span className="text-xs font-semibold tracking-widest text-slate-500">
                    MORE PROJECTS
                  </span>
                  <div className="h-px flex-1 bg-slate-800" />
                </div>
              )}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {otherProjects.map((project, index) => (
                  <RegularCard key={project.id} project={project} index={index} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Empty State ── */}
        <AnimatePresence>
          {!loading && !error && filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 text-center text-slate-500"
            >
              No projects found in this category yet.
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-16 flex flex-col items-center gap-4 text-center"
        >
          <p className="text-sm text-slate-400">
            Want to see more projects?
          </p>
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-6 py-2.5 text-sm font-medium text-slate-200 transition-all hover:border-blue-500 hover:bg-slate-800 hover:text-white hover:shadow-lg hover:shadow-blue-900/30"
          >
            <Github className="h-4 w-4" />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export { ProjectsSection };
export default ProjectsSection;
