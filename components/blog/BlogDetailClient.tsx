"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Share2,
  Twitter,
  Linkedin,
  Link2,
  Calendar,
  Clock,
  Eye,
  CheckCheck,
  ArrowLeft,
} from "lucide-react";
import { formatDate, type BlogPost } from "@/lib/data/blog-data";
import RelatedPostCard from "./RelatedPostCard";

// ─── Helpers ───────────────────────────────────────────────────────────────────

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

// ─── Rich paragraph renderer ───────────────────────────────────────────────────

function RenderParagraph({ text }: { text: string }) {
  // h2
  if (text.startsWith("## ")) {
    const heading = text.replace(/^## /, "");
    return (
      <h2
        id={slugify(heading)}
        className="mt-10 mb-4 font-syne text-2xl font-bold text-white"
      >
        {heading}
      </h2>
    );
  }
  // h3
  if (text.startsWith("### ")) {
    return (
      <h3 className="mt-8 mb-3 font-syne text-xl font-semibold text-white">
        {text.replace(/^### /, "")}
      </h3>
    );
  }
  // blockquote
  if (text.startsWith("> ")) {
    return (
      <blockquote className="my-6 border-l-4 border-blue-500 pl-5 italic text-slate-300">
        {text
          .replace(/^> /, "")
          .split("\n")
          .map((line, i) => (
            <p key={i}>{line.replace(/^\*\*(.+?)\*\*/, (_, t) => t)}</p>
          ))}
      </blockquote>
    );
  }
  // code block within paragraph (detect ```)
  if (text.includes("```")) {
    const parts = text.split(/```(?:\w+)?\n?/);
    return (
      <div className="space-y-4">
        {parts.map((part, i) =>
          i % 2 === 1 ? (
            <pre
              key={i}
              className="overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-relaxed text-green-300 shadow-inner"
            >
              <code>{part.trim()}</code>
            </pre>
          ) : part.trim() ? (
            <p key={i} className="leading-relaxed text-slate-300">
              {part.trim()}
            </p>
          ) : null
        )}
      </div>
    );
  }

  return (
    <p className="leading-relaxed text-slate-300">{text}</p>
  );
}

// ─── Like button ───────────────────────────────────────────────────────────────

function LikeButton({ slug, initialLikes }: { slug: string; initialLikes: number }) {
  const storageKey = `liked-${slug}`;
  const [liked, setLiked] = React.useState(false);
  const [count, setCount] = React.useState(initialLikes);

  React.useEffect(() => {
    setLiked(localStorage.getItem(storageKey) === "1");
  }, [storageKey]);

  function toggle() {
    if (liked) {
      setLiked(false);
      setCount((c) => c - 1);
      localStorage.removeItem(storageKey);
    } else {
      setLiked(true);
      setCount((c) => c + 1);
      localStorage.setItem(storageKey, "1");
    }
  }

  return (
    <button
      onClick={toggle}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
        liked
          ? "bg-rose-500/20 text-rose-400 ring-1 ring-rose-500/40"
          : "border border-slate-700 bg-slate-800 text-slate-300 hover:border-rose-500/50 hover:text-rose-400"
      }`}
    >
      <Heart className={`h-4 w-4 ${liked ? "fill-rose-400 text-rose-400" : ""}`} />
      {count}
    </button>
  );
}

// ─── Share buttons ─────────────────────────────────────────────────────────────

function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = React.useState(false);

  const url =
    typeof window !== "undefined" ? window.location.href : "";

  function copyLink() {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const twitterHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
  const linkedinHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 text-sm text-slate-400">
        <Share2 className="inline h-4 w-4" /> Share:
      </span>
      <a
        href={twitterHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-300 transition-colors hover:border-sky-500 hover:text-sky-400"
      >
        <Twitter className="h-4 w-4" />
      </a>
      <a
        href={linkedinHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-300 transition-colors hover:border-blue-500 hover:text-blue-400"
      >
        <Linkedin className="h-4 w-4" />
      </a>
      <button
        onClick={copyLink}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-300 transition-colors hover:border-emerald-500 hover:text-emerald-400"
      >
        {copied ? (
          <CheckCheck className="h-4 w-4 text-emerald-400" />
        ) : (
          <Link2 className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}

// ─── Table of Contents ─────────────────────────────────────────────────────────

function TableOfContents({ headings }: { headings: string[] }) {
  if (headings.length === 0) return null;
  return (
    <nav className="hidden xl:block">
      <div className="sticky top-28 w-56 rounded-xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-sm">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          On this page
        </p>
        <ul className="space-y-2">
          {headings.map((h) => (
            <li key={h}>
              <a
                href={`#${slugify(h)}`}
                className="block text-sm text-slate-400 transition-colors hover:text-blue-400"
              >
                {h}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

// ─── Main client component ─────────────────────────────────────────────────────

interface BlogDetailClientProps {
  post: BlogPost;
  related: BlogPost[];
  paragraphs: string[];
  headings: string[];
}

export default function BlogDetailClient({
  post,
  related,
  paragraphs,
  headings,
}: BlogDetailClientProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-slate-950 text-white"
    >
      {/* ── Hero Banner ── */}
      <div
        className={`relative flex h-[300px] items-end overflow-hidden bg-gradient-to-br ${post.gradient}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-black/30" />
        <div className="container relative mx-auto px-4 pb-10 text-center md:px-6">
          <span
            className={`mb-4 inline-block rounded-full px-4 py-1 text-xs font-semibold ${post.categoryColor} border border-white/20 backdrop-blur-sm`}
          >
            {post.category}
          </span>
          <h1 className="font-syne text-3xl font-black leading-tight text-white md:text-4xl">
            {post.title}
          </h1>
        </div>
      </div>

      {/* ── Meta row ── */}
      <div className="border-b border-slate-800 bg-slate-900">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-4 px-4 py-4 text-sm text-slate-400 md:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-xs font-bold text-white">
              M
            </div>
            <span className="font-medium text-slate-200">
              Muhammad Summar Usman Nasir
            </span>
          </div>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
          <span className="flex items-center gap-1.5">
            <Eye className="h-3.5 w-3.5" />
            {post.views} views
          </span>
        </div>
      </div>

      {/* ── Back link ── */}
      <div className="container mx-auto px-4 pt-6 md:px-6">
        <a
          href="/#blog"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-slate-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </a>
      </div>

      {/* ── Content + Sidebar ── */}
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="flex gap-12">
          {/* Article */}
          <article className="min-w-0 flex-1 space-y-6 text-base">
            {paragraphs.map((para, i) => (
              <RenderParagraph key={i} text={para} />
            ))}

            {/* Tags */}
            <div className="flex flex-wrap gap-2 border-t border-slate-800 pt-8">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Like + Share row */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6">
              <LikeButton slug={post.slug} initialLikes={post.likes} />
              <ShareButtons title={post.title} />
            </div>

            {/* Author Card */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <div className="flex gap-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-lg font-bold text-white">
                  M
                </div>
                <div className="flex-1">
                  <p className="font-syne text-base font-bold text-white">
                    Muhammad Summar Usman Nasir
                  </p>
                  <p className="text-sm text-blue-400">
                    Software Engineer &amp; Educator
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Full Stack developer, AI enthusiast, and online educator
                    with 10,000+ students. I build scalable web applications
                    and teach software engineering to the next generation of
                    developers.
                  </p>
                  <div className="mt-3 flex gap-3">
                    <a
                      href="https://www.linkedin.com/in/rana-summar-295a1a262/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-blue-400"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                    <a
                      href="https://twitter.com/yourusername"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-sky-400"
                    >
                      <Twitter className="h-3.5 w-3.5" />
                      Twitter
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Posts */}
            {related.length > 0 && (
              <div className="border-t border-slate-800 pt-10">
                <h2 className="mb-6 font-syne text-xl font-bold text-white">
                  Related Articles
                </h2>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {related.map((rel) => (
                    <RelatedPostCard key={rel.slug} post={rel} />
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Sidebar TOC */}
          <TableOfContents headings={headings} />
        </div>
      </div>
    </motion.div>
  );
}
