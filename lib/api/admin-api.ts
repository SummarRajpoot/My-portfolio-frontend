import { apiUrl } from "../constants";

const getAuthHeader = () => {
  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
  return {
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

export interface AdminStats {
  overview: {
    total_messages: number;
    unread_messages: number;
    total_projects: number;
    published_projects: number;
    total_blog_posts: number;
    published_posts: number;
    total_testimonials: number;
    pending_testimonials: number;
  };
  recent_messages: unknown[];
  top_blog_posts: unknown[];
  monthly_messages: { month: string; count: number }[];
}

export const adminApi = {
  // Auth
  login: async (email: string, password: string) => {
    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);
    
    const res = await fetch(`${apiUrl}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData,
    });
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.detail || "Invalid credentials");
    }
    return res.json();
  },

  verifyToken: async () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
    if (!token) return false;
    
    try {
      const res = await fetch(`${apiUrl}/api/auth/verify`, {
        headers: getAuthHeader(),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  getStats: async (): Promise<AdminStats> => {
    const res = await fetch(`${apiUrl}/api/admin/stats`, {
      headers: getAuthHeader(),
    });
    if (!res.ok) throw new Error("Unauthorized");
    return res.json();
  },

  // Blog
  getAllPosts: async () => {
    const res = await fetch(`${apiUrl}/api/blog/posts?published=null`, {
      headers: getAuthHeader(),
    });
    return res.json();
  },
  createPost: async (data: Record<string, unknown>) => {
    const res = await fetch(`${apiUrl}/api/blog/posts`, {
      method: "POST",
      headers: getAuthHeader(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  updatePost: async (slug: string, data: Partial<Record<string, unknown>>) => {
    const res = await fetch(`${apiUrl}/api/blog/posts/${slug}`, {
      method: "PUT",
      headers: getAuthHeader(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  deletePost: async (slug: string) => {
    const res = await fetch(`${apiUrl}/api/blog/posts/${slug}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // Projects
  getProjects: async () => {
    const res = await fetch(`${apiUrl}/api/projects?published=null`, {
      headers: getAuthHeader(),
    });
    return res.json();
  },
  createProject: async (data: Record<string, unknown>) => {
    const res = await fetch(`${apiUrl}/api/projects`, {
      method: "POST",
      headers: getAuthHeader(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  updateProject: async (id: number, data: Partial<Record<string, unknown>>) => {
    const res = await fetch(`${apiUrl}/api/projects/${id}`, {
      method: "PUT",
      headers: getAuthHeader(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  deleteProject: async (id: number) => {
    const res = await fetch(`${apiUrl}/api/projects/${id}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // Testimonials
  getAllTestimonials: async () => {
    const res = await fetch(`${apiUrl}/api/testimonials/all`, {
      headers: getAuthHeader(),
    });
    return res.json();
  },
  approveTestimonial: async (id: number) => {
    const res = await fetch(`${apiUrl}/api/testimonials/${id}/approve`, {
      method: "PATCH",
      headers: getAuthHeader(),
    });
    return res.json();
  },
  rejectTestimonial: async (id: number) => {
    const res = await fetch(`${apiUrl}/api/testimonials/${id}/reject`, {
      method: "PATCH",
      headers: getAuthHeader(),
    });
    return res.json();
  },
  deleteTestimonial: async (id: number) => {
    const res = await fetch(`${apiUrl}/api/testimonials/${id}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },

  // Messages
  getMessages: async () => {
    const res = await fetch(`${apiUrl}/api/contact/messages`, {
      headers: getAuthHeader(),
    });
    return res.json();
  },
  markRead: async (id: number) => {
    const res = await fetch(`${apiUrl}/api/contact/messages/${id}/read`, {
      method: "PATCH",
      headers: getAuthHeader(),
    });
    return res.json();
  },
  markReplied: async (id: number) => {
    const res = await fetch(`${apiUrl}/api/contact/messages/${id}/replied`, {
      method: "PATCH",
      headers: getAuthHeader(),
    });
    return res.json();
  },
  deleteMessage: async (id: number) => {
    const res = await fetch(`${apiUrl}/api/contact/messages/${id}`, {
      method: "DELETE",
      headers: getAuthHeader(),
    });
    return res.json();
  },
};
