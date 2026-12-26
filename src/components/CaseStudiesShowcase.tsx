"use client";

import { useState } from "react";
import { CASE_STUDIES, type CaseStudy } from "@/data/portfolio";

export function CaseStudiesShowcase() {
  const [activeId, setActiveId] = useState<string>(CASE_STUDIES[0].id);
  const active: CaseStudy =
    CASE_STUDIES.find((c) => c.id === activeId) || CASE_STUDIES[0];

  return (
    <div className="cases-shell">
      <div className="case-tabs" role="tablist" aria-label="Flagship case studies">
        {CASE_STUDIES.map((cs) => {
          const isActive = cs.id === active.id;
          return (
            <button
              key={cs.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${cs.id}`}
              id={`tab-${cs.id}`}
              className={`case-tab ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveId(cs.id)}
            >
              <span className="case-tab-num mono">{cs.index}</span>
              <span className="case-tab-body">
                <span className="case-tab-title">{cs.title}</span>
                <span className="case-tab-sub">{cs.eyebrow}</span>
              </span>
            </button>
          );
        })}
      </div>

      <article
        id={`panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
        className="case-stage"
      >
        <div className="case-visual-col">
          <div className="case-media">
            <img
              src={active.image}
              alt={active.imageAlt}
              width={1280}
              height={720}
              loading="lazy"
            />
            <span className="case-index-badge mono">CASE {active.index}</span>
          </div>

          <div className="case-metrics-grid">
            {active.metrics.map((m) => (
              <div key={m.label} className="case-metric">
                <div className="case-metric-val mono tabular">{m.value}</div>
                <div className="case-metric-lbl">{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="case-detail-col">
          <div className="case-eyebrow mono">{active.eyebrow}</div>
          <h3 className="case-title">{active.title}</h3>
          <p className="case-tagline">{active.tagline}</p>

          <div className="case-block">
            <div className="case-block-label mono">01 · Challenge</div>
            <p className="case-block-text">{active.challenge}</p>
          </div>

          <div className="case-block">
            <div className="case-block-label mono">02 · Engineering Architecture</div>
            <ul className="case-arch-list">
              {active.architecture.map((line) => (
                <li key={line.slice(0, 28)}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="case-outcome">
            <span className="case-outcome-label mono">Verified Outcome</span>
            <p>{active.outcome}</p>
          </div>

          <ul className="chip-row" aria-label="Technologies used">
            {active.stack.map((tech) => (
              <li key={tech} className="mono-chip mono">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}
