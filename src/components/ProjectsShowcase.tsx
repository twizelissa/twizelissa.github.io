"use client";

import { useEffect, useState } from "react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

export function ProjectsShowcase() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelected(null);
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <>
      <div className="project-grid">
        {PROJECTS.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-card-top">
              <span className="project-cat">{project.category}</span>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-ext-link"
                >
                  Visit ↗
                </a>
              )}
            </div>

            <h3>
              <button
                type="button"
                className="project-card-trigger"
                onClick={() => setSelected(project)}
              >
                {project.title}
              </button>
            </h3>

            <p className="project-desc">{project.description}</p>

            <div className="project-card-foot">
              <div className="project-stack">{project.stack}</div>
              <button
                type="button"
                className="project-more-btn"
                onClick={() => setSelected(project)}
              >
                Details →
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setSelected(null)}
        >
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <div className="modal-meta tabular">
                  <span>{selected.category}</span>
                  <span>{selected.period}</span>
                </div>
                <h3 id="project-modal-title" className="modal-title">
                  {selected.title}
                </h3>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
              >
                Close
              </button>
            </div>

            <p className="modal-overview">{selected.overview}</p>

            <div className="modal-section">
              <h4>What I built</h4>
              <ul className="modal-list">
                {selected.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <dl className="modal-specs">
              <div className="modal-spec-row">
                <dt>Result</dt>
                <dd>{selected.impact}</dd>
              </div>
              <div className="modal-spec-row">
                <dt>Technologies</dt>
                <dd>{selected.stack}</dd>
              </div>
            </dl>

            <div className="modal-actions">
              {selected.url && (
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Open {selected.urlLabel} ↗
                </a>
              )}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
