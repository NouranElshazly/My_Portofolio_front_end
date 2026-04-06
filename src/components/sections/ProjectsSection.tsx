"use client";
import { useState } from "react";
import type { Project } from "@/types";
import ProjectCard from "@/components/ui/ProjectCard";

type Filter = "all" | "featured" | "completed" | "in_progress";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all",         label: "All" },
  { key: "featured",    label: "Featured" },
  { key: "completed",   label: "Completed" },
  { key: "in_progress", label: "In Progress" },
];

const DEMO_PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    slug: "ecommerce-platform",
    description: "Full-featured e-commerce platform with Django backend and React frontend.",
    short_description: "Full-stack e-commerce with cart, payments, and admin dashboard.",
    technologies: [
      { id: 1, name: "Django",     icon: "", color: "" },
      { id: 2, name: "React",      icon: "", color: "" },
      { id: 3, name: "PostgreSQL", icon: "", color: "" },
      { id: 4, name: "Stripe",     icon: "", color: "" },
      { id: 5, name: "Redis",      icon: "", color: "" },
      { id: 6, name: "Docker",     icon: "", color: "" },
    ],
    thumbnail: null,
    github_url: "https://github.com",
    live_url: "https://example.com",
    status: "completed",
    is_featured: true,
    order: 1,
  },
  {
    id: 2,
    title: "Task Management API",
    slug: "task-management-api",
    description: "RESTful API built with Django REST Framework for task management with team collaboration.",
    short_description: "REST API with JWT auth, filtering, and team collaboration features.",
    technologies: [
      { id: 1, name: "Django", icon: "", color: "" },
      { id: 7, name: "DRF",    icon: "", color: "" },
      { id: 5, name: "Redis",  icon: "", color: "" },
      { id: 6, name: "Docker", icon: "", color: "" },
    ],
    thumbnail: null,
    github_url: "https://github.com",
    live_url: "",
    status: "completed",
    is_featured: true,
    order: 2,
  },
  {
    id: 3,
    title: "Portfolio CMS",
    slug: "portfolio-cms",
    description: "Dynamic portfolio builder with Next.js and headless CMS.",
    short_description: "This very portfolio — built with Next.js 14 and Django REST API.",
    technologies: [
      { id: 8, name: "Next.js",    icon: "", color: "" },
      { id: 9, name: "TypeScript", icon: "", color: "" },
      { id: 1, name: "Django",     icon: "", color: "" },
      { id: 7, name: "DRF",        icon: "", color: "" },
    ],
    thumbnail: null,
    github_url: "https://github.com",
    live_url: "https://example.com",
    status: "in_progress",
    is_featured: false,
    order: 3,
  },
];

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const source = projects.length > 0 ? projects : DEMO_PROJECTS;

  const filtered = source.filter((p) => {
    if (filter === "all")      return true;
    if (filter === "featured") return p.is_featured;
    return p.status === filter;
  });

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="projects__header">
          <span className="section-tag">// What I&apos;ve Built</span>
          <h2 className="section-heading">MY PROJECTS</h2>
        </div>

        {/* Filter tabs — only show when real API data is loaded */}
        {projects.length > 0 && (
          <div className="projects__filters">
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                className={`filter-btn${filter === key ? " active" : ""}`}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="projects__grid">
          {filtered.length > 0 ? (
            filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <p className="projects__empty">No projects found for this filter.</p>
          )}
        </div>

        {projects.length === 0 && (
          <p className="projects__demo-note">
            * Demo data shown — connect your Django API to see real projects
          </p>
        )}
      </div>
    </section>
  );
}
