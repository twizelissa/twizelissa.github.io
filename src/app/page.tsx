import { SiteHeader } from "@/components/SiteHeader";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { LiveClockBadge } from "@/components/LiveClockBadge";
import { CaseStudiesShowcase } from "@/components/CaseStudiesShowcase";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { RoleSkillsSwitcher } from "@/components/RoleSkillsSwitcher";
import {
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
        {/* Hero */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-bg-grid" aria-hidden="true" />
          <div className="hero-bg-glow" aria-hidden="true" />

          <div className="container">
            <div className="hero-grid">
              <div className="hero-copy">
                <LiveClockBadge />

                <h1 id="hero-heading" className="hero-headline">
                  Full-stack systems{" "}
                  <em className="serif-accent">built to ship</em> across
                  borders.
                </h1>

                <p className="hero-subtitle">
                  <strong>{PERSON.name}</strong> · {PERSON.roleLine}
                </p>

                <p className="hero-summary">{PERSON.summary}</p>

                <div className="hero-actions">
                  <a href="#work" className="btn btn-primary">
                    Explore Case Studies →
                  </a>
                  <a href="#contact" className="btn btn-outline">
                    Hire / Contact Me
                  </a>
                </div>

                <div className="hero-links">
                  <a
                    href={PERSON.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link mono"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={PERSON.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link mono"
                  >
                    LinkedIn ↗
                  </a>
                  <a href={`mailto:${PERSON.email}`} className="text-link mono">
                    Email ↗
                  </a>
                  <a href={RESUME.href} download className="text-link mono">
                    Resume PDF ↓
                  </a>
                </div>
              </div>

              <div
                className="orbit-stage"
                aria-label="Elissa Twizeyimana engineering profile"
              >
                <div className="portrait-aura" aria-hidden="true" />
                <div
                  className="orbit-ring orbit-ring-inner"
                  aria-hidden="true"
                />
                <div
                  className="orbit-ring orbit-ring-outer"
                  aria-hidden="true"
                />

                <div className="portrait-frame">
                  <img
                    src="/images/elissa-portrait.webp"
                    alt="Portrait of Elissa Twizeyimana"
                    width={618}
                    height={991}
                    fetchPriority="high"
                  />
                  <div className="portrait-fade" aria-hidden="true" />
                </div>

                <div className="orbit-badges">
                  <span className="orbit-pill orbit-pill-1">
                    <span className="status-dot" aria-hidden="true" />
                    SHA-256 Financial Ledgers
                  </span>
                  <span className="orbit-pill orbit-pill-2">
                    <span className="pill-accent mono">JP</span>
                    Kyoto City Portal
                  </span>
                  <span className="orbit-pill orbit-pill-3">
                    <span className="pill-accent mono">~50</span>
                    Hospitals Scaled
                  </span>
                  <span className="orbit-pill orbit-pill-4">
                    <span className="pill-accent mono">RTL</span>
                    Next.js &amp; Node.js
                  </span>
                </div>
              </div>
            </div>

            {/* Above-the-fold Proof Metrics Strip */}
            <div className="proof-strip" aria-label="Verified engineering impact">
              {PROOF_METRICS.map((m) => (
                <div key={m.label} className="proof-cell">
                  <div className="proof-value mono tabular">{m.value}</div>
                  <div className="proof-label">{m.label}</div>
                  <div className="proof-context">{m.context}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Flagship Case Studies */}
        <section id="work" className="section" aria-labelledby="work-heading">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-tag mono">01 · Flagship Case Studies</div>
                <h2 id="work-heading" className="section-heading">
                  Architecture built for{" "}
                  <em className="serif-accent">real scale</em>.
                </h2>
              </div>
              <p className="section-lead">
                Deep dives into three production systems spanning cryptographic
                fintech ledgers, Japanese civic software, and national healthcare
                infrastructure.
              </p>
            </div>

            <CaseStudiesShowcase />
          </div>
        </section>

        {/* Shipped Products & Projects */}
        <section
          id="projects"
          className="section"
          aria-labelledby="projects-heading"
        >
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-tag mono">02 · Live Products</div>
                <h2 id="projects-heading" className="section-heading">
                  Shipped work you can{" "}
                  <em className="serif-accent">open right now</em>.
                </h2>
              </div>
              <p className="section-lead">
                Live web platforms, AI detectors, mobile payments, and ML tools
                built for users across East Africa and global teams.
              </p>
            </div>

            <ProjectsShowcase />
          </div>
        </section>

        {/* Technical Capabilities */}
        <section id="skills" className="section" aria-labelledby="skills-heading">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-tag mono">03 · Technical Capabilities</div>
                <h2 id="skills-heading" className="section-heading">
                  Depth across the{" "}
                  <em className="serif-accent">entire stack</em>.
                </h2>
              </div>
              <p className="section-lead">
                Explore my production tools across Full-Stack, Frontend, and
                Backend engineering.
              </p>
            </div>

            <RoleSkillsSwitcher />
          </div>
        </section>

        {/* Professional Experience Timeline */}
        <section
          id="experience"
          className="section"
          aria-labelledby="experience-heading"
        >
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-tag mono">04 · Career Track</div>
                <h2 id="experience-heading" className="section-heading">
                  Production <em className="serif-accent">experience</em>.
                </h2>
              </div>
              <p className="section-lead">
                Consistent delivery across remote Japanese teams, fintech
                contracts, national health systems, and founding engineering.
              </p>
            </div>

            <div className="timeline">
              {EXPERIENCE.map((item) => (
                <article
                  key={`${item.company}-${item.period}`}
                  className="timeline-item"
                >
                  <div className="timeline-rail" aria-hidden="true">
                    <span className="timeline-node" />
                  </div>
                  <div className="exp-card">
                    <div className="exp-head">
                      <div>
                        <h3>{item.role}</h3>
                        <div className="exp-meta">
                          <span className="exp-company">{item.company}</span>
                          <span className="exp-loc">· {item.location}</span>
                        </div>
                      </div>
                      <div className="exp-right">
                        <span className="exp-period mono tabular">
                          {item.period}
                        </span>
                        <span className="exp-badge mono">
                          {item.impactBadge}
                        </span>
                      </div>
                    </div>

                    <ul className="exp-bullets">
                      {item.bullets.map((bullet) => (
                        <li key={bullet.slice(0, 28)}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Recognition */}
        <section
          id="education"
          className="section"
          aria-labelledby="education-heading"
        >
          <div className="container">
            <div className="section-tag mono">05 · Foundations</div>
            <h2 id="education-heading" className="section-heading">
              Education &amp; <em className="serif-accent">leadership</em>.
            </h2>

            <div className="edu-grid">
              {EDUCATION.map((edu) => (
                <article key={edu.degree} className="edu-card">
                  <div className="edu-period mono tabular">{edu.period}</div>
                  <h3>{edu.degree}</h3>
                  <div className="edu-school">{edu.school}</div>
                  <p className="edu-detail">{edu.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section
          id="contact"
          className="section"
          aria-labelledby="contact-heading"
        >
          <div className="container">
            <div className="contact-banner">
              <div className="contact-copy">
                <div className="section-tag mono">06 · Start a Conversation</div>
                <h2 id="contact-heading" className="section-heading">
                  Ready to ship from <em className="serif-accent">day one</em>.
                </h2>
                <p>
                  Available immediately for full-time remote or long-term
                  contract software engineering roles (Full-Stack, Frontend, or
                  Backend). Seamless international onboarding via Deel, Wise,
                  Payoneer, or direct B2B invoice with full EU and US East Coast
                  morning overlap.
                </p>

                <div className="cv-row">
                  <a href={RESUME.href} download className="btn btn-primary">
                    {RESUME.label} ↓
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-head">
                  <span className="mono contact-card-tag">Direct Channels</span>
                  <span className="status-inline">
                    <span className="status-dot" aria-hidden="true" />
                    Replies &lt; 12h
                  </span>
                </div>
                <div className="contact-links">
                  <a
                    href={`mailto:${PERSON.email}`}
                    className="contact-link mono"
                  >
                    {PERSON.email}
                  </a>
                  <a
                    href={PERSON.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link mono"
                  >
                    {PERSON.githubLabel} ↗
                  </a>
                  <a
                    href={PERSON.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link mono"
                  >
                    {PERSON.linkedinLabel} ↗
                  </a>
                  <a
                    href="tel:+250789201073"
                    className="contact-link mono tabular"
                  >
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
          <span>
            &copy; 2026 {PERSON.name} · Built with Next.js &amp; TypeScript
          </span>
          <span className="mono">{PERSON.location}</span>
        </div>
      </footer>
    </>
  );
}
