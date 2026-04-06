"use client";
import { useEffect, useRef, useState } from "react";
import type { SkillCategory } from "@/types";

const FALLBACK_CATEGORIES = [
  {
    id: 1, name: "Backend", order: 0,
    skills: [
      { id: 1, name: "Python",              percentage: 92, level: 5 as const, icon: "", level_display: "Expert",       is_featured: true,  order: 0 },
      { id: 2, name: "Django",              percentage: 90, level: 5 as const, icon: "", level_display: "Expert",       is_featured: true,  order: 1 },
      { id: 3, name: "Django REST Framework", percentage: 88, level: 4 as const, icon: "", level_display: "Advanced",  is_featured: true,  order: 2 },
      { id: 4, name: "PostgreSQL",          percentage: 82, level: 4 as const, icon: "", level_display: "Advanced",    is_featured: false, order: 3 },
      { id: 5, name: "Redis",               percentage: 72, level: 3 as const, icon: "", level_display: "Intermediate",is_featured: false, order: 4 },
    ],
  },
  {
    id: 2, name: "Frontend", order: 1,
    skills: [
      { id: 6, name: "React.js",    percentage: 88, level: 4 as const, icon: "", level_display: "Advanced",    is_featured: true,  order: 0 },
      { id: 7, name: "Next.js",     percentage: 85, level: 4 as const, icon: "", level_display: "Advanced",    is_featured: true,  order: 1 },
      { id: 8, name: "TypeScript",  percentage: 80, level: 4 as const, icon: "", level_display: "Advanced",    is_featured: true,  order: 2 },
      { id: 9, name: "CSS / SCSS",  percentage: 90, level: 5 as const, icon: "", level_display: "Expert",      is_featured: false, order: 3 },
      { id: 10, name: "HTML5",      percentage: 95, level: 5 as const, icon: "", level_display: "Expert",      is_featured: false, order: 4 },
    ],
  },
  {
    id: 3, name: "DevOps & Tools", order: 2,
    skills: [
      { id: 11, name: "Git & GitHub",    percentage: 90, level: 5 as const, icon: "", level_display: "Expert",       is_featured: false, order: 0 },
      { id: 12, name: "Docker",          percentage: 72, level: 3 as const, icon: "", level_display: "Intermediate", is_featured: false, order: 1 },
      { id: 13, name: "Linux / Bash",    percentage: 75, level: 3 as const, icon: "", level_display: "Intermediate", is_featured: false, order: 2 },
      { id: 14, name: "REST API Design", percentage: 88, level: 4 as const, icon: "", level_display: "Advanced",     is_featured: true,  order: 3 },
    ],
  },
];

const TECH_PILLS = [
  "Python","Django","DRF","FastAPI","React","Next.js",
  "TypeScript","CSS3","PostgreSQL","Redis","Docker",
  "Git","Linux","REST API","GraphQL",
];

function AnimatedBar({ percentage }: { percentage: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(percentage), 150);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [percentage]);

  return (
    <div className="skill-bar__track" ref={ref}>
      <div className="skill-bar__fill" style={{ width: `${width}%` }} />
    </div>
  );
}

export default function SkillsSection({ categories }: { categories: SkillCategory[] }) {
  const display = categories.length > 0 ? categories : FALLBACK_CATEGORIES;

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="skills__header">
          <span className="section-tag">// What I Know</span>
          <h2 className="section-heading">SKILLS &amp; EXPERTISE</h2>
        </div>

        <div className="skills__grid">
          {display.map((cat) => (
            <div key={cat.id} className="skill-card">
              <h3 className="skill-card__title">{cat.name}</h3>
              {cat.skills.map((skill) => (
                <div key={skill.id} className="skill-bar">
                  <div className="skill-bar__header">
                    <span className="skill-bar__name">{skill.name}</span>
                    <span className="skill-bar__pct">{skill.percentage}%</span>
                  </div>
                  <AnimatedBar percentage={skill.percentage} />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="skills__pills">
          <p className="skills__pills-label">Technologies I work with</p>
          <div className="skills__pill-list">
            {TECH_PILLS.map((tech) => (
              <span key={tech} className="skill-pill">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
