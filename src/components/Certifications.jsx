import architectCertificate from "../assets/certificates/claude-certified-architect-foundations.png";
import associateCertificate from "../assets/certificates/claude-certified-associate-foundations.png";
import developerFoundationCertificate from "../assets/certificates/claude-certified-developer-foundations.png";
import developerProfessionalCertificate from "../assets/certificates/claude-certified-developer-professional.png";
import { certifications } from "../data/portfolio";

const certificateImages = {
  "claude-certified-associate": associateCertificate,
  "claude-certified-developer-foundation": developerFoundationCertificate,
  "claude-certified-developer-professional": developerProfessionalCertificate,
  "claude-certified-architect-foundation": architectCertificate,
};

const Certifications = () => (
  <section className="content-section section-wrap certifications-section" id="certifications" aria-labelledby="certifications-title">
    <div className="section-heading section-heading-solo">
      <div>
        <p className="eyebrow">Learning & credentials <span className="section-index">/ 06</span></p>
        <h2 id="certifications-title">Certifications.</h2>
      </div>
    </div>
    <div className="certification-grid">
      {certifications.map(({ id, title, issuer, verificationUrl }) => (
        <article className="certification-card" key={id}>
          <div className="certification-image">
            <img src={certificateImages[id]} alt={`${title} certificate badge`} loading="lazy" decoding="async" />
          </div>
          <div className="certification-details">
            <h3>{title}</h3>
            <p>Issued by {issuer}</p>
            <a
              className="certification-verify"
              href={verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${title} certificate on Credly (opens in a new tab)`}
            >
              Verify Certificate <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Certifications;
