import { apiUrl } from "@/lib/constants";

export interface BlogPostResponse {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  thumbnail_gradient?: string | null;
  featured: boolean;
  published: boolean;
  views: number;
  likes: number;
  read_time?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  created_at: string;
  updated_at: string;
}

export interface BlogListResponse {
  total: number;
  posts: BlogPostResponse[];
}

export const blogApi = {
  getAllPosts: async (params?: {
    category?: string;
    featured?: boolean;
    published?: boolean;
    skip?: number;
    limit?: number;
  }): Promise<BlogListResponse> => {
    const url = new URL(`${apiUrl}/api/blog/posts`);
    if (params) {
      if (params.category) url.searchParams.append("category", params.category);
      if (typeof params.featured === "boolean") {
        url.searchParams.append("featured", String(params.featured));
      }
      if (typeof params.published === "boolean") {
        url.searchParams.append("published", String(params.published));
      }
      if (typeof params.skip === "number") {
        url.searchParams.append("skip", String(params.skip));
      }
      if (typeof params.limit === "number") {
        url.searchParams.append("limit", String(params.limit));
      }
    }

    const res = await fetch(url.toString());
    if (!res.ok) {
      throw new Error("Failed to fetch posts");
    }
    return res.json() as Promise<BlogListResponse>;
  },

  getPostBySlug: async (slug: string): Promise<BlogPostResponse | null> => {
    const res = await fetch(`${apiUrl}/api/blog/posts/${slug}`);
    if (res.status === 404) return null;
    if (!res.ok) {
      throw new Error("Failed to fetch post");
    }
    return res.json() as Promise<BlogPostResponse>;
  },

  likePost: async (slug: string): Promise<{ likes: number }> => {
    const res = await fetch(`${apiUrl}/api/blog/posts/${slug}/like`, {
      method: "POST",
    });
    if (!res.ok) {
      throw new Error("Failed to like post");
    }
    return res.json() as Promise<{ likes: number }>;
  },

  getCategories: async (): Promise<{ category: string; count: number }[]> => {
    const res = await fetch(`${apiUrl}/api/blog/categories`);
    if (!res.ok) {
      throw new Error("Failed to fetch categories");
    }
    return res.json() as Promise<{ category: string; count: number }[]>;
  },
};

