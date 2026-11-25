import {
  capabilityGroups,
  education,
  engineeringApproach,
  experience,
} from "../data/portfolio";

const projectNames = {
  clinsight: "ClinSight",
  "deep-research": "Deep Research",
  "repository-agent": "Repository Agent",
  journey: "Baseel Partners",
};

const AboutSection = () => (
  <section className="content-section section-wrap about-section" id="about" aria-labelledby="about-title">
    <div className="section-heading">
      <div>
        <p className="eyebrow">A builder’s perspective <span className="section-index">/ 00</span></p>
        <h2 id="about-title">Curiosity is the start.<br /><em>Integration is the work.</em></h2>
      </div>
      <div className="section-intro about-intro">
        <div className="about-profile">
          <img
            src="/IMG-20250802-WA0064.jpg"
            alt="Tharun Chava"
            width="76"
            height="76"
            loading="lazy"
            decoding="async"
          />
          <span className="eyebrow">Software · AI · systems</span>
        </div>
        <p>
          I’m interested in what happens when AI becomes part of a complete product:
          how information is gathered, how services work together, and how the
          result becomes useful to a person.
        </p>
        <p>
          My projects move across APIs, databases, model workflows, and interfaces.
          I enjoy understanding a problem, mapping the pieces, and building the
          connections that make a system work end to end.
        </p>
      </div>
    </div>
    <div className="principle-row" aria-label="Engineering values">
      <div><span>01</span><strong>Stay curious</strong><small>Research before reaching for a tool.</small></div>
      <div><span>02</span><strong>Think in systems</strong><small>Understand how each component affects the whole.</small></div>
      <div><span>03</span><strong>Build for use</strong><small>Bring the workflow all the way to an interface.</small></div>
    </div>
  </section>
);

const ApproachSection = () => (
  <section className="content-section section-wrap approach-section" id="approach" aria-labelledby="approach-title">
    <div className="section-heading section-heading-solo">
      <div>
        <p className="eyebrow">How I build <span className="section-index">/ 02</span></p>
        <h2 id="approach-title">Make the parts<br /><em>work together.</em></h2>
      </div>
    </div>
    <ol className="approach-list">
      {engineeringApproach.map((step) => (
        <li key={step.number}>
          <span className="approach-number">{step.number}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
          <span className="approach-mark" aria-hidden="true">↗</span>
        </li>
      ))}
    </ol>
  </section>
);

const CapabilitiesSection = () => (
  <section className="content-section section-wrap capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
    <div className="section-heading section-heading-solo">
      <div>
        <p className="eyebrow">Technical capabilities <span className="section-index">/ 03</span></p>
        <h2 id="capabilities-title">A toolkit with a purpose.</h2>
      </div>
    </div>
    <div className="capability-grid">
      {capabilityGroups.map((group, index) => (
        <article className="capability-card" key={group.title}>
          <p className="eyebrow">CAP / 0{index + 1}</p>
          <h3>{group.title}</h3>
          <p className="capability-description">{group.description}</p>
          <ul className="capability-tags">
            {group.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="capability-projects">
            <span>Applied in</span>
            {group.projects.map((projectId) => {
              return (
                <a key={projectId} href={`#${projectId}`}>
                  {projectNames[projectId]}
                </a>
              );
            })}
          </div>
        </article>
      ))}
    </div>
  </section>
);

const JourneySection = () => (
  <section className="content-section section-wrap journey-section" id="journey" aria-labelledby="journey-title">
    <div className="section-heading section-heading-solo">
      <div>
        <p className="eyebrow">Professional journey <span className="section-index">/ 04</span></p>
        <h2 id="journey-title">A path through<br /><em>software and AI.</em></h2>
      </div>
    </div>
    <ol className="journey-list">
      {experience.map((item) => (
        <li className={item.current ? "journey-entry is-current" : "journey-entry"} key={item.company}>
          <div className="journey-date">
            <span className="eyebrow">{item.type}</span>
            <span>{item.period}</span>
          </div>
          <div className="journey-content">
            <div className="journey-title-row">
              <div>
                <h3>{item.role}</h3>
                <p className="journey-company">{item.company}</p>
              </div>
              {item.current && <span className="current-label"><span className="status-dot" /> Current</span>}
            </div>
            {item.details.length > 0 && (
              <ul className="contribution-list journey-details">
                {item.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  </section>
);

const EducationSection = () => (
  <section className="content-section section-wrap education-section" id="education" aria-labelledby="education-title">
    <div className="section-heading section-heading-solo">
      <div>
        <p className="eyebrow">Education <span className="section-index">/ 05</span></p>
        <h2 id="education-title">The foundations.</h2>
      </div>
    </div>
    <div className="education-list">
      {education.map((item, index) => (
        <article className="education-entry" key={item.institution}>
          <span className="education-index">0{index + 1}</span>
          <div>
            <h3>{item.institution}</h3>
            <p>{item.qualification}</p>
          </div>
          <span className="education-period">{item.period}</span>
          <span className="education-result">{item.result}</span>
        </article>
      ))}
    </div>
  </section>
);

export {
  AboutSection,
  ApproachSection,
  CapabilitiesSection,
  EducationSection,
  JourneySection,
};
