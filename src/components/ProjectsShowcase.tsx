"use client";

import { useState } from "react";
import { PROJECTS, type ProjectFilter } from "@/data/portfolio";

const FILTERS: ProjectFilter[] = [
  "All",
  "Full-Stack",
  "AI & Data",
  "Frontend & Mobile",
];

export function ProjectsShowcase() {
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const visible =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const [featured, ...rest] = visible;

  return (
    <div className="projects-wrap">
      <div
        className="filter-bar"
        role="group"
        aria-label="Filter projects by category"
      >
        {FILTERS.map((item) => {
          const active = item === filter;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              className={active ? "filter-btn filter-btn-active" : "filter-btn"}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          );
        })}
      </div>

      {featured && (
        <article className="project-featured">
          <div className="project-featured-main">
            <div className="project-meta tabular">
              <span>{featured.category}</span>
              <span>{featured.period}</span>
            </div>
            <h3>{featured.title}</h3>
            <p className="project-tagline">{featured.tagline}</p>
            <p className="project-desc">{featured.description}</p>
          </div>

          <div className="project-featured-side">
            <div className="project-detail-block">
              <span className="project-detail-label">Impact</span>
              <p>{featured.impact}</p>
            </div>
            <div className="project-detail-block">
              <span className="project-detail-label">Stack</span>
              <ul className="tech-grid">
                {featured.stack.map((tech) => (
                  <li key={tech} className="tech-item">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            {featured.url && (
              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Visit {featured.urlLabel} ↗
              </a>
            )}
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <div className="project-list">
          {rest.map((project) => (
            <article key={project.title} className="project-row">
              <div className="project-row-head">
                <div>
                  <div className="project-meta tabular">
                    <span>{project.category}</span>
                    <span>{project.period}</span>
                  </div>
                  <h3>{project.title}</h3>
                </div>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    Live site ↗
                  </a>
                )}
              </div>

              <p className="project-tagline-sm">{project.tagline}</p>
              <p className="project-desc">{project.description}</p>
              <ul className="tech-grid" aria-label={`${project.title} stack`}>
                {project.stack.map((tech) => (
                  <li key={tech} className="tech-item">
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
