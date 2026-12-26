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
              <span className="project-detail-label">Outcome</span>
              <p>{featured.impact}</p>
            </div>
            <div className="project-detail-block">
              <span className="project-detail-label">Stack</span>
              <p>{featured.stack}</p>
            </div>
            {featured.url && (
              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                View on {featured.urlLabel} ↗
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
                    {project.urlLabel} ↗
                  </a>
                )}
              </div>

              <p className="project-desc">{project.description}</p>
              <p className="project-impact">{project.impact}</p>
              <p className="project-stack">{project.stack}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
