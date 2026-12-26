import { PROJECTS } from "@/data/portfolio";

export function ProjectsShowcase() {
  const [featured, ...rest] = PROJECTS;

  return (
    <div className="projects-wrap">
      <article className="project-featured">
        <div>
          <div className="project-cat">{featured.category}</div>
          <h3>{featured.title}</h3>
          <p className="project-desc">{featured.description}</p>
        </div>

        <div className="project-featured-side">
          <div className="project-stack">{featured.stack}</div>
          {featured.url && (
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              {featured.urlLabel} ↗
            </a>
          )}
        </div>
      </article>

      <div className="project-list">
        {rest.map((project) => (
          <article key={project.title} className="project-row">
            <div className="project-row-head">
              <div>
                <div className="project-cat">{project.category}</div>
                <h3>{project.title}</h3>
              </div>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Visit ↗
                </a>
              )}
            </div>

            <p className="project-desc">{project.description}</p>
            <div className="project-stack">{project.stack}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
