import { apiUrl } from "@/lib/constants";

export type SuggestionType = "course_topic" | "blog_topic" | "project_idea" | "general_feedback" | "bug_report";
export type SuggestionPriority = "low" | "normal" | "high";
export type SuggestionStatus = "pending" | "reviewing" | "accepted" | "rejected" | "implemented";

export interface SuggestionCreate {
  name: string;
  email: string;
  type: SuggestionType;
  title: string;
  description: string;
  priority: SuggestionPriority;
}

export interface SuggestionResponse extends SuggestionCreate {
  id: number;
  status: SuggestionStatus;
  admin_note?: string;
  upvotes: number;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface SuggestionPublicResponse {
  id: number;
  name: string;
  email: string;
  type: SuggestionType;
  title: string;
  description: string;
  priority: SuggestionPriority;
  status: SuggestionStatus;
  upvotes: number;
  created_at: string;
}

export interface SuggestionListResponse {
  total: number;
  suggestions: SuggestionResponse[];
}

export const suggestionsApi = {
  submit: async (data: SuggestionCreate): Promise<SuggestionPublicResponse> => {
    const res = await fetch(`${apiUrl}/api/suggestions/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.detail || "Failed to submit suggestion");
    }
    return res.json() as Promise<SuggestionPublicResponse>;
  },

  getPublic: async (params?: {
    type?: string;
    status?: string;
    sort?: string;
    skip?: number;
    limit?: number;
  }): Promise<SuggestionPublicResponse[]> => {
    const url = new URL(`${apiUrl}/api/suggestions/public`);
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined) url.searchParams.set(k, String(v));
      });
    }
    const res = await fetch(url.toString());
    if (!res.ok) {
      throw new Error("Failed to fetch public suggestions");
    }
    return res.json() as Promise<SuggestionPublicResponse[]>;
  },

  toggleUpvote: async (id: number, action: "like" | "unlike" = "like"): Promise<{ id: number; upvotes: number }> => {
    const res = await fetch(`${apiUrl}/api/suggestions/${id}/toggle-upvote?action=${action}`, {
      method: "POST",
    });
    if (!res.ok) {
      throw new Error(`Failed to ${action} suggestion`);
    }
    return res.json() as Promise<{ id: number; upvotes: number }>;
  },

  getStats: async (token: string) => {
    const res = await fetch(`${apiUrl}/api/suggestions/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      throw new Error("Failed to fetch suggestion stats");
    }
    return res.json();
  },

  getAll: async (params: {
    token: string;
    type?: string;
    status?: string;
    skip?: number;
    limit?: number;
    search?: string;
  }): Promise<{ total: number; suggestions: SuggestionResponse[] }> => {
    const url = new URL(`${apiUrl}/api/suggestions/`);
    Object.entries(params).forEach(([k, v]) => {
      if (k !== "token" && v !== undefined) url.searchParams.set(k, String(v));
    });

    const res = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${params.token}` },
    });
    if (!res.ok) {
      throw new Error("Failed to fetch suggestions");
    }
    return res.json();
  },

  update: async (id: number, data: Partial<SuggestionCreate>, token: string): Promise<SuggestionResponse> => {
    const res = await fetch(`${apiUrl}/api/suggestions/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      throw new Error("Failed to update suggestion");
    }
    return res.json();
  },

  delete: async (id: number, token: string): Promise<{ success: boolean }> => {
    const res = await fetch(`${apiUrl}/api/suggestions/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      throw new Error("Failed to delete suggestion");
    }
    return res.json();
  },
};
