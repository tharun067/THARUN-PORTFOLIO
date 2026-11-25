import { projects } from "../data/portfolio";

const ProjectDiagram = ({ project }) => (
  <div className={`project-visual project-visual-${project.id}`}>
    <div className="visual-topline">
      <span className="eyebrow">System map</span>
      <span className="visual-code">{project.number} / {project.year}</span>
    </div>
    <div className="diagram-flow" role="group" aria-label={`${project.title} system flow`}>
      {project.flow.map((step, index) => (
        <div className="diagram-step" key={step}>
          <span className="diagram-step-number">0{index + 1}</span>
          <span>{step}</span>
        </div>
      ))}
    </div>
    <div className="visual-bottomline">
      <span>INPUT → PROCESS → OUTPUT</span>
      <span className="visual-signal" aria-hidden="true" />
    </div>
  </div>
);

const ProjectCard = ({ project }) => (
  <article className={`project-card project-card-${project.id}`} id={project.id}>
    <ProjectDiagram project={project} />
    <div className="project-copy">
      <div className="project-heading">
        <div>
          <p className="eyebrow">{project.subtitle}</p>
          <h3>{project.title}</h3>
          {project.alternateName && <p className="project-alias">{project.alternateName}</p>}
        </div>
        <span className="project-arrow" aria-hidden="true">↘</span>
      </div>
      <p className="project-summary">{project.summary}</p>
      <ul className="tag-list" aria-label={`${project.title} technologies`}>
        {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
      </ul>
      <details className="case-study">
        <summary>
          <span>Explore the case study</span>
          <span className="details-icon" aria-hidden="true">＋</span>
        </summary>
        <div className="case-study-content">
          <div>
            <p className="eyebrow">The problem</p>
            <p>{project.problem}</p>
          </div>
          <div>
            <p className="eyebrow">My contribution</p>
            <ul className="contribution-list">
              {project.contribution.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          {project.note && <p className="project-note">{project.note}</p>}
        </div>
      </details>
    </div>
  </article>
);

const ProjectShowcase = () => (
  <section className="content-section section-wrap" id="projects" aria-labelledby="projects-title">
    <div className="section-heading">
      <div>
        <p className="eyebrow">Selected work <span className="section-index">/ 01</span></p>
        <h2 id="projects-title">Systems, not just demos.</h2>
      </div>
      <p className="section-intro">
        A few projects where models, data, APIs, and interfaces come together to solve a defined problem.
      </p>
    </div>
    <div className="project-list">
      {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
    </div>
  </section>
);

export default ProjectShowcase;
