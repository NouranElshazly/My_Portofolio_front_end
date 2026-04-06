import { Github, ExternalLink } from "lucide-react";
import type { Project } from "@/types";

export default function ProjectCard({ project }: { project: Project }) {
  const badgeClass =
    project.status === "completed"
      ? "project-card__badge"
      : project.status === "in_progress"
      ? "project-card__badge project-card__badge--progress"
      : "project-card__badge project-card__badge--planned";

  const badgeLabel =
    project.status === "completed"
      ? "Completed"
      : project.status === "in_progress"
      ? "In Progress"
      : "Planned";

  return (
    <article className="project-card">
      {/* Thumbnail */}
      <div className="project-card__thumb">
        {project.thumbnail ? (
          <img src={project.thumbnail} alt={project.title} />
        ) : (
          <div className="project-card__placeholder">
            {project.title.charAt(0)}
          </div>
        )}
        <span className={badgeClass}>{badgeLabel}</span>
        {project.is_featured && (
          <span className="project-card__featured">Featured</span>
        )}
      </div>

      {/* Body */}
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.short_description}</p>

        {/* Tech tags */}
        <div className="project-card__tags">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech.id} className="project-card__tag">
              {tech.name}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="project-card__tag project-card__tag--more">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="project-card__links">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
            >
              <Github size={13} />
              Code
            </a>
          )}
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link project-card__link--live"
            >
              <ExternalLink size={13} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
