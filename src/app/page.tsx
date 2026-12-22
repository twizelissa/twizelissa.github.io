import { SiteHeader } from "@/components/SiteHeader";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import {
  ABOUT,
  CVS,
  EDUCATION,
  EXPERIENCE,
  PERSON,
  PROJECTS,
  SKILLS,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <SiteHeader isHome />

      <main id="main-content">
        {/* Hero */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="section-tag" style={{ marginBottom: 0 }}>
                {PERSON.roleLine}
              </div>

              <h1 id="hero-heading">{PERSON.headline}</h1>

              <p className="hero-subtitle">{PERSON.subtitle}</p>
              <p className="hero-summary">{PERSON.summary}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  View Projects
                </a>
                <a href="#contact" className="btn btn-outline">
                  Contact Me
                </a>
              </div>

              <div className="hero-links">
                <a
                  href={PERSON.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  GitHub ↗
                </a>
                <a
                  href={PERSON.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  LinkedIn ↗
                </a>
                <a href={`mailto:${PERSON.email}`} className="text-link">
                  Email ↗
                </a>
                <a
                  href="/cv/Elissa_Twizeyimana_CV_Full_Stack_Engineer.pdf"
                  download
                  className="text-link"
                >
                  Resume (PDF) ↗
                </a>
              </div>
            </div>

            <div className="orbit-stage" aria-label="Elissa Twizeyimana profile">
              <div className="orbit-ring orbit-ring-inner" aria-hidden="true" />
              <div className="orbit-ring orbit-ring-outer" aria-hidden="true" />

              <div className="portrait-frame">
                <img
                  src="/images/elissa-portrait.webp"
                  alt="Portrait of Elissa Twizeyimana"
                  width={618}
                  height={991}
                  fetchPriority="high"
                />
              </div>

              <div className="orbit-badges">
                <span className="orbit-pill orbit-pill-1">
                  <svg
                    className="pill-icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Kigali, Rwanda
                </span>

                <span className="orbit-pill orbit-pill-2">
                  <span className="status-dot" aria-hidden="true" />
                  Open to Work
                </span>

                <span className="orbit-pill orbit-pill-3">
                  <svg
                    className="pill-icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  Remote
                </span>

                <span className="orbit-pill orbit-pill-4">
                  <svg
                    className="pill-icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  Security &amp; APIs
                </span>

                <span className="orbit-pill orbit-pill-5">
                  <svg
                    className="pill-icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                  Web &amp; Mobile Apps
                </span>

                <span className="orbit-pill orbit-pill-6">
                  <svg
                    className="pill-icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <rect x="9" y="9" width="6" height="6" />
                    <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                  </svg>
                  AI &amp; Data Systems
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section" aria-labelledby="about-heading">
          <div className="container">
            <div className="section-tag">About</div>
            <h2 id="about-heading" className="section-heading">
              {ABOUT.heading}
            </h2>

            <div className="about-grid">
              <div className="about-text">
                {ABOUT.paragraphs.map((text) => (
                  <p key={text.slice(0, 24)}>{text}</p>
                ))}
              </div>

              <div className="info-stack">
                {ABOUT.highlights.map((item) => (
                  <div key={item.label} className="info-card">
                    <div className="info-label">{item.label}</div>
                    <div className="info-value">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section" aria-labelledby="skills-heading">
          <div className="container">
            <div className="section-tag">Skills</div>
            <h2 id="skills-heading" className="section-heading">
              Technologies I work with.
            </h2>

            <ul className="skills-list">
              {SKILLS.map((skill) => (
                <li key={skill} className="skill-chip">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="section"
          aria-labelledby="experience-heading"
        >
          <div className="container">
            <div className="section-tag">Experience</div>
            <h2 id="experience-heading" className="section-heading">
              Professional experience.
            </h2>

            <div className="exp-stack">
              {EXPERIENCE.map((item) => (
                <article
                  key={`${item.company}-${item.period}`}
                  className="exp-card"
                >
                  <div className="exp-head">
                    <div>
                      <h3>{item.role}</h3>
                      <div className="exp-company">{item.company}</div>
                    </div>
                    <div className="exp-period tabular">{item.period}</div>
                  </div>

                  <ul className="exp-bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet.slice(0, 24)}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="section"
          aria-labelledby="projects-heading"
        >
          <div className="container">
            <div className="section-tag">Projects</div>
            <h2 id="projects-heading" className="section-heading">
              Selected work.
            </h2>

            <div className="projects-grid">
              {PROJECTS.map((project) => (
                <article
                  key={project.title}
                  className={`project-card ${
                    project.featured ? "project-featured" : ""
                  }`}
                >
                  <div className="project-top">
                    <span className="project-cat">{project.category}</span>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-ext"
                      >
                        {project.urlLabel} ↗
                      </a>
                    )}
                  </div>

                  <h3>{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-stack">{project.stack}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section
          id="education"
          className="section"
          aria-labelledby="education-heading"
        >
          <div className="container">
            <div className="section-tag">Education</div>
            <h2 id="education-heading" className="section-heading">
              Academic background.
            </h2>

            <div className="edu-stack">
              {EDUCATION.map((edu) => (
                <article key={edu.degree} className="exp-card">
                  <div className="exp-head">
                    <div>
                      <h3>{edu.degree}</h3>
                      <div className="exp-company">{edu.school}</div>
                    </div>
                    <div className="exp-period tabular">{edu.period}</div>
                  </div>
                  <p
                    style={{
                      marginTop: "var(--s3)",
                      color: "var(--text-muted)",
                      fontSize: "0.9375rem",
                    }}
                  >
                    {edu.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="section"
          aria-labelledby="contact-heading"
        >
          <div className="container">
            <div className="section-tag">Contact</div>
            <h2 id="contact-heading" className="section-heading">
              Get in touch.
            </h2>

            <div className="contact-grid">
              <div className="contact-copy">
                <p>
                  Open to full-time remote and long-term contract software
                  engineering roles (Full-Stack, Frontend, or Backend) where I
                  can ship reliable software and contribute right away.
                </p>
                <p>
                  Available to start immediately and work remotely across
                  timezones (B2B contracting via Deel, Wise, Payoneer, or bank
                  transfer). Feel free to reach out for roles, interviews, or
                  collaborations.
                </p>

                <div className="cv-row">
                  {CVS.map((cv) => (
                    <a
                      key={cv.label}
                      href={cv.href}
                      download
                      className="btn btn-outline btn-sm"
                    >
                      {cv.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="contact-card">
                <h3>Contact details</h3>
                <div className="contact-links">
                  <a href={`mailto:${PERSON.email}`} className="contact-link">
                    {PERSON.email}
                  </a>
                  <a
                    href={PERSON.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    {PERSON.githubLabel} ↗
                  </a>
                  <a
                    href={PERSON.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    {PERSON.linkedinLabel} ↗
                  </a>
                  <a href="tel:+250789201073" className="contact-link tabular">
                    {PERSON.phone}
                  </a>
                </div>
                <CopyEmailButton email={PERSON.email} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>&copy; 2026 {PERSON.name}</span>
          <span>{PERSON.location}</span>
        </div>
      </footer>
    </>
  );
}
