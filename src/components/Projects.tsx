import { projects } from '../data'

export default function Projects() {
  return (
    <section className="section" id="projects">
      <h2 className="section__title">
        <span className="section__num">03.</span> Projects
      </h2>
      <div className="projects">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-card__top">
              <span className="project-card__folder" aria-hidden="true">
                &#128193;
              </span>
              <a
                className="project-card__link"
                href={project.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title}`}
              >
                &#8599;
              </a>
            </div>
            <h3 className="project-card__title">{project.title}</h3>
            <p className="project-card__desc">{project.description}</p>
            <ul className="project-card__tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
