import { SiteHeader } from "@/components/SiteHeader";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import {
  EDUCATION,
  EXPERIENCE,
  PERSON,
  PORTRAIT_TAGS,
  RESUME,
  SERVICES,
  TECHNOLOGY_GROUPS,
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
                <h1 id="hero-heading" className="hero-title">
                  <span className="hero-title-lead">Need an engineer who</span>{" "}
                  <span className="editorial-mark hero-title-ships">ships?</span>
                  <span className="hero-title-name">Meet Full-Stack Software Engineer {PERSON.name}.</span>
                </h1>

                <p className="hero-subtitle">{PERSON.subtitle}</p>

                <div className="hero-actions">
                  <a href="#contact" className="btn btn-primary">
                    Contact Me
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

              <div
                className="portrait-orbit"
                aria-label="Availability and role overview"
              >
                <div className="portrait-circle-frame">
                  <img
                    src="/images/elissa-portrait.webp"
                    alt="Portrait of Elissa Twizeyimana"
                    width={618}
                    height={991}
                    fetchPriority="high"
                    className="portrait-circle-img"
                  />
                </div>

                <ul className="orbit-tags">
                  {PORTRAIT_TAGS.map((tag) => (
                    <li
                      key={tag.position}
                      className={`orbit-tag orbit-tag-${tag.position}`}
                    >
                      {tag.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className="capabilities-band"
              aria-label="Services and technologies"
            >
              <div className="capability-panel">
                <h2 className="capability-heading">Services</h2>
                <ul className="services-grid">
                  {SERVICES.map((service) => (
                    <li key={service} className="service-item">
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="capability-panel">
                <h2 className="capability-heading">Technologies</h2>
                <dl className="tech-ledger">
                  {TECHNOLOGY_GROUPS.map((row) => (
                    <div key={row.group} className="tech-ledger-row">
                      <dt>{row.group}</dt>
                      <dd>{row.items}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="section section-tinted"
          aria-labelledby="projects-heading"
        >
          <div className="container">
            <h2 id="projects-heading" className="section-heading">
              Projects
            </h2>
            <ProjectsShowcase />
          </div>
        </section>

        <section
          id="experience"
          className="section"
          aria-labelledby="experience-heading"
        >
          <div className="container">
            <h2 id="experience-heading" className="section-heading">
              Experience
            </h2>

            <div className="ledger-list">
              {EXPERIENCE.map((item) => (
                <article
                  key={`${item.company}-${item.period}`}
                  className="ledger-row"
                >
                  <div className="ledger-period tabular">{item.period}</div>
                  <div className="ledger-main">
                    <h3>{item.role}</h3>
                    <div className="ledger-org">{item.company}</div>
                    <ul className="ledger-bullets">
                      {item.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="subsection" aria-labelledby="education-heading">
              <h2 id="education-heading" className="subsection-heading">
                Education
              </h2>

              <div className="ledger-list">
                {EDUCATION.map((edu) => (
                  <article key={edu.degree} className="ledger-row">
                    <div className="ledger-period tabular">{edu.period}</div>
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
          <div className="container contact-grid">
            <div className="contact-main">
              <h2 id="contact-heading">Let’s work together.</h2>
              <p className="contact-lead">
                Open to full-time remote and long-term contract roles via Deel,
                Wise, Payoneer, or bank transfer. Reach out directly and I will
                reply the same day.
              </p>

              <div className="hero-actions">
                <a href={`mailto:${PERSON.email}`} className="btn btn-primary">
                  Send an Email
                </a>
                <CopyEmailButton email={PERSON.email} />
                <a href={RESUME.href} download className="btn btn-secondary">
                  {RESUME.label}
                </a>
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
            </dl>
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
