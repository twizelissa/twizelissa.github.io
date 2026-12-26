"use client";

import { useState } from "react";
import { CASE_STUDIES } from "@/data/portfolio";

export function CaseStudiesShowcase() {
  const [activeId, setActiveId] = useState(CASE_STUDIES[0].id);
  const current =
    CASE_STUDIES.find((item) => item.id === activeId) ?? CASE_STUDIES[0];

  return (
    <div className="case-showcase">
      <div
        className="case-tabs"
        role="tablist"
        aria-label="Engineering case studies"
      >
        {CASE_STUDIES.map((study) => {
          const isActive = study.id === current.id;
          return (
            <button
              key={study.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`case-panel-${study.id}`}
              id={`case-tab-${study.id}`}
              className={isActive ? "case-tab case-tab-active" : "case-tab"}
              onClick={() => setActiveId(study.id)}
            >
              <span className="case-tab-title">{study.tabLabel}</span>
              <span className="case-tab-org">{study.organization}</span>
            </button>
          );
        })}
      </div>

      <article
        role="tabpanel"
        id={`case-panel-${current.id}`}
        aria-labelledby={`case-tab-${current.id}`}
        className={
          current.image ? "case-panel" : "case-panel case-panel-single"
        }
      >
        {current.image && (
          <div className="case-media-col">
            <div className="case-media">
              <img
                src={current.image}
                alt={current.imageAlt ?? current.title}
                width={1344}
                height={756}
                className="case-img"
              />
            </div>

            <div className="case-stack-wrap" aria-label="Technologies used">
              <div className="case-stack-label">Technologies used</div>
              <ul className="tech-grid">
                {current.stack.map((tech) => (
                  <li key={tech} className="tech-item">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {current.liveUrl && (
              <div className="case-live-row">
                <a
                  href={current.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Visit {current.liveLabel} ↗
                </a>
              </div>
            )}
          </div>
        )}

        <div className="case-body">
          <div className="case-meta tabular">
            <span>{current.organization}</span>
            <span>{current.period}</span>
          </div>

          <h3 className="case-title">{current.title}</h3>
          <p className="case-role">{current.role}</p>
          <p className="case-metric">{current.headlineResult}</p>

          <dl className="case-specs">
            <div className="case-spec-row">
              <dt>The problem</dt>
              <dd>{current.problem}</dd>
            </div>
            <div className="case-spec-row">
              <dt>What I built</dt>
              <dd>{current.whatIBuilt}</dd>
            </div>
            <div className="case-spec-row">
              <dt>Hard decision</dt>
              <dd>{current.hardDecision}</dd>
            </div>
            <div className="case-spec-row">
              <dt>The result</dt>
              <dd>{current.result}</dd>
            </div>
          </dl>

          {!current.image && (
            <div className="case-footer-meta">
              <ul className="tech-grid" aria-label="Technologies used">
                {current.stack.map((tech) => (
                  <li key={tech} className="tech-item">
                    {tech}
                  </li>
                ))}
              </ul>
              {current.liveUrl && (
                <a
                  href={current.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Visit {current.liveLabel} ↗
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
