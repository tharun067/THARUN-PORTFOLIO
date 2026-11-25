import { contact } from "../data/portfolio";

const SystemSketch = () => (
  <figure className="system-sketch">
    <div className="sketch-heading">
      <span className="eyebrow">A connected way of thinking</span>
      <span className="sketch-index">SYS / 01</span>
    </div>
    <div className="system-flow" aria-label="Inputs connect through intelligence and services to useful products">
      <div className="system-node">
        <span className="node-index">01</span>
        <strong>Data</strong>
        <small>Documents · signals</small>
      </div>
      <span className="flow-line" aria-hidden="true" />
      <div className="system-node node-emphasis">
        <span className="node-index">02</span>
        <strong>Intelligence</strong>
        <small>Retrieval · agents</small>
      </div>
      <span className="flow-line" aria-hidden="true" />
      <div className="system-node">
        <span className="node-index">03</span>
        <strong>Software</strong>
        <small>APIs · interfaces</small>
      </div>
    </div>
    <figcaption className="sketch-caption">
      The interesting work happens where the pieces connect.
    </figcaption>
  </figure>
);

const Hero = () => (
  <section className="hero-section section-wrap" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow hero-kicker">
        <span className="status-dot" aria-hidden="true" />
        Software engineering · AI systems
      </p>
      <h1 id="hero-title">
        I connect AI, data, and software into <em>systems people can use.</em>
      </h1>
      <p className="hero-description">
        I’m Tharun Chava. I build applications and workflows that bring models,
        APIs, data, and interfaces together.
      </p>
      <p className="role-line">
        <span className="role-mark" aria-hidden="true">↳</span>
        System Engineer at TCS <span className="role-divider">/</span> Joined November 2026
      </p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">
          Explore selected work <span aria-hidden="true">↓</span>
        </a>
        <a className="button button-quiet" href={contact.resume} download>
          View resume <span aria-hidden="true">↗</span>
        </a>
        <a className="text-link hero-contact-link" href="#contact">Discuss a project</a>
      </div>
    </div>
    <SystemSketch />
    <a className="hero-scroll" href="#projects" aria-label="Scroll to selected projects">
      <span className="scroll-rule" aria-hidden="true" />
      Scroll to explore
    </a>
  </section>
);

export default Hero;
