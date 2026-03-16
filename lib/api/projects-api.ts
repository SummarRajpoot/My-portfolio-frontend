import { apiUrl } from "@/lib/constants";

export interface ProjectResponse {
  id: number;
  title: string;
  description: string;
  tech_stack: string[];
  category?: string | null;
  featured: boolean;
  live_url?: string | null;
  github_url?: string | null;
  thumbnail_gradient?: string | null;
  stats_users?: string | null;
  stats_rating?: string | null;
  stats_duration?: string | null;
  order_index: number;
  published: boolean;
  created_at: string;
}

export const projectsApi = {
  getAllProjects: async (params?: {
    category?: string;
    featured?: boolean;
    published?: boolean;
  }): Promise<ProjectResponse[]> => {
    const url = new URL(`${apiUrl}/api/projects`);
    if (params) {
      if (params.category) url.searchParams.append("category", params.category);
      if (typeof params.featured === "boolean") {
        url.searchParams.append("featured", String(params.featured));
      }
      if (typeof params.published === "boolean") {
        url.searchParams.append("published", String(params.published));
      }
    }

    const res = await fetch(url.toString());
    if (!res.ok) {
      throw new Error("Failed to fetch projects");
    }
    return res.json() as Promise<ProjectResponse[]>;
  },

  getProjectById: async (id: number): Promise<ProjectResponse | null> => {
    const res = await fetch(`${apiUrl}/api/projects/${id}`);
    if (res.status === 404) return null;
    if (!res.ok) {
      throw new Error("Failed to fetch project");
    }
    return res.json() as Promise<ProjectResponse>;
  },
};

