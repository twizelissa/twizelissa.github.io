import { SiteHeader } from "@/components/SiteHeader";
import { CaseStudiesShowcase } from "@/components/CaseStudiesShowcase";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import {
  CAPABILITIES,
  EDUCATION,
  EXPERIENCE,
  PERSON,
  PROOF_METRICS,
  RESUME,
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
                <h1 id="hero-heading">
                  Full-stack software{" "}
                  <span className="editorial-mark">built to hold up</span>{" "}
                  across borders.
                </h1>

                <p className="hero-lead">{PERSON.summary}</p>
                <p className="hero-note">{PERSON.availabilityNote}</p>

                <div className="hero-actions">
                  <a href={RESUME.href} download className="btn btn-primary">
                    {RESUME.label}
                  </a>
                  <a href="#work" className="btn btn-secondary">
                    Inspect case studies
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
                  Elissa Twizeyimana, Full-Stack Software Engineer based in
                  Kigali, Rwanda.
                </figcaption>
              </figure>
            </div>

            <dl className="metrics-ledger" aria-label="Verified engineering outcomes">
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
              <h2 id="work-heading">Systems shipped to production</h2>
              <p className="section-lead">
                Three recent production engagements spanning financial ledgers,
                municipal digital identity in Japan, and multi-hospital
                operations.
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
              <h2 id="projects-heading">Selected projects</h2>
              <p className="section-lead">
                Independent and client-backed products built from database
                schema to browser UI, starting with OpportunitiesPlate,
                FraudShield AI, and Ikirezi.
              </p>
            </div>

            <ProjectsShowcase />
          </div>
        </section>

        <section
          id="experience"
          className="section section-tinted"
          aria-labelledby="experience-heading"
        >
          <div className="container">
            <div className="section-intro">
              <h2 id="experience-heading">Work experience</h2>
              <p className="section-lead">
                More than three years delivering remote production software for
                startups, enterprise clients in Japan, and regional healthcare
                teams.
              </p>
            </div>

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
                    <p className="ledger-summary">{item.summary}</p>
                    <ul className="ledger-bullets">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="subsection" aria-labelledby="capabilities-heading">
              <h2 id="capabilities-heading" className="subsection-heading">
                Technical capabilities
              </h2>

              <div className="ledger-list">
                {CAPABILITIES.map((row) => (
                  <div key={row.domain} className="ledger-row">
                    <div className="ledger-aside">
                      <h3 className="capability-domain">{row.domain}</h3>
                    </div>
                    <div className="ledger-main">
                      <p className="capability-tech">{row.technologies}</p>
                      <p className="capability-focus">{row.focus}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="subsection" aria-labelledby="education-heading">
              <h2 id="education-heading" className="subsection-heading">
                Education and leadership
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
          className="section"
          aria-labelledby="contact-heading"
        >
          <div className="container">
            <div className="contact-grid">
              <div className="contact-main">
                <h2 id="contact-heading">
                  Ready to join your{" "}
                  <span className="editorial-mark">engineering team</span>.
                </h2>
                <p className="contact-lead">
                  I am open to full-time remote and long-term contract roles
                  across Full-Stack, Backend, and Frontend engineering. I can
                  start immediately and contract smoothly via Deel, Wise,
                  Payoneer, or direct bank transfer.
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
