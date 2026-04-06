import HeroSection     from "@/components/sections/HeroSection";
import AboutSection    from "@/components/sections/AboutSection";
import SkillsSection   from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection  from "@/components/sections/ContactSection";
import { getAbout, getProjects, getSkillCategories } from "@/lib/api";
import type { AboutProfile, Project, SkillCategory } from "@/types";

export const revalidate = 60;

async function fetchData(): Promise<{
  profile: AboutProfile | null;
  projects: Project[];
  skillCategories: SkillCategory[];
}> {
  const [profile, projects, skillCategories] = await Promise.all([
    getAbout().catch(() => null),
    getProjects().catch(() => []),
    getSkillCategories().catch(() => []),
  ]);
  return { profile, projects, skillCategories };
}

export default async function HomePage() {
  const { profile, projects, skillCategories } = await fetchData();

  return (
    <>
      <HeroSection     profile={profile} />
      <AboutSection    profile={profile} />
      <SkillsSection   categories={skillCategories} />
      <ProjectsSection projects={projects} />
      <ContactSection  profile={profile} />
    </>
  );
}
