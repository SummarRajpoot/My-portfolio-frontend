"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lightbulb,
  CheckCircle,
  ThumbsUp,
  BookOpen,
  FileText,
  Code2,
  MessageSquare,
  Bug,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  ArrowRight,
  Loader2,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { suggestionsApi, type SuggestionPublicResponse, type SuggestionType, type SuggestionPriority } from "@/lib/api/suggestions-api";
import { cn } from "@/lib/utils";

// --- Types ---
type FormStep = 1 | 2 | 3;

const SUGGESTION_TYPES = [
  { id: "course_topic", label: "Course Topic", description: "Suggest a new course or lesson", icon: BookOpen, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/40", activeBorder: "border-blue-500" },
  { id: "blog_topic", label: "Blog Topic", description: "Suggest an article to write", icon: FileText, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/40", activeBorder: "border-purple-500" },
  { id: "project_idea", label: "Project Idea", description: "Suggest a project to build", icon: Code2, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/40", activeBorder: "border-emerald-500" },
  { id: "general_feedback", label: "General Feedback", description: "Share thoughts or feedback", icon: MessageSquare, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/40", activeBorder: "border-amber-500" },
  { id: "bug_report", label: "Bug Report", description: "Report a website issue", icon: Bug, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/40", activeBorder: "border-red-500" },
] as const;

const PLACEHOLDERS: Record<SuggestionType, string> = {
  course_topic: "e.g. Advanced Django REST Framework",
  blog_topic: "e.g. How to deploy FastAPI on AWS",
  project_idea: "e.g. AI-powered resume builder",
  general_feedback: "e.g. Website loads slowly on mobile",
  bug_report: "e.g. Contact form not working on iOS",
};

export default function SuggestionsPage() {
  // State
  const [step, setStep] = React.useState<FormStep>(1);
  const [suggestions, setSuggestions] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [stats, setStats] = React.useState({ total: 0, implemented: 0, upvotes: 0 });
  const [upvotedIds, setUpvotedIds] = React.useState<number[]>([]);
  
  // Filter state
  const [activeFilter, setActiveFilter] = React.useState<string>("All");
  const [activeStatus, setActiveStatus] = React.useState<string>("accepted");

  // Form state
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    type: "course_topic" as SuggestionType,
    title: "",
    description: "",
    priority: "normal" as SuggestionPriority,
  });

  // Effects
  React.useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        setLoading(true);
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
        const res = await fetch(`${apiUrl}/api/suggestions/public`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data);
          
          // Update stats based on real data
          setStats({
            total: data.length,
            implemented: data.filter((s: any) => s.status.toLowerCase() === "implemented").length,
            upvotes: data.reduce((acc: number, curr: any) => acc + curr.upvotes, 0)
          });
        }
      } catch (error) {
        console.error("Failed to fetch:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSuggestions();
  }, []);

  const handleUpvote = async (id: number) => {
    if (upvotedIds.includes(id)) return;
    
    try {
      await suggestionsApi.upvote(id);
      const newUpvoted = [...upvotedIds, id];
      setUpvotedIds(newUpvoted);
      localStorage.setItem("upvoted_suggestions", JSON.stringify(newUpvoted));
      
      // Update local state
      setSuggestions(prev => prev.map(s => s.id === id ? { ...s, upvotes: s.upvotes + 1 } : s));
    } catch (err) {
      console.error("Upvote failed", err);
    }
  };

  const validateStep1 = () => {
    if (formData.name.length < 2) return false;
    if (!formData.email.includes("@")) return false;
    return true;
  };

  const handleSubmit = async () => {
    if (!formData.title || formData.description.length < 20) return;
    
    setLoading(true);
    try {
      await suggestionsApi.submit(formData);
      setStep(3);

      // Automatically refresh the list
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const refreshRes = await fetch(`${apiUrl}/api/suggestions/public`);
      if (refreshRes.ok) {
        const data = await refreshRes.json();
        setSuggestions(data);
        setStats({
          total: data.length,
          implemented: data.filter((s: any) => s.status.toLowerCase() === "implemented").length,
          upvotes: data.reduce((acc: number, curr: any) => acc + curr.upvotes, 0)
        });
      }
    } catch (err) {
      console.error("Submission failed", err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      type: "course_topic",
      title: "",
      description: "",
      priority: "normal",
    });
    setStep(1);
  };

  const filteredSuggestions = React.useMemo(() => {
    return suggestions.filter(s => {
      const typeMatch = activeFilter === "All" || 
        (activeFilter === "Courses" && s.type === "course_topic") ||
        (activeFilter === "Blog" && s.type === "blog_topic") ||
        (activeFilter === "Projects" && s.type === "project_idea") ||
        (activeFilter === "Feedback" && s.type === "general_feedback") ||
        (activeFilter === "Bugs" && s.type === "bug_report");
      
      const statusMatch = s.status.toLowerCase() === activeStatus.toLowerCase();
      return typeMatch && statusMatch;
    });
  }, [suggestions, activeFilter, activeStatus]);

  return (
    <main className="min-h-screen bg-[#0F172A] text-white selection:bg-blue-500/30">
      {/* --- HERO SECTION --- */}
      <section className="relative overflow-hidden py-24 pb-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />
          <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/20 blur-[100px]" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-blue-400">— COMMUNITY</span>
            <h1 className="font-syne text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Share Your <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Suggestions</span>
            </h1>
            <p className="mx-auto max-w-xl text-slate-400 sm:text-lg">
              Help me create better content and projects. Your ideas directly shape what I build and teach next.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-6 md:gap-12">
              <StatItem icon={Lightbulb} label="Ideas Submitted" count={stats.total} color="text-yellow-400" />
              <StatItem icon={CheckCircle} label="Implemented" count={stats.implemented} color="text-green-400" />
              <StatItem icon={ThumbsUp} label="Upvotes" count={stats.upvotes} color="text-blue-400" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SUGGESTION FORM CARD --- */}
      <section className="container mx-auto -mt-20 px-4 pb-24">
        <Card className="mx-auto max-w-2xl border-slate-800 bg-slate-900/50 shadow-2xl backdrop-blur-xl">
          <CardContent className="p-8">
            {/* Step Indicator */}
            <div className="mb-10 flex items-center justify-between">
              <StepIndicator current={step} target={1} label="Your Info" />
              <div className="h-px flex-1 bg-slate-800 mx-4" />
              <StepIndicator current={step} target={2} label="Suggestion" />
              <div className="h-px flex-1 bg-slate-800 mx-4" />
              <StepIndicator current={step} target={3} label="Done" />
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Full Name*</label>
                    <Input 
                      placeholder="John Doe" 
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Email Address*</label>
                    <Input 
                      type="email"
                      placeholder="john@example.com" 
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                    <p className="text-xs text-slate-500">Your email won't be shown publicly</p>
                  </div>
                  <Button 
                    className="w-full h-12 gap-2" 
                    disabled={!validateStep1()}
                    onClick={() => setStep(2)}
                  >
                    Next Step <ChevronRight size={18} />
                  </Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="space-y-4">
                    <label className="text-sm font-medium text-slate-300">Suggestion Type*</label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {SUGGESTION_TYPES.map((type) => {
                        const Icon = type.icon;
                        const isSelected = formData.type === type.id;
                        return (
                          <button
                            key={type.id}
                            onClick={() => setFormData({ ...formData, type: type.id as SuggestionType })}
                            className={cn(
                              "flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all",
                              isSelected 
                                ? `${type.activeBorder} ${type.bg} ring-1 ring-offset-0 ${type.activeBorder}` 
                                : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                            )}
                          >
                            <Icon className={cn("h-5 w-5", type.color)} />
                            <div>
                              <div className="font-semibold text-white">{type.label}</div>
                              <div className="text-xs text-slate-400">{type.description}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Title*</label>
                      <Input 
                        placeholder={PLACEHOLDERS[formData.type]}
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-slate-300">Description*</label>
                        <span className="text-[10px] uppercase tracking-wider text-slate-500">{formData.description.length} / 2000</span>
                      </div>
                      <Textarea 
                        placeholder="Please describe in detail. The more specific you are, the better I can understand and implement your suggestion."
                        rows={5}
                        value={formData.description}
                        onChange={e => setFormData({ ...formData, description: e.target.value.slice(0, 2000) })}
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-medium text-slate-300">Priority</label>
                    <div className="flex gap-3">
                      {(["low", "normal", "high"] as const).map((p) => (
                        <button
                          key={p}
                          onClick={() => setFormData({ ...formData, priority: p })}
                          className={cn(
                            "rounded-full px-4 py-1.5 text-xs font-medium border transition-all",
                            formData.priority === p 
                              ? "bg-blue-600 border-blue-500 text-white" 
                              : "border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700"
                          )}
                        >
                          {p.charAt(0).toUpperCase() + p.slice(1)} Priority
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button variant="ghost" className="h-12 flex-1 gap-2" onClick={() => setStep(1)}>
                      <ChevronLeft size={18} /> Back
                    </Button>
                    <div className="flex flex-col gap-2 flex-1">
                      <Button 
                        className="h-12 w-full gap-2 bg-blue-600 hover:bg-blue-500" 
                        onClick={handleSubmit}
                        disabled={loading || !formData.title || formData.description.length < 20}
                      >
                        {loading ? <Loader2 className="animate-spin" size={18} /> : "Submit Suggestion"}
                      </Button>
                      {!formData.title && <p className="text-[10px] text-red-400/60 text-center">Title is required</p>}
                      {formData.title && formData.description.length < 20 && (
                        <p className="text-[10px] text-amber-400/60 text-center">
                          Description needs {20 - formData.description.length} more characters
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center space-y-6 py-4"
                >
                  <div className="rounded-full bg-green-500/10 p-4">
                    <CheckCircle2 size={64} className="text-green-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Suggestion Submitted!</h2>
                    <p className="mt-2 text-slate-400">
                      Thank you <span className="text-blue-400 font-semibold">{formData.name}</span>! Your suggestion has been received. Your suggestion will appear after review.
                    </p>
                  </div>

                  <div className="w-full bg-slate-950/50 rounded-2xl p-6 border border-slate-800 text-left space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">What happens next?</h3>
                    <div className="space-y-4 relative pl-8">
                      <div className="absolute left-[11px] top-2 bottom-2 w-px bg-slate-800" />
                      <SuccessTimelineItem step={1} title="Review" desc="Your idea is reviewed within 48 hours." />
                      <SuccessTimelineItem step={2} title="Decision" desc="I decide whether it fits the roadmap." />
                      <SuccessTimelineItem step={3} title="Implementation" desc="If accepted, it moves to active dev." />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 w-full">
                    <Button variant="outline" className="flex-1 h-12 border-slate-700 bg-transparent" onClick={resetForm}>
                      Submit Another
                    </Button>
                    <Button className="flex-1 h-12 bg-blue-600" onClick={() => document.getElementById("community")?.scrollIntoView({ behavior: "smooth" })}>
                      View Community
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </section>

      {/* --- COMMUNITY SUGGESTIONS SECTION --- */}
      <section id="community" className="container mx-auto px-4 py-24 border-t border-slate-900">
        <div className="text-center space-y-4 mb-16">
          <h2 className="font-syne text-3xl font-bold sm:text-4xl text-white">Community Suggestions</h2>
          <p className="text-slate-400">Accepted and implemented ideas from the community</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {["All", "Courses", "Blog", "Projects", "Feedback", "Bugs"].map(pill => (
              <button
                key={pill}
                onClick={() => setActiveFilter(pill)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  activeFilter === pill 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40" 
                    : "bg-slate-900 border border-slate-800 text-slate-400 hover:border-slate-700"
                )}
              >
                {pill}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 bg-slate-900 p-1 rounded-lg border border-slate-800">
            {["Reviewing", "Accepted", "Implemented"].map(st => (
              <button
                key={st}
                onClick={() => setActiveStatus(st)}
                className={cn(
                  "px-4 py-1.5 rounded-md text-xs font-semibold transition-all",
                  activeStatus === st 
                    ? "bg-slate-800 text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-300"
                )}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {loading ? (
              // Loading State: 3 skeleton cards
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 animate-pulse space-y-4">
                  <div className="flex justify-between">
                    <div className="h-6 w-24 bg-slate-800 rounded-full" />
                    <div className="h-6 w-16 bg-slate-800 rounded-lg" />
                  </div>
                  <div className="h-6 w-full bg-slate-800 rounded" />
                  <div className="h-20 w-full bg-slate-800 rounded" />
                  <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-slate-800" />
                      <div className="h-4 w-20 bg-slate-800 rounded" />
                    </div>
                    <div className="h-8 w-12 bg-slate-800 rounded-full" />
                  </div>
                </div>
              ))
            ) : filteredSuggestions.length > 0 ? (
              filteredSuggestions.map((item, idx) => (
                <SuggestionCard 
                  key={item.id} 
                  data={item} 
                  onUpvote={() => handleUpvote(item.id)}
                  isUpvoted={upvotedIds.includes(item.id)}
                  idx={idx}
                />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-20 flex flex-col items-center justify-center text-center"
              >
                <Lightbulb 
                  size={64} 
                  className="text-slate-600 mx-auto mb-4"
                />
                <h3 className="text-xl font-bold text-white mb-2">
                  No Suggestions Yet
                </h3>
                <p className="text-slate-400 mb-6">
                  Be the first to share your idea!
                </p>
                <button
                  onClick={() => window.scrollTo({ 
                    top: 0, behavior: 'smooth' 
                  })}
                  className="px-6 py-3 bg-blue-600 rounded-xl 
                    text-white font-medium hover:bg-blue-700 
                    transition-all"
                >
                  Share Your Idea
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}

// --- Internal Helper Components ---

function StatItem({ icon: Icon, label, count, color }: { icon: any; label: string; count: number; color: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className={cn("flex items-center gap-2 font-syne text-3xl font-bold text-white")}>
        <Icon size={24} className={color} />
        {count}
      </div>
      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">{label}</span>
    </div>
  );
}

function StepIndicator({ current, target, label }: { current: number; target: number; label: string }) {
  const isCompleted = current > target;
  const isActive = current === target;
  
  return (
    <div className="flex items-center gap-3">
      <div className={cn(
        "h-8 w-8 rounded-full flex items-center justify-center border text-xs font-bold transition-all",
        isCompleted ? "bg-blue-600 border-blue-600 text-white" : 
        isActive ? "border-blue-500 bg-blue-500/20 text-blue-400" : "border-slate-800 text-slate-600"
      )}>
        {isCompleted ? <CheckCircle2 size={16} /> : target}
      </div>
      <span className={cn(
        "hidden sm:block text-xs font-bold uppercase tracking-wider transition-colors",
        isActive ? "text-white" : "text-slate-600"
      )}>{label}</span>
    </div>
  );
}

function SuccessTimelineItem({ step, title, desc }: { step: number; title: string; desc: string }) {
  return (
    <div className="relative">
      <div className="absolute -left-[27px] top-1 h-5 w-5 rounded-full border-2 border-slate-800 bg-slate-900 flex items-center justify-center">
        <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
      </div>
      <div className="font-semibold text-white text-sm">{title}</div>
      <div className="text-xs text-slate-500">{desc}</div>
    </div>
  );
}

function SuggestionCard({ data, onUpvote, isUpvoted, idx }: { data: SuggestionPublicResponse; onUpvote: () => void; isUpvoted: boolean; idx: number }) {
  const config = SUGGESTION_TYPES.find(t => t.id === data.type) || SUGGESTION_TYPES[0];
  const Icon = config.icon;
  
  const statusColors: Record<string, string> = {
    reviewing: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    accepted: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    implemented: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  };

  const initials = data.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  const avatarColors = ["bg-blue-500/20 text-blue-400", "bg-purple-500/20 text-purple-400", "bg-emerald-500/20 text-emerald-400", "bg-amber-500/20 text-amber-400"];
  const avatarColor = avatarColors[data.id % avatarColors.length];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05 }}
      className="group relative flex flex-col gap-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm transition-all hover:border-slate-700 hover:shadow-xl"
    >
      <div className="flex items-center justify-between">
        <div className={cn("flex items-center gap-2 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider", config.bg, config.border, config.color)}>
          <Icon className="h-3 w-3" />
          {config.label}
        </div>
        <Badge variant="outline" className={cn("text-[10px] font-bold uppercase tracking-wider border-none", statusColors[data.status.toLowerCase()] || "bg-slate-800 text-slate-500")}>
          {data.status}
        </Badge>
      </div>

      <div className="space-y-2 flex-1">
        <h3 className="line-clamp-2 font-semibold text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">{data.title}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-slate-400">{data.description}</p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <div className={cn("h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold", avatarColor)}>
            {initials}
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-white">{data.name}</span>
            <span className="text-[10px] text-slate-500">{new Date(data.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
        
        <button
          onClick={onUpvote}
          disabled={isUpvoted}
          className={cn(
            "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all",
            isUpvoted 
              ? "bg-blue-600 text-white" 
              : "bg-slate-950 border border-slate-800 text-slate-400 hover:border-blue-500 hover:text-blue-400"
          )}
        >
          <ThumbsUp size={14} className={cn(isUpvoted && "fill-current")} />
          {data.upvotes}
        </button>
      </div>
    </motion.div>
  );
}
