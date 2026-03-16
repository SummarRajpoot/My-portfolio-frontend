import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import CertificatesSection from "@/components/sections/CertificatesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import CoursesSection from "@/components/sections/CoursesSection";
import { BlogSection } from "@/components/sections/BlogSection";
import SuggestionsTeaser from "@/components/sections/SuggestionsTeaser";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import HireMeSection from "@/components/sections/HireMeSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <CertificatesSection />
      <ProjectsSection />
      <CoursesSection />
      <BlogSection />
      <SuggestionsTeaser />
      <TestimonialsSection />
      <HireMeSection />
      <ContactSection />
    </main>
  );
}
