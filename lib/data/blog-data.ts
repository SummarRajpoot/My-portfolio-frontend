export type BlogCategory =
  | "Frontend"
  | "Backend"
  | "AI/ML"
  | "DevOps"
  | "Career";

export interface BlogPost {
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  readTime: string;
  category: BlogCategory;
  categoryColor: string;
  tags: string[];
  featured: boolean;
  gradient: string;
  views: string;
  likes: number;
}

export const blogPosts: BlogPost[] = [
  {
    title: "Building Scalable APIs with FastAPI and PostgreSQL",
    excerpt:
      "Learn how to build production-ready REST APIs using FastAPI with PostgreSQL database, SQLAlchemy ORM, Alembic migrations, JWT authentication and Docker deployment.",
    slug: "fastapi-postgresql-scalable-apis",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "Backend",
    categoryColor: "bg-green-500/20 text-green-400",
    tags: ["FastAPI", "Python", "PostgreSQL", "Docker"],
    featured: true,
    gradient: "from-green-600 to-teal-600",
    views: "2.4K",
    likes: 89,
  },
  {
    title: "Next.js 14 App Router: Complete Guide for 2024",
    excerpt:
      "Deep dive into Next.js 14 App Router. Server Components, Client Components, data fetching patterns, caching strategies, and best practices for production applications.",
    slug: "nextjs-14-app-router-guide",
    date: "2024-01-08",
    readTime: "12 min read",
    category: "Frontend",
    categoryColor: "bg-blue-500/20 text-blue-400",
    tags: ["Next.js", "React", "TypeScript", "Performance"],
    featured: true,
    gradient: "from-blue-600 to-purple-600",
    views: "5.1K",
    likes: 201,
  },
  {
    title: "From Zero to ML Engineer: My Complete Roadmap",
    excerpt:
      "A practical roadmap for learning machine learning in 2024. From Python basics to deep learning, the exact resources, courses and projects that helped me land ML projects.",
    slug: "ml-engineer-roadmap-2024",
    date: "2023-12-28",
    readTime: "15 min read",
    category: "AI/ML",
    categoryColor: "bg-orange-500/20 text-orange-400",
    tags: ["Machine Learning", "Python", "Career", "AI"],
    featured: true,
    gradient: "from-orange-600 to-red-600",
    views: "8.7K",
    likes: 342,
  },
  {
    title: "Docker for Developers: From Basics to Production",
    excerpt:
      "Complete Docker guide for software developers. Containers, images, Docker Compose, multi-stage builds, and deploying Dockerized apps to AWS and DigitalOcean.",
    slug: "docker-developers-guide",
    date: "2023-12-15",
    readTime: "10 min read",
    category: "DevOps",
    categoryColor: "bg-cyan-500/20 text-cyan-400",
    tags: ["Docker", "DevOps", "AWS", "Deployment"],
    featured: false,
    gradient: "from-cyan-600 to-blue-600",
    views: "3.2K",
    likes: 127,
  },
  {
    title: "TypeScript Best Practices Every Developer Should Know",
    excerpt:
      "Advanced TypeScript patterns and best practices for 2024. Generics, utility types, discriminated unions, type guards and writing truly type-safe applications.",
    slug: "typescript-best-practices",
    date: "2023-12-05",
    readTime: "9 min read",
    category: "Frontend",
    categoryColor: "bg-blue-500/20 text-blue-400",
    tags: ["TypeScript", "JavaScript", "Best Practices"],
    featured: false,
    gradient: "from-violet-600 to-blue-600",
    views: "4.5K",
    likes: 178,
  },
  {
    title: "How I Taught 10,000 Students Online: Lessons Learned",
    excerpt:
      "My personal journey of building an online teaching career while working as a software engineer. Mistakes made, lessons learned and tips for aspiring tech educators.",
    slug: "teaching-10k-students-lessons",
    date: "2023-11-28",
    readTime: "7 min read",
    category: "Career",
    categoryColor: "bg-purple-500/20 text-purple-400",
    tags: ["Teaching", "Career", "Online Education", "Growth"],
    featured: false,
    gradient: "from-purple-600 to-pink-600",
    views: "6.8K",
    likes: 289,
  },
];

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((p) => p.featured);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, category: string): BlogPost[] {
  return blogPosts
    .filter((p) => p.slug !== slug && p.category === category)
    .slice(0, 3);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
