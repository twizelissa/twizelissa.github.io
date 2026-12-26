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
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      <div className="filter-bar" role="tablist" aria-label="Filter shipped projects">
        {FILTERS.map((f) => {
          const active = filter === f;
          const count =
            f === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === f).length;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              className={`filter-pill ${active ? "is-active" : ""}`}
              onClick={() => setFilter(f)}
            >
              <span>{f}</span>
              <span className="filter-count mono tabular">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="projects-grid">
        {visible.map((project, idx) => (
          <article key={project.title} className="project-card">
            <div className="project-top">
              <div className="project-tags">
                <span className="project-num mono">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="project-cat mono">{project.tag}</span>
              </div>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-ext mono"
                >
                  Live ↗
                </a>
              )}
            </div>

            <h3 className="project-title">
              {project.url ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  {project.title}
                </a>
              ) : (
                project.title
              )}
            </h3>

            <p className="project-desc">{project.description}</p>

            <div className="project-highlight">
              <span className="highlight-dot" aria-hidden="true" />
              <span>{project.highlight}</span>
            </div>

            <ul className="chip-row" aria-label={`${project.title} tech stack`}>
              {project.stack.map((tech) => (
                <li key={tech} className="mono-chip mono">
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
