"use client";

import * as React from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Calendar,
  Eye,
  Heart,
  ArrowRight,
  Mail,
  Clock,
  Star,
  Loader2,
  CheckCircle,
  FileText,
} from "lucide-react";
import { formatDate } from "@/lib/data/blog-data";
import { BlogPostResponse, blogApi } from "@/lib/api/blog-api";
import { BlogCardSkeleton } from "@/components/ui/SkeletonCard";

// ─── Types ─────────────────────────────────────────────────────────────────────

type FilterTab = "All" | string;

// ─── Constants ─────────────────────────────────────────────────────────────────



// ─── Featured Post Card ─────────────────────────────────────────────────────────

function FeaturedPostCard({
  post,
  index,
}: {
  post: BlogPostResponse & { gradient: string; categoryColor: string; date: string };
  index: number;
}) {
  const orderNum = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl transition-all duration-300 hover:border-slate-600 hover:shadow-2xl"
    >
      <div className="flex flex-col md:flex-row">
        {/* ── Gradient Thumbnail ── */}
        <div
          className={`relative flex min-h-[200px] flex-col justify-between overflow-hidden bg-gradient-to-br ${post.gradient} p-5 md:min-h-0 md:w-[40%] md:p-6`}
        >
          {/* Faded number */}
          <span
            className="pointer-events-none absolute -bottom-3 -right-1 select-none font-syne text-[8rem] font-black leading-none text-white/10 md:text-[10rem]"
            aria-hidden="true"
          >
            {orderNum}
          </span>

          {/* Top row: category + featured badge */}
          <div className="relative z-10 flex items-start justify-between gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${post.categoryColor} border border-white/10 backdrop-blur-sm`}
            >
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-2.5 py-1 text-xs font-semibold text-yellow-300 backdrop-blur-sm">
              <Star className="h-3 w-3 fill-yellow-300 text-yellow-300" />
              Featured
            </span>
          </div>

          {/* Tags row at bottom */}
          <div className="relative z-10 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ── Content ── */}
        <div className="flex flex-col justify-between gap-4 p-5 md:w-[60%] md:p-6">
          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`rounded-full px-2.5 py-0.5 font-medium ${post.categoryColor}`}
            >
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="h-3 w-3" />
              {post.read_time}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Eye className="h-3 w-3" />
              {post.views}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Heart className="h-3 w-3" />
              {post.likes}
            </span>
          </div>

          {/* Title */}
          <h3 className="line-clamp-2 font-syne text-lg font-bold leading-snug text-white md:text-xl">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="line-clamp-3 text-sm leading-relaxed text-slate-400">
            {post.excerpt}
          </p>

          {/* Bottom row */}
          <div className="flex items-center justify-between border-t border-slate-800 pt-4">
            <span className="flex items-center gap-1.5 text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(post.date)}
            </span>
            <a
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all hover:border-blue-500 hover:bg-blue-600 hover:text-white"
            >
              Read Article
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Regular Post Card ──────────────────────────────────────────────────────────

function RegularPostCard({
  post,
  index,
}: {
  post: BlogPostResponse & { gradient: string; categoryColor: string; date: string };
  index: number;
}) {
  const visibleTags = post.tags.slice(0, 2);
  const hiddenCount = post.tags.length - 2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:border-t-2 hover:shadow-2xl"
      style={
        {
          "--hover-border": post.gradient.includes("cyan")
            ? "rgb(6,182,212)"
            : post.gradient.includes("violet")
              ? "rgb(139,92,246)"
              : "rgb(168,85,247)",
        } as React.CSSProperties
      }
    >
      {/* Gradient header */}
      <div
        className={`relative flex h-[150px] flex-col justify-between overflow-hidden bg-gradient-to-br ${post.gradient} p-4`}
      >
        <div className="flex items-start justify-between">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${post.categoryColor} border border-white/10 backdrop-blur-sm`}
          >
            {post.category}
          </span>
          <span className="flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs text-white backdrop-blur-sm">
            <Clock className="h-3 w-3" />
            {post.read_time}
          </span>
        </div>
        <div className="flex items-center gap-1 self-end">
          <Eye className="h-3.5 w-3.5 text-white/70" />
          <span className="text-xs font-medium text-white/80">{post.views}</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="line-clamp-2 font-syne text-sm font-bold leading-snug text-white md:text-base">
          {post.title}
        </h3>
        <p className="line-clamp-2 text-xs leading-relaxed text-slate-400 md:text-sm">
          {post.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
            >
              {tag}
            </span>
          ))}
          {hiddenCount > 0 && (
            <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
              +{hiddenCount} more
            </span>
          )}
        </div>

        {/* Bottom */}
        <div className="mt-auto flex items-center justify-between border-t border-slate-800 pt-3">
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <Calendar className="h-3 w-3" />
            {formatDate(post.date)}
          </span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Heart className="h-3 w-3" />
              {post.likes}
            </span>
            <a
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              Read More
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Newsletter Banner ──────────────────────────────────────────────────────────

type NewsletterState = "idle" | "loading" | "success";

function NewsletterBanner() {
  const [email, setEmail] = React.useState("");
  const [state, setState] = React.useState<NewsletterState>("idle");
  const [shake, setShake] = React.useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }
    setState("loading");
    setTimeout(() => {
      setState("success");
      setEmail("");
    }, 1200);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="mt-14 overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900 shadow-xl"
      style={{
        background:
          "linear-gradient(135deg, rgba(15,23,42,1) 0%, rgba(23,37,84,0.6) 100%)",
        boxShadow:
          "0 0 0 1px rgba(59,130,246,0.15), 0 20px 40px -15px rgba(0,0,0,0.6)",
      }}
    >
      <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        {/* Left */}
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-600/20">
            <Mail className="h-6 w-6 text-blue-400" />
          </div>
          <div>
            <h3 className="font-syne text-lg font-bold text-white">
              Stay Updated
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              Get notified when I publish new articles on software engineering and tech.
            </p>
          </div>
        </div>

        {/* Right: Form */}
        <div className="w-full md:w-auto md:min-w-[340px]">
          {state === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-4 py-3 text-emerald-400"
            >
              <CheckCircle className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm font-medium">
                You&apos;re subscribed! Thanks 🎉
              </span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <motion.div
                animate={shake ? { x: [0, -8, 8, -8, 8, 0] } : { x: 0 }}
                transition={{ duration: 0.4 }}
                className="flex gap-2"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="h-10 flex-1 rounded-lg border border-slate-700 bg-slate-800 px-4 text-sm text-white placeholder-slate-500 outline-none ring-0 transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-60"
                >
                  {state === "loading" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </motion.div>
              <p className="mt-2 text-center text-xs text-slate-500">
                No spam. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Section ───────────────────────────────────────────────────────────────

function BlogSection() {
  const [activeFilter, setActiveFilter] = React.useState<FilterTab>("All");
  const [posts, setPosts] = React.useState<BlogPostResponse[]>([]);
  const [categories, setCategories] = React.useState<{ category: string; count: number }[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const [postsRes, categoriesRes] = await Promise.all([
          blogApi.getAllPosts({ published: true }),
          blogApi.getCategories(),
        ]);
        if (!controller.signal.aborted) {
          setPosts(postsRes.posts);
          setCategories(categoriesRes);
          setLoading(false);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        // eslint-disable-next-line no-console
        console.error("Failed to load blog posts", err);
        setError("Failed to load posts. Please try again.");
        setLoading(false);
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, []);

  const mappedPosts = React.useMemo(() => {
    const enhance = (post: BlogPostResponse) => ({
      ...post,
      gradient: post.thumbnail_gradient || "from-slate-700 to-slate-800",
      categoryColor: "bg-black/10 text-white",
      date: post.created_at,
    });
    return posts.map(enhance);
  }, [posts]);

  const filtered = React.useMemo(() => {
    if (activeFilter === "All") return mappedPosts;
    return mappedPosts.filter((p) => p.category === activeFilter);
  }, [activeFilter, mappedPosts]);

  const featuredPosts = filtered.filter((p) => p.featured);
  const regularPosts = filtered.filter((p) => !p.featured);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15% 0px" });

  return (
    <section
      id="blog"
      ref={sectionRef}
      className="relative overflow-hidden bg-slate-900 py-20 text-white md:py-32"
    >
      {/* Background texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(148,163,184,1) 1px, transparent 0)",
          backgroundSize: "40px 40px",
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
            — BLOG &amp; ARTICLES
          </p>
          <h2 className="font-syne text-3xl font-black tracking-tight md:text-5xl">
            <span className="text-slate-50">Thoughts &amp; </span>
            <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              Insights
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
            I write about software engineering, AI, career advice and the latest
            in tech. Read my latest articles below.
          </p>
        </motion.div>

        {/* ── Filter Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
          className="mb-12 flex flex-wrap justify-center gap-2"
        >
          {["All", ...categories.map((c) => c.category)].map((tab) => {
            const isActive = activeFilter === tab;
            const count =
              tab === "All"
                ? posts.length
                : categories.find((c) => c.category === tab)?.count ?? 0;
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
                {tab} {tab !== "All" && `(${count})`}
              </button>
            );
          })}
        </motion.div>

        {/* ── Loading State ── */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <BlogCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* ── Error State ── */}
        {!loading && error && (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <p className="text-sm text-red-400">{error}</p>
            <button
              type="button"
              onClick={() => {
                // force refetch by resetting state and re-running effect
                window.location.reload();
              }}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500"
            >
              Retry
            </button>
          </div>
        )}

        {/* ── Featured Posts ── */}
        <AnimatePresence mode="wait">
          {!loading && !error && featuredPosts.length > 0 && (
            <motion.div
              key={`featured-${activeFilter}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-12 space-y-6"
            >
              {featuredPosts.map((post, index) => (
                <FeaturedPostCard key={post.id} post={post} index={index} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Regular Posts Grid ── */}
        <AnimatePresence mode="wait">
          {!loading && !error && regularPosts.length > 0 && (
            <motion.div
              key={`grid-${activeFilter}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {regularPosts.map((post, index) => (
                  <RegularPostCard key={post.id} post={post} index={index} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Empty/Pending state ── */}
        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20">
            <FileText size={64} 
              className="text-slate-600 mx-auto mb-4"/>
            <h3 className="text-xl font-bold text-white mb-2">
              No Articles Found
            </h3>
            <p className="text-slate-400">
              Check back soon for new insights and updates.
            </p>
          </div>
        )}

        {/* ── Empty state ── */}
        {!loading && !error && filtered.length === 0 && (
          <div className="py-20 text-center text-slate-500">
            No articles found in this category yet.
          </div>
        )}

        {/* ── Newsletter ── */}
        <NewsletterBanner />

        {/* ── View All Button ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-10 flex justify-center"
        >
          <a
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-8 py-3 text-sm font-medium text-slate-200 shadow-sm transition-all hover:border-blue-500 hover:bg-slate-800 hover:text-white hover:shadow-lg hover:shadow-blue-900/20"
          >
            View All Articles
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export { BlogSection };
export default BlogSection;
