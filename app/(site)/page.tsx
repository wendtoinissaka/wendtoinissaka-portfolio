import HeroSection from "@/components/sections/Hero";
import AboutSection from "@/components/about/AboutSection";
import SkillsSection from "@/components/sections/Skills";
import ProjectsSection from "@/components/sections/Projects";
import ExperienceSection from "@/components/sections/Experience";
import ContactSection from "@/components/sections/Contact";
import CertificationSection from "@/components/sections/Certification";
import BlogSection from "@/components/sections/Blog";

export default function Home() {
  return (
    <div className="bg-slate-950 text-slate-100">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <HeroSection />

        <div className="mt-8 space-y-5">
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <CertificationSection />
          <BlogSection />
          <ContactSection />
        </div>
      </div>
    </div>
  );
}
