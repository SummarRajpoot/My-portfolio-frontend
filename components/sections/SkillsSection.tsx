 "use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";

type Skill = {
  name: string;
  level: number;
};

type SkillGroupKey = "frontend" | "backend" | "ai" | "devops";

const SKILL_GROUPS: Record<SkillGroupKey, Skill[]> = {
  frontend: [
    { name: "React.js", level: 95 },
    { name: "Next.js", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "Tailwind CSS", level: 92 },
    { name: "HTML/CSS", level: 98 },
  ],
  backend: [
    { name: "Python", level: 90 },
    { name: "FastAPI", level: 88 },
    { name: "Node.js", level: 80 },
    { name: "PostgreSQL", level: 82 },
    { name: "MongoDB", level: 78 },
  ],
  ai: [
    { name: "TensorFlow", level: 70 },
    { name: "PyTorch", level: 65 },
    { name: "Scikit-learn", level: 75 },
    { name: "OpenAI API", level: 85 },
    { name: "LangChain", level: 72 },
  ],
  devops: [
    { name: "Docker", level: 78 },
    { name: "Git/GitHub", level: 95 },
    { name: "AWS", level: 70 },
    { name: "Linux", level: 82 },
    { name: "VS Code", level: 99 },
  ],
};

const TOOLS = [
  "VS Code",
  "Figma",
  "Postman",
  "GitHub",
  "Docker",
  "AWS",
  "Vercel",
  "Netlify",
  "Linux",
  "Nginx",
  "Redis",
  "Celery",
  "JWT",
  "REST API",
  "GraphQL",
  "WebSockets",
];

const TAB_LABELS: { key: SkillGroupKey; label: string }[] = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "ai", label: "AI & ML" },
  { key: "devops", label: "DevOps" },
];

function SkillsSection() {
  const [activeTab, setActiveTab] = React.useState<SkillGroupKey>("frontend");

  return (
    <section id="skills" className="bg-slate-950 py-20 text-white md:py-32">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="mb-10 space-y-3 text-center">
          <p className="text-xs font-semibold tracking-[0.35em] text-blue-400">
            — SKILLS &amp; EXPERTISE
          </p>
          <h2 className="font-syne text-3xl font-bold tracking-tight md:text-4xl">
            <span className="text-slate-50">Technologies I </span>
            <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-purple-400 bg-clip-text text-transparent">
              Work With
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-400 md:text-base">
            From frontend to backend, cloud to AI — here is my complete tech
            stack.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {TAB_LABELS.map((tab) => {
            const isActive = tab.key === activeTab;
            return (
              <Button
                key={tab.key}
                type="button"
                size="sm"
                variant={isActive ? "default" : "ghost"}
                className={
                  isActive
                    ? "bg-blue-600 text-white hover:bg-blue-500"
                    : "border border-slate-700 bg-slate-900/40 text-slate-200 hover:border-slate-500 hover:bg-slate-800/60"
                }
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </Button>
            );
          })}
        </div>

        <SkillGroup key={activeTab} skills={SKILL_GROUPS[activeTab]} />

        <div className="mt-10 border-t border-slate-800 pt-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
            Tools &amp; Technologies
          </p>
          <div className="flex flex-wrap gap-2">
            {TOOLS.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 transition-colors hover:border-blue-400 hover:bg-blue-500/10 hover:text-blue-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type SkillGroupProps = {
  skills: Skill[];
};

function SkillGroup({ skills }: SkillGroupProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, {
    once: true,
    margin: "-20% 0px",
  });

  return (
    <motion.div
      ref={containerRef}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
    >
      {skills.map((skill) => (
        <SkillCard key={skill.name} skill={skill} />
      ))}
    </motion.div>
  );
}

type SkillCardProps = {
  skill: Skill;
};

function SkillCard({ skill }: SkillCardProps) {
  const barRef = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(barRef, {
    once: true,
    margin: "-30% 0px",
  });

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 shadow-sm backdrop-blur"
    >
      <div className="mb-2 flex items-center justify-between text-sm font-medium">
        <span className="text-slate-100">{skill.name}</span>
        <span className="text-xs text-blue-400">{skill.level}%</span>
      </div>
      <div
        ref={barRef}
        className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800"
      >
        <motion.div
          initial={{ width: 0 }}
          animate={
            inView
              ? { width: `${skill.level}%` }
              : { width: 0 }
          }
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-purple-500"
        />
      </div>
    </motion.div>
  );
}

export default SkillsSection;

