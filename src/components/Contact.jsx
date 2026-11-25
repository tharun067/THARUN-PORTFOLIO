import { collaborationTopics, contact } from "../data/portfolio";

const CollaborationSection = () => (
  <section className="collaboration-section section-wrap" id="collaborate" aria-labelledby="collaborate-title">
    <div className="collaboration-mark" aria-hidden="true">↗</div>
    <p className="eyebrow">Good work is better together <span className="section-index">/ 06</span></p>
    <h2 id="collaborate-title">
      Have a problem worth<br /><em>building around?</em>
    </h2>
    <p className="collaboration-copy">
      I enjoy working with curious people on meaningful technical problems—from
      AI workflows and backend systems to products built from scratch.
    </p>
    <ul className="collaboration-topics">
      {collaborationTopics.map((topic) => <li key={topic}>{topic}</li>)}
    </ul>
    <a className="button button-primary collaboration-button" href={`mailto:${contact.email}?subject=Let%E2%80%99s%20build%20something`}>
      Discuss a project <span aria-hidden="true">↗</span>
    </a>
  </section>
);

const Contact = () => (
  <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
    <div>
      <p className="eyebrow">Start a conversation <span className="section-index">/ 07</span></p>
      <h2 id="contact-title">Let’s make a connection.</h2>
      <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email}</a>
      <a className="contact-phone" href={`tel:${contact.phone.replace(/\s+/g, "")}`}>
        {contact.phone}
      </a>
    </div>
    <div className="contact-links" aria-label="Professional links">
      <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn <span aria-hidden="true">↗</span>
      </a>
      <a href={contact.github} target="_blank" rel="noopener noreferrer">
        GitHub <span aria-hidden="true">↗</span>
      </a>
      <a href={contact.resume} download>
        Resume <span aria-hidden="true">↓</span>
      </a>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="site-footer section-wrap">
    <a href="#top" className="footer-brand">Tharun Chava <span aria-hidden="true">↑</span></a>
    <span>AI systems · software engineering</span>
    <a href="#top">Back to top ↑</a>
  </footer>
);

export { CollaborationSection };
export default Contact;
