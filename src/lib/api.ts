import axios from "axios";
import type {
  AboutProfile, Project, SkillCategory, Skill,
  ContactFormData, ContactResponse,
} from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

export async function getAbout(): Promise<AboutProfile> {
  const { data } = await api.get<AboutProfile>("/about/");
  return data;
}

export async function getProjects(params?: { is_featured?: boolean; status?: string }): Promise<Project[]> {
  const { data } = await api.get("/projects/", { params });
  return data.results ?? data;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const { data } = await api.get("/projects/featured/");
  return data.results ?? data;
}

export async function getProjectBySlug(slug: string): Promise<Project> {
  const { data } = await api.get<Project>(`/projects/${slug}/`);
  return data;
}

export async function getSkillCategories(): Promise<SkillCategory[]> {
  const { data } = await api.get("/skills/categories/");
  return data.results ?? data;
}

export async function getFeaturedSkills(): Promise<Skill[]> {
  const { data } = await api.get("/skills/featured/");
  return data.results ?? data;
}

export async function sendContactMessage(formData: ContactFormData): Promise<ContactResponse> {
  const { data } = await api.post<ContactResponse>("/contact/", formData);
  return data;
}
