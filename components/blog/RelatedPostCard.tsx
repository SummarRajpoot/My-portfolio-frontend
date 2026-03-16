import { Calendar, Clock, Eye } from "lucide-react";
import { formatDate, type BlogPost } from "@/lib/data/blog-data";

interface RelatedPostCardProps {
  post: BlogPost;
}

export default function RelatedPostCard({ post }: RelatedPostCardProps) {
  return (
    <a
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow transition-all hover:border-slate-600 hover:shadow-xl"
    >
      {/* Gradient header */}
      <div
        className={`h-[80px] bg-gradient-to-br ${post.gradient} flex items-center justify-center`}
      >
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${post.categoryColor} border border-white/20 backdrop-blur-sm`}
        >
          {post.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-white group-hover:text-blue-400 transition-colors">
          {post.title}
        </h3>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="h-3 w-3" />
            {post.views}
          </span>
        </div>
      </div>
    </a>
  );
}
