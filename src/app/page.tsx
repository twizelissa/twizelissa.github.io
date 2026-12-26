import { SiteHeader } from "@/components/SiteHeader";
import { CaseStudiesShowcase } from "@/components/CaseStudiesShowcase";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import {
  ABOUT,
  EDUCATION,
  EXPERIENCE,
  HERO_STACK,
  PERSON,
  PROOF_METRICS,
  RESUME,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <SiteHeader isHome />

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="container">
            <div className="hero-grid">
              <div className="hero-copy">
                <h1 id="hero-heading">{PERSON.name}</h1>

                <p className="hero-role">
                  {PERSON.role} shipping products{" "}
                  <span className="editorial-mark">from idea to production</span>.
                </p>

                <p className="hero-lead">{PERSON.heroPitch}</p>

                <div className="hero-stack-block" aria-label="Core technologies">
                  <div className="hero-stack-label">Core technologies</div>
                  <ul className="tech-grid">
                    {HERO_STACK.map((tech) => (
                      <li key={tech} className="tech-item">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="hero-actions">
                  <a href="#work" className="btn btn-primary">
                    View Case Studies
                  </a>
                  <a href={RESUME.href} download className="btn btn-secondary">
                    {RESUME.label}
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
                    {PERSON.email}
                  </a>
                </div>
              </div>

              <figure className="portrait-figure">
                <div className="portrait-stage">
                  <img
                    src="/images/elissa-portrait.webp"
                    alt="Portrait of Elissa Twizeyimana, Full-Stack Software Engineer"
                    width={618}
                    height={991}
                    fetchPriority="high"
                    className="portrait-img"
                  />
                </div>
                <figcaption className="portrait-caption">
                  {PERSON.availabilityLine}
                </figcaption>
              </figure>
            </div>

            <dl className="metrics-ledger" aria-label="Production results">
              {PROOF_METRICS.map((metric) => (
                <div key={metric.label} className="metric-cell">
                  <dt className="metric-label">{metric.label}</dt>
                  <dd className="metric-value">{metric.value}</dd>
                  <dd className="metric-detail">{metric.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="work"
          className="section section-tinted"
          aria-labelledby="work-heading"
        >
          <div className="container">
            <div className="section-intro">
              <h2 id="work-heading">Case studies</h2>
              <p className="section-lead">
                Four real production builds showing the problem, my exact role,
                one hard engineering decision, and the outcome.
              </p>
            </div>

            <CaseStudiesShowcase />
          </div>
        </section>

        <section
          id="projects"
          className="section"
          aria-labelledby="projects-heading"
        >
          <div className="container">
            <div className="section-intro">
              <h2 id="projects-heading">Live products and projects</h2>
              <p className="section-lead">
                Shipped web, AI, and mobile applications you can open and test
                right now, starting with OpportunitiesPlate, FraudShield AI, and
                Ikirezi.
              </p>
            </div>

            <ProjectsShowcase />
          </div>
        </section>

        <section
          id="skills"
          className="section section-tinted"
          aria-labelledby="skills-heading"
        >
          <div className="container">
            <div className="section-intro">
              <h2 id="skills-heading">Technologies I work with</h2>
              <p className="section-lead">
                Production stack grouped by layer, from browser interfaces and
                multi-tenant APIs to ML pipelines and CI/CD.
              </p>
            </div>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.domain} className="skill-group">
                  <h3>{group.domain}</h3>
                  <p className="skill-note">{group.note}</p>
                  <ul className="tech-grid">
                    {group.items.map((tech) => (
                      <li key={tech} className="tech-item">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="section"
          aria-labelledby="experience-heading"
        >
          <div className="container">
            <div className="about-block">
              <h2 id="about-heading">{ABOUT.heading}</h2>
              <div className="about-copy">
                {ABOUT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="subsection">
              <h2 id="experience-heading" className="subsection-heading">
                Work experience
              </h2>

              <div className="ledger-list">
                {EXPERIENCE.map((item) => (
                  <article
                    key={`${item.company}-${item.period}`}
                    className="ledger-row"
                  >
                    <div className="ledger-aside">
                      <div className="ledger-period tabular">{item.period}</div>
                      <div className="ledger-location">{item.location}</div>
                    </div>

                    <div className="ledger-main">
                      <h3>{item.role}</h3>
                      <div className="ledger-org">{item.company}</div>
                      <ul className="ledger-bullets">
                        {item.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="subsection" aria-labelledby="education-heading">
              <h2 id="education-heading" className="subsection-heading">
                Education
              </h2>

              <div className="ledger-list">
                {EDUCATION.map((edu) => (
                  <article key={edu.degree} className="ledger-row">
                    <div className="ledger-aside">
                      <div className="ledger-period tabular">{edu.period}</div>
                    </div>
                    <div className="ledger-main">
                      <h3>{edu.degree}</h3>
                      <div className="ledger-org">{edu.school}</div>
                      <p className="ledger-summary">{edu.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="section section-tinted"
          aria-labelledby="contact-heading"
        >
          <div className="container">
            <div className="contact-grid">
              <div className="contact-main">
                <h2 id="contact-heading">
                  Need an engineer{" "}
                  <span className="editorial-mark">who ships</span>?
                </h2>
                <p className="contact-lead">
                  Open to full-time remote and long-term contract roles across
                  Full-Stack, Backend, and Frontend engineering. I can start
                  immediately and work smoothly via Deel, Wise, Payoneer, or
                  direct bank transfer.
                </p>

                <div className="hero-actions">
                  <a href={RESUME.href} download className="btn btn-primary">
                    {RESUME.label}
                  </a>
                  <CopyEmailButton email={PERSON.email} />
                </div>
              </div>

              <dl className="contact-ledger" aria-label="Direct contact links">
                <div className="contact-row">
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${PERSON.email}`} className="text-link">
                      {PERSON.email}
                    </a>
                  </dd>
                </div>
                <div className="contact-row">
                  <dt>GitHub</dt>
                  <dd>
                    <a
                      href={PERSON.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      {PERSON.githubLabel} ↗
                    </a>
                  </dd>
                </div>
                <div className="contact-row">
                  <dt>LinkedIn</dt>
                  <dd>
                    <a
                      href={PERSON.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      {PERSON.linkedinLabel} ↗
                    </a>
                  </dd>
                </div>
                <div className="contact-row">
                  <dt>Domari</dt>
                  <dd>
                    <a
                      href={PERSON.domariUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      {PERSON.domariLabel} ↗
                    </a>
                  </dd>
                </div>
                <div className="contact-row">
                  <dt>Phone</dt>
                  <dd>
                    <a href="tel:+250789201073" className="text-link tabular">
                      {PERSON.phone}
                    </a>
                  </dd>
                </div>
                <div className="contact-row">
                  <dt>Location</dt>
                  <dd>{PERSON.location}</dd>
                </div>
              </dl>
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
