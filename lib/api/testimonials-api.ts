import { apiUrl } from "@/lib/constants";

export interface TestimonialResponse {
  id: number;
  name: string;
  role?: string | null;
  company?: string | null;
  country?: string | null;
  flag?: string | null;
  message: string;
  rating: number;
  avatar_initials?: string | null;
  avatar_gradient?: string | null;
  type: string;
  project?: string | null;
  approved: boolean;
  created_at: string;
}

export const testimonialsApi = {
  getAllTestimonials: async (type?: string): Promise<TestimonialResponse[]> => {
    const url = new URL(`${apiUrl}/api/testimonials`);
    if (type) {
      url.searchParams.append("type", type);
    }

    const res = await fetch(url.toString());
    if (!res.ok) {
      throw new Error("Failed to fetch testimonials");
    }
    return res.json() as Promise<TestimonialResponse[]>;
  },
};

