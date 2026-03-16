"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { 
  GraduationCap, 
  Briefcase, 
  ShoppingBag, 
  Code,
  BookOpen,
  MapPin,
  Calendar,
  Layers,
  Award,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

type ExperienceType = "Full Time" | "Part Time" | "Self Learning";
type EducationStatus = "Completed" | "In Progress";

interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  type: ExperienceType;
  description: string;
  tags: string[];
  color: string;
  icon: React.ElementType;
}

interface Education {
  degree: string;
  institute: string;
  location: string;
  period: string;
  grade: string;
  status: EducationStatus;
  description: string;
  tags: string[];
  color: string;
  icon: React.ElementType;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const EXPERIENCE_DATA: Experience[] = [
  {
    title: "Self-Taught Developer",
    company: "SMIT (Saylani Mass IT Training)",
    location: "Pakistan",
    period: "2024 — Present",
    duration: "Ongoing",
    type: "Self Learning",
    description: "Deeply focused on mastering the modern web ecosystem including Next.js, FastAPI, and Agentic AI. Currently building real-world production projects while pursuing university studies at SMIT to bridge the gap between theory and industry practice.",
    tags: ["Next.js", "FastAPI", "Agentic AI", "TypeScript", "PostgreSQL", "SMIT"],
    color: "from-blue-600 to-sky-600",
    icon: Code
  },
  {
    title: "Warehouse Data Entry",
    company: "Chase Value",
    location: "Pakistan",
    period: "2023 — 2025",
    duration: "2.5 Years",
    type: "Part Time",
    description: "Managed warehouse inventory data, maintained accurate records of stock movements, and processed data entries for large retail operations.",
    tags: ["Data Entry", "Inventory Management", "MS Excel"],
    color: "from-green-600 to-teal-600",
    icon: Briefcase
  },
  {
    title: "Sales Executive",
    company: "Chase Value",
    location: "Pakistan",
    period: "2022 — 2023",
    duration: "1 Year",
    type: "Part Time",
    description: "Worked handling customer relations, product recommendations and achieving sales targets.",
    tags: ["Sales", "Customer Service", "Retail"],
    color: "from-violet-600 to-pink-600",
    icon: ShoppingBag
  }
];

const EDUCATION_DATA: Education[] = [
  {
    degree: "BS Software Engineering — UAF",
    institute: "University of Agriculture Faisalabad",
    location: "Faisalabad, Pakistan",
    period: "2023 — 2027",
    grade: "In Progress",
    status: "In Progress",
    description: "Currently pursuing Bachelor of Science in Software Engineering.",
    tags: ["Software Engineering", "BS", "UAF"],
    color: "from-blue-600 to-purple-600",
    icon: GraduationCap
  },
  {
    degree: "DAE Textile Engineering",
    institute: "Government College of Technology",
    location: "Faisalabad, Pakistan",
    period: "2019 — 2022",
    grade: "A Grade",
    status: "Completed",
    description: "Completed Diploma of Associate Engineering in Textile Engineering.",
    tags: ["Textile Engineering", "DAE"],
    color: "from-orange-600 to-amber-600",
    icon: BookOpen
  }
];

// ─── Components ───────────────────────────────────────────────────────────────

type ActiveTab = "experience" | "education";

export default function ExperienceSection() {
  const [activeTab, setActiveTab] = React.useState<ActiveTab>("experience");
  const containerRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="bg-slate-950 py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10" ref={containerRef}>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase"
          >
            <Layers className="w-3.5 h-3.5" />
            Resume
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-syne text-white"
          >
            My Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Journey</span>
          </motion.h2>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-center mt-10"
          >
            <div className="flex p-1 bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-800">
              <button
                onClick={() => setActiveTab("experience")}
                className={cn(
                  "px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2",
                  activeTab === "experience" 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                )}
              >
                <Briefcase className="w-4 h-4" />
                Experience
              </button>
              <button
                onClick={() => setActiveTab("education")}
                className={cn(
                  "px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2",
                  activeTab === "education" 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                )}
              >
                <GraduationCap className="w-4 h-4" />
                Education
              </button>
            </div>
          </motion.div>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative px-4">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[2px] bg-slate-800 overflow-hidden">
            <motion.div
              initial={{ height: 0 }}
              animate={activeTab === "experience" ? { height: "100%" } : { height: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500"
            />
          </div>

          {/* Cards */}
          <div className="space-y-12">
            {activeTab === "experience" ? (
              EXPERIENCE_DATA.map((exp, idx) => (
                <TimelineCard key={idx} data={exp} isExp={true} index={idx} />
              ))
            ) : (
              EDUCATION_DATA.map((edu, idx) => (
                <TimelineCard key={idx} data={edu} isExp={false} index={idx} />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({ data, isExp, index }: { data: any; isExp: boolean; index: number }) {
  const cardRef = React.useRef(null);
  const isCardInView = useInView(cardRef, { once: true, margin: "-50px" });
  const Icon = data.icon;

  return (
    <div ref={cardRef} className="relative pl-12 md:pl-20">
      {/* Timeline Dot */}
      <div className="absolute left-[-5px] md:left-[3px] top-6 z-20">
        <motion.div
          initial={{ scale: 0 }}
          animate={isCardInView ? { scale: 1 } : {}}
          className="relative"
        >
          <div className="w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] border-4 border-slate-950" />
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-blue-500 z-[-1]"
          />
        </motion.div>
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
        className="group relative bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-slate-800 hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl"
      >
        {/* Glow on hover */}
        <div className={cn(
          "absolute left-0 top-0 bottom-0 w-[3px] rounded-l-full group-hover:bg-gradient-to-b transition-all duration-300",
          data.color
        )} />

        <div className="flex flex-col space-y-4">
          {/* Top Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
              {isExp ? data.title : data.degree}
            </h3>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap self-start md:self-center">
              <Calendar className="w-3 h-3" />
              {data.period}
            </span>
          </div>

          {/* Second Row */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-blue-400 font-semibold text-sm">
              <Icon className="w-4 h-4" />
              {isExp ? data.company : data.institute}
            </div>
            
            <span className="text-slate-600 hidden md:block">•</span>

            {/* Status/Type Badge */}
            <span className={cn(
              "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tight",
              isExp 
                ? (data.type === "Full Time" ? "bg-emerald-500/10 text-emerald-400" : data.type === "Self Learning" ? "bg-blue-500/10 text-blue-400" : "bg-purple-500/10 text-purple-400")
                : (data.status === "Completed" ? "bg-orange-500/10 text-orange-400" : "bg-purple-500/10 text-purple-400")
            )}>
              {isExp ? data.type : data.status}
            </span>

            {/* Duration / Location */}
            <span className="inline-flex items-center gap-1 text-slate-500 text-[10px] font-medium bg-slate-800/50 px-2 py-0.5 rounded">
              <MapPin className="w-3 h-3" />
              {data.location}
            </span>

            {isExp && (
              <span className="inline-flex items-center gap-1 text-slate-500 text-[10px] font-medium bg-slate-800/50 px-2 py-0.5 rounded">
                <Clock className="w-3 h-3" />
                {data.duration}
              </span>
            )}

            {!isExp && (
              <span className="inline-flex items-center gap-1 text-slate-400 text-[10px] font-bold bg-slate-800/50 px-2 py-0.5 rounded border border-slate-700">
                <Award className="w-3 h-3 text-yellow-500" />
                {data.grade}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-slate-400 text-sm leading-relaxed font-inter">
            {data.description}
          </p>

          {/* Tags */}
          <div className="pt-2 flex flex-wrap gap-2">
            {data.tags.map((tag: string, i: number) => (
              <span 
                key={i} 
                className="px-2 py-1 rounded bg-slate-800/80 text-slate-500 text-[10px] font-medium border border-slate-700/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

