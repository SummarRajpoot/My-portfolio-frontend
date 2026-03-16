import { SiteConfig } from "./types";

export const apiUrl: string = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const siteConfig: SiteConfig = {
  name: "Muhammad Summar Usman Nasir",
  shortName: "M. Summar",
  role: "Software Engineer",
  tagline: "Building software. Teaching the world.",
  year: 2024,
  email: "ranasummar48@gmail.com",
  contact: {
    email: "ranasummar48@gmail.com",
    phone: "+92 (308) 732-2219",
    altPhone: "0370-6020970",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/rana-summar-295a1a262/",
    tiktok: "https://www.tiktok.com/@ranasummar_0",
    facebook: "https://www.facebook.com/share/1KubRomdkX/",
    instagram: "https://www.instagram.com/ranasummar_0?igsh=Ymk1ZHJuZTNoc2dq",
    youtube: "https://www.youtube.com/@ranasummar_0",
    github: "https://github.com/yourusername",
    twitter: "https://twitter.com/yourusername",
  },
};
