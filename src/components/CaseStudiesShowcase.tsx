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
        aria-label="Production case studies"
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
        className="case-panel"
      >
        <div className="case-media">
          <img
            src={current.image}
            alt={current.imageAlt}
            width={1344}
            height={756}
            className="case-img"
          />
        </div>

        <div className="case-body">
          <div className="case-meta tabular">
            <span>{current.organization}</span>
            <span>{current.period}</span>
          </div>

          <h3 className="case-title">{current.title}</h3>
          <p className="case-metric">{current.metric}</p>

          <dl className="case-specs">
            <div className="case-spec-row">
              <dt>Challenge</dt>
              <dd>{current.problem}</dd>
            </div>
            <div className="case-spec-row">
              <dt>Architecture</dt>
              <dd>{current.architecture}</dd>
            </div>
            <div className="case-spec-row">
              <dt>Outcome</dt>
              <dd>{current.outcome}</dd>
            </div>
            <div className="case-spec-row">
              <dt>Stack</dt>
              <dd>{current.stack}</dd>
            </div>
          </dl>
        </div>
      </article>
    </div>
  );
}
