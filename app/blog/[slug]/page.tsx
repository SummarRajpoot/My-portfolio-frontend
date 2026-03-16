import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  blogPosts,
  getPostBySlug,
  getRelatedPosts,
  formatDate,
  type BlogPost,
} from "@/lib/data/blog-data";
import BlogDetailClient from "@/components/blog/BlogDetailClient";
import RelatedPostCard from "@/components/blog/RelatedPostCard";

// ─── Static generation ─────────────────────────────────────────────────────────

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} | Muhammad Summar`,
    description: post.excerpt,
  };
}

// ─── Article content map ───────────────────────────────────────────────────────

const ARTICLE_CONTENT: Record<string, string[]> = {
  "fastapi-postgresql-scalable-apis": [
    "FastAPI has quickly become one of the most popular Python frameworks for building REST APIs, and for good reason. With built-in support for async/await, automatic OpenAPI documentation, and Pydantic-based data validation, it lets you build production-grade APIs faster than ever before.",
    "In this guide, we'll set up a complete FastAPI project from scratch. We'll use PostgreSQL as our database, SQLAlchemy as the ORM layer, and Alembic for database migrations. By the end, you'll have a rock-solid API architecture that scales to thousands of concurrent users.",
    "## Setting Up the Project Structure\n\nOrganizing your FastAPI project properly from the start saves countless hours down the line. We'll follow a domain-driven design approach with separate routers, models, schemas, and service layers. Here's the folder structure we'll build:\n\n```python\n/app\n  /api\n    /v1\n      /routes\n  /core\n    config.py\n    security.py\n  /db\n    base.py\n    session.py\n  /models\n  /schemas\n  /services\nmain.py\n```",
    "## Database Configuration with SQLAlchemy\n\nConnecting FastAPI to PostgreSQL through SQLAlchemy requires an async engine. We use `asyncpg` as the driver for maximum performance:\n\n```python\nfrom sqlalchemy.ext.asyncio import create_async_engine, AsyncSession\nfrom sqlalchemy.orm import sessionmaker\n\nDATABASE_URL = \"postgresql+asyncpg://user:pass@localhost/dbname\"\n\nengine = create_async_engine(DATABASE_URL, echo=True)\nAsyncSessionLocal = sessionmaker(engine, class_=AsyncSession)\n```",
    "## JWT Authentication Flow\n\nSecuring your API endpoints with JWT is straightforward in FastAPI. We create two tokens — an access token (short-lived, 15 minutes) and a refresh token (7 days). The `python-jose` library handles the signing and verification, while `passlib` with bcrypt handles password hashing.",
    "## Docker & Deployment\n\nPackaging the API in Docker ensures consistent behaviour across all environments. A multi-stage Dockerfile keeps the final image lean. Combine it with a `docker-compose.yml` that spins up the API, PostgreSQL, and a Redis cache, and you have a fully reproducible stack that any developer on your team can run with a single command.",
  ],
  "nextjs-14-app-router-guide": [
    "Next.js 14 introduced the stable App Router, fundamentally changing how we build React applications. After months of production use, I can confidently say it's the most significant shift in React architecture since hooks — and it's well worth the learning curve.",
    "The App Router uses React Server Components (RSC) by default, which means your components render on the server and send only HTML to the client. This dramatically reduces the JavaScript bundle size and improves Time-to-Interactive scores. But understanding when to reach for `'use client'` is crucial.",
    "## Server Components vs Client Components\n\nThe golden rule: prefer server components unless you need interactivity, browser APIs, or React state. Server components can `await` data directly — no `useEffect`, no loading state:\n\n```tsx\n// app/posts/page.tsx — a Server Component\nexport default async function PostsPage() {\n  const posts = await fetch('https://api.example.com/posts').then(r => r.json());\n  return <PostList posts={posts} />;\n}\n```",
    "## Data Fetching Patterns\n\nWith the App Router, `fetch` is extended with a `cache` option. `{ cache: 'force-cache' }` caches indefinitely (like `getStaticProps`), `{ cache: 'no-store' }` always fetches fresh data (like `getServerSideProps`), and `{ next: { revalidate: 60 } }` revalidates every 60 seconds (like ISR).",
    "## Parallel Routes and Intercepting Routes\n\nOne of the App Router's killer features is Parallel Routes via `@folder` convention. You can render multiple pages in the same layout simultaneously — perfect for dashboards with independent data streams or modal overlays that preserve the URL.",
    "## Common Pitfalls to Avoid\n\nThe most common mistake I see is unnecessarily marking components `'use client'` when they don't need to be. This forces the entire subtree to become a client bundle. Keep `'use client'` boundaries as leaf-level as possible, passing serializable props down from server components.",
  ],
  "ml-engineer-roadmap-2024": [
    "Two years ago I knew nothing about machine learning. Today I've built and shipped three production ML systems. This is the exact roadmap I followed — the resources that worked, the ones that didn't, and the projects that actually opened doors to paid gigs.",
    "The machine learning field can feel overwhelming from the outside. But the dirty secret is that 80% of real-world ML engineering is just software engineering with a statistics layer on top. If you already write code, you're halfway there.",
    "## Phase 1: Mathematical Foundations (4-6 weeks)\n\nYou don't need a PhD — you need just enough maths to understand what the algorithms are doing. Focus on three areas: Linear Algebra (vectors, matrices, dot products), Calculus (gradients, chain rule for backprop), and Statistics (probability, distributions, Bayes' theorem).\n\n> **Best resource:** 3Blue1Brown's Essence of Linear Algebra + Essence of Calculus on YouTube. Free, visual, and brilliant.",
    "## Phase 2: Python & Data Stack (3-4 weeks)\n\nGet comfortable with NumPy, Pandas, Matplotlib, and Scikit-learn. These aren't optional extras — they're the daily tools of every ML engineer. Kaggle's free micro-courses are the fastest way to get practical here:\n\n```python\nimport pandas as pd\nimport numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)\nscaler = StandardScaler()\nX_train = scaler.fit_transform(X_train)\n```",
    "## Phase 3: Deep Learning with TensorFlow/PyTorch (8-10 weeks)\n\nI started with TensorFlow and the Keras API because the documentation is excellent. But I now reach for PyTorch for research and custom architectures. Learn both. The concepts are identical — only the syntax differs.",
    "## The Portfolio Projects That Got Me Hired\n\nForget MNIST classifiers. Clients care about these: a sentiment analysis API with a FastAPI backend (shows full-stack ML skills), a fine-tuned language model for a specific domain (shows you understand transfer learning), and a computer vision pipeline that runs in a Docker container (shows production mindset). Build these three and you're ahead of 95% of ML 'learners'.",
  ],
  "docker-developers-guide": [
    "Docker has been part of my daily workflow for three years, and I genuinely believe it's the single technology that has had the biggest impact on my productivity as a developer. No more 'works on my machine'. No more dependency conflicts. No more multi-page setup docs for new team members.",
    "This guide assumes you know how to code but have never used Docker seriously. By the end, you'll understand containers deeply enough to containerize any application, write efficient Dockerfiles, orchestrate multi-service apps with Compose, and deploy to a cloud VM.",
    "## Containers vs Virtual Machines\n\nThe key insight: containers share the host OS kernel. They're not tiny VMs — they're isolated processes with their own filesystem. This makes them start in milliseconds and use megabytes (not gigabytes) of RAM. A container image is just a layered filesystem snapshot.",
    "## Writing Efficient Dockerfiles\n\nEvery `RUN`, `COPY`, and `ADD` instruction creates a new layer. Docker caches these layers aggressively — but invalidates all downstream layers when one changes. Always install dependencies *before* copying application code:\n\n```dockerfile\nFROM python:3.11-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nCMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\"]\n```",
    "## Docker Compose for Local Development\n\nCompose is where Docker gets truly powerful. Define your entire application stack — API, database, cache, message queue — in a single `docker-compose.yml`. One command to start everything, one command to tear it down. Your CI pipeline uses the same file.",
    "## Deploying to AWS EC2 and DigitalOcean\n\nFor a typical web app, the deployment flow is: build the image locally (or in CI), push to a registry (Docker Hub or AWS ECR), SSH into the server, pull the latest image, and restart the container. With a $6/month DigitalOcean Droplet and this workflow, you have a professional deployment pipeline.",
  ],
  "typescript-best-practices": [
    "After three years of writing TypeScript in production, I've developed strong opinions about what makes TypeScript code genuinely robust versus what just looks typed on the surface. Passing `any` to silence the compiler isn't TypeScript — it's JavaScript with extra steps.",
    "This article doesn't cover the basics. If you're new to TypeScript, start with the official handbook. This is for developers who are already using TypeScript but want to write code that's truly type-safe, maintainable, and expressive.",
    "## Discriminated Unions Are Your Best Friend\n\nThe pattern I use most in production is discriminated unions for modelling state:\n\n```typescript\ntype RequestState<T> =\n  | { status: 'idle' }\n  | { status: 'loading' }\n  | { status: 'success'; data: T }\n  | { status: 'error'; message: string };\n\n// TypeScript narrows the type perfectly in each branch\nif (state.status === 'success') {\n  console.log(state.data); // typed as T ✓\n}\n```",
    "## Generics Done Right\n\nGenerics are powerful but easy to overuse. The right time to reach for a generic is when a function should work with *any* type but still maintain the relationship between inputs and outputs. A typed `identity` function is a toy example — a typed `useLocalStorage<T>` hook is genuine value:\n\n```typescript\nfunction useLocalStorage<T>(key: string, initial: T): [T, (val: T) => void] {\n  // implementation\n}\n```",
    "## Avoid These Common Mistakes\n\nFour patterns I see most often that undermine type safety: using `any` instead of `unknown` for external data, forgetting to narrow after an `as` assertion, typing event handlers as `Event` instead of the more specific subtype, and using `Object` or `{}` instead of `Record<string, unknown>`.",
    "## Utility Types Worth Knowing Cold\n\n`Partial<T>`, `Required<T>`, `Pick<T, K>`, `Omit<T, K>`, `Readonly<T>`, `Record<K, V>`, `ReturnType<F>`, `Parameters<F>`, `Awaited<T>`. Know these inside-out and you'll rarely need to reach for a type assertion.",
  ],
  "teaching-10k-students-lessons": [
    "I remember the first time I hit 100 subscribers on my YouTube channel. I messaged my friend at 11pm, barely able to believe it. Today that number is over 10,000, and I still teach while working as a full-time software engineer. Here's everything I wish I'd known.",
    "The biggest misconception about online teaching is that you need to be a world-leading expert. You don't. You need to be three steps ahead of your student and excellent at explaining things clearly. Teaching forced me to understand my own field more deeply than anything else I've ever done.",
    "## The Biggest Mistake I Made Early On\n\nI spent three months perfecting my first course before publishing it. It was a disaster — not because the content was bad, but because I was optimising for something nobody had validated yet. The right approach: record a two-lecture pilot, publish it for free, and see if anyone engages. Validation before production.",
    "## What Students Actually Want\n\nAfter thousands of reviews, I can tell you exactly what students care about: they want you to be *specific*, not general. They don't want theory — they want code they can run today. They don't want best-case scenarios — they want to know what breaks and how to fix it. The courses that fail are the ones that are too polished and too abstract.",
    "## Balancing a Day Job and a Teaching Career\n\nI record one lesson per week. That's it. One 15–20 minute lesson, scripted on Sunday afternoon (30 min), recorded Monday evening (45 min), edited Tuesday (30 min). Over a year, that compounds into a comprehensive course. Consistency beats intensity every single time.\n\n> **The meta lesson:** Shipping imperfect things consistently creates more value than shipping perfect things occasionally.",
    "## The Unexpected Career Benefits\n\nTeaching forced me to build more projects (students need working examples), write better documentation (courses are just structured documentation), and communicate more clearly in code reviews and client calls. I became a significantly better engineer because I started teaching. That was a surprise I didn't expect.",
  ],
};

function getArticleParagraphs(slug: string): string[] {
  return (
    ARTICLE_CONTENT[slug] ?? [
      "This article is coming soon. Check back later for the full content.",
    ]
  );
}

// ─── Table of contents builder ─────────────────────────────────────────────────

function extractHeadings(paragraphs: string[]): string[] {
  const headings: string[] = [];
  for (const para of paragraphs) {
    const match = para.match(/^## (.+)/);
    if (match) headings.push(match[1]);
  }
  return headings;
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = getRelatedPosts(params.slug, post.category);
  const paragraphs = getArticleParagraphs(params.slug);
  const headings = extractHeadings(paragraphs);

  return (
    <BlogDetailClient
      post={post}
      related={related}
      paragraphs={paragraphs}
      headings={headings}
    />
  );
}
