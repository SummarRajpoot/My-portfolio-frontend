"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lightbulb,
  ThumbsUp,
  Loader2,
  CheckCircle2,
  Send,
  User,
  AtSign,
  MessageSquare,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { suggestionsApi, type SuggestionPublicResponse } from "@/lib/api/suggestions-api";
import { cn } from "@/lib/utils";

export default function SuggestionsSection() {
  const [suggestions, setSuggestions] = React.useState<SuggestionPublicResponse[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [submitting, setSubmitting] = React.useState(false);
  const [likedIds, setLikedIds] = React.useState<number[]>([]);
  const [submitSuccess, setSubmitSuccess] = React.useState(false);

  // Form state
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    message: "",
  });

  // Fetch suggestions
  const fetchSuggestions = React.useCallback(async () => {
    try {
      setLoading(true);
      const data = await suggestionsApi.getPublic({ sort: "newest", limit: 50 });
      setSuggestions(data);
    } catch (error) {
      console.error("Failed to fetch suggestions:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchSuggestions();
    // Load liked IDs from localStorage
    const saved = localStorage.getItem("liked_suggestions");
    if (saved) {
      try {
        setLikedIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse liked suggestions", e);
      }
    }
  }, [fetchSuggestions]);

  const handleToggleLike = async (id: number) => {
    const isLiked = likedIds.includes(id);
    const action = isLiked ? "unlike" : "like";

    try {
      // Optimistic update
      setSuggestions(prev => prev.map(s =>
        s.id === id ? { ...s, upvotes: isLiked ? Math.max(0, s.upvotes - 1) : s.upvotes + 1 } : s
      ));

      const newLiked = isLiked
        ? likedIds.filter(itemId => itemId !== id)
        : [...likedIds, id];

      setLikedIds(newLiked);
      localStorage.setItem("liked_suggestions", JSON.stringify(newLiked));

      await suggestionsApi.toggleUpvote(id, action);
    } catch (err) {
      console.error(`Toggle ${action} failed`, err);
      // Revert on error
      fetchSuggestions();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || formData.message.length < 10) return;

    setSubmitting(true);
    try {
      await suggestionsApi.submit({
        name: formData.name,
        email: formData.email,
        type: "general_feedback",
        title: `Suggestion from ${formData.name}`,
        description: formData.message,
        priority: "normal",
      });

      setSubmitSuccess(true);
      setFormData({ name: "", email: "", message: "" });

      // Refresh list after a short delay or instantly
      setTimeout(() => {
        fetchSuggestions();
        setSubmitSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("Submission failed", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="suggestions" className="py-24 bg-[#0F172A] relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-4"
            >
              <Lightbulb size={14} />
              Community Feedback
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-syne text-4xl md:text-5xl font-bold text-white tracking-tight"
            >
              Share Your <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Suggestions</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg max-w-2xl mx-auto"
            >
              Have feedback or ideas? I'd love to hear from you! Your input helps shape the projects I build and the courses I create.
            </motion.p>
          </div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-slate-800 bg-slate-900/40 backdrop-blur-xl shadow-2xl overflow-hidden group">
              <CardContent className="p-8 md:p-10">
                <AnimatePresence mode="wait">
                  {submitSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center py-8 space-y-4"
                    >
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 text-green-500 mb-2">
                        <CheckCircle2 size={32} />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Suggestion Received!</h3>
                      <p className="text-slate-400">Thank you for your valuable feedback. It will appear in the feed shortly.</p>
                    </motion.div>
                  ) : (
                    <form key="form" onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                            <User size={14} className="text-blue-400" /> Name
                          </label>
                          <Input
                            required
                            placeholder="Your Name"
                            className="bg-slate-950/50 border-slate-800 focus:border-blue-500 transition-all h-12"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                            <AtSign size={14} className="text-blue-400" /> Email
                          </label>
                          <Input
                            required
                            type="email"
                            placeholder="your@email.com"
                            className="bg-slate-950/50 border-slate-800 focus:border-blue-500 transition-all h-12"
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                          <MessageSquare size={14} className="text-blue-400" /> Suggestion
                        </label>
                        <Textarea
                          required
                          placeholder="What's on your mind? (in short form)"
                          className="bg-slate-950/50 border-slate-800 focus:border-blue-500 transition-all min-h-[120px] resize-none"
                          value={formData.message}
                          onChange={e => setFormData({ ...formData, message: e.target.value })}
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={submitting || formData.message.length < 10}
                        className="w-full md:w-auto px-8 h-12 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all group"
                      >
                        {submitting ? (
                          <Loader2 className="animate-spin mr-2" size={18} />
                        ) : (
                          <>
                            Submit Suggestion
                            <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>

          {/* Suggestions Feed */}
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-3">
                Live Feed <span className="text-xs font-normal text-slate-500 uppercase tracking-widest bg-slate-800 px-2 py-0.5 rounded-full">{suggestions.length} Ideas</span>
              </h3>
              <div className="text-xs text-slate-500 flex items-center gap-1">
                <Clock size={12} /> Newest First
              </div>
            </div>

            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {loading ? (
                  Array.from({ length: 3 }).map((_, i) => <SuggestionSkeleton key={i} />)
                ) : suggestions.length > 0 ? (
                  suggestions.map((item, idx) => (
                    <CommentCard
                      key={item.id}
                      data={item}
                      isLiked={likedIds.includes(item.id)}
                      onLike={() => handleToggleLike(item.id)}
                      idx={idx}
                    />
                  ))
                ) : (
                  <div className="text-center py-20 bg-slate-900/20 rounded-3xl border border-dashed border-slate-800">
                    <MessageSquare size={48} className="text-slate-700 mx-auto mb-4" />
                    <p className="text-slate-500 font-medium">No suggestions yet. Be the first to share one!</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CommentCard({ data, isLiked, onLike, idx }: { data: SuggestionPublicResponse; isLiked: boolean; onLike: () => void; idx: number }) {
  const initials = data.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  const avatarColors = [
    "bg-blue-500/20 text-blue-400 border-blue-500/20",
    "bg-purple-500/20 text-purple-400 border-purple-500/20",
    "bg-emerald-500/20 text-emerald-400 border-emerald-500/20",
    "bg-amber-500/20 text-amber-400 border-amber-500/20",
    "bg-rose-500/20 text-rose-400 border-rose-500/20",
  ];
  const avatarStyle = avatarColors[data.id % avatarColors.length];

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  }).format(new Date(data.created_at));

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(idx * 0.1, 0.5) }}
      className="flex gap-4 md:gap-6 pt-2 group/comment"
    >
      {/* Avatar */}
      <div className={cn("shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border flex items-center justify-center font-bold text-sm md:text-base", avatarStyle)}>
        {initials}
      </div>

      {/* Content */}
      <div className="flex-1 space-y-2">
        <div className="flex flex-wrap items-baseline gap-x-3">
          <span className="font-bold text-white text-sm md:text-base">{data.name}</span>
          <span className="text-xs text-slate-500 font-medium lowercase">@{data.email.split('@')[0]}</span>
          <span className="text-[10px] md:text-xs text-slate-600 font-medium flex items-center gap-1 ml-auto md:ml-0">
            • {formattedDate}
          </span>
        </div>

        <p className="text-slate-400 text-sm md:text-base leading-relaxed bg-slate-900/30 p-4 rounded-2xl border border-slate-800/50 group-hover/comment:border-slate-700 transition-colors">
          {data.description}
        </p>

        <div className="flex items-center gap-4 pt-1">
          <button
            onClick={onLike}
            className={cn(
              "flex items-center gap-1.5 text-xs font-bold transition-all px-3 py-1.5 rounded-full border",
              isLiked
                ? "bg-blue-600 border-blue-500 text-white"
                : "text-slate-500 hover:text-white border-transparent hover:bg-slate-800"
            )}
          >
            <ThumbsUp size={14} className={cn(isLiked && "fill-current")} />
            {data.upvotes || 0}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function SuggestionSkeleton() {
  return (
    <div className="flex gap-4 md:gap-6 animate-pulse">
      <div className="w-12 h-12 rounded-full bg-slate-800" />
      <div className="flex-1 space-y-3">
        <div className="h-4 w-48 bg-slate-800 rounded" />
        <div className="h-20 w-full bg-slate-800/50 rounded-2xl" />
        <div className="h-8 w-16 bg-slate-800 rounded-full" />
      </div>
    </div>
  );
}
