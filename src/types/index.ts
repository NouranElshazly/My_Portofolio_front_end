export interface AboutProfile {
  id: number;
  name: string;
  title: string;
  bio: string;
  bio_short: string;
  email: string;
  phone: string;
  location: string;
  github_url: string;
  linkedin_url: string;
  twitter_url: string;
  resume_url: string;
  avatar: string | null;
  years_of_experience: number;
  is_available: boolean;
}

export interface Technology {
  id: number;
  name: string;
  icon: string;
  color: string;
}

export interface ProjectImage {
  id: number;
  image: string;
  caption: string;
  order: number;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  short_description: string;
  technologies: Technology[];
  thumbnail: string | null;
  github_url: string;
  live_url: string;
  status: "completed" | "in_progress" | "planned";
  is_featured: boolean;
  order: number;
  images?: ProjectImage[];
}

export interface Skill {
  id: number;
  name: string;
  icon: string;
  level: 1 | 2 | 3 | 4 | 5;
  level_display: string;
  percentage: number;
  is_featured: boolean;
  order: number;
}

export interface SkillCategory {
  id: number;
  name: string;
  order: number;
  skills: Skill[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  email_sent: boolean;
  data: ContactFormData & { id: number; created_at: string };
}
