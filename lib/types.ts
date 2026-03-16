export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  platform: string;
  url: string;
  thumbnail: string;
  students: number;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  message: string;
  avatar: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'Frontend' | 'Backend' | 'AI/ML' | 'Tools' | 'Soft Skills';
}

export type SiteConfig = {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  year: number;
  email: string;
  contact: {
    email: string;
    phone: string;
    altPhone: string;
  };
  social: {
    linkedin: string;
    tiktok: string;
    facebook: string;
    instagram: string;
    youtube: string;
    github: string;
    twitter: string;
  };
};
