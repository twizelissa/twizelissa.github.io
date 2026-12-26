"use client";

import { useState } from "react";
import { RESUME, ROLE_TRACKS, type RoleTrackId } from "@/data/portfolio";

export function RoleSkillsSwitcher() {
  const [trackId, setTrackId] = useState<RoleTrackId>("fullstack");
  const track = ROLE_TRACKS.find((t) => t.id === trackId) || ROLE_TRACKS[0];

  return (
    <div className="role-panel">
      <div className="role-panel-head">
        <div>
          <p className="role-kicker mono">Production Stack Breakdown</p>
          <p className="role-pitch">{track.pitch}</p>
        </div>

        <div className="role-switcher" role="tablist" aria-label="Select engineering track">
          {ROLE_TRACKS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === track.id}
              className={`role-tab ${t.id === track.id ? "is-active" : ""}`}
              onClick={() => setTrackId(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="role-skills-grid">
        <div className="skill-group">
          <div className="skill-group-label mono">Core Production Stack</div>
          <ul className="skills-list">
            {track.coreSkills.map((skill) => (
              <li key={skill} className="skill-chip is-core">
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="skill-group">
          <div className="skill-group-label mono">Supporting &amp; Tooling</div>
          <ul className="skills-list">
            {track.secondarySkills.map((skill) => (
              <li key={skill} className="skill-chip">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="role-panel-footer">
        <span className="role-footer-note">
          Want a quick offline copy of my full experience and stack?
        </span>
        <a href={RESUME.href} download className="btn btn-primary btn-sm">
          {RESUME.label} ↓
        </a>
      </div>
    </div>
  );
}
