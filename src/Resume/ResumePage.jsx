import { usePortfolio } from "../data/PortfolioContext";
import PortfolioQrCode from "../components/PortfolioQrCode";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getPortfolioUrl } from "../utils/pageUrls";
import { getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";
import "./resume.css";

export default function ResumePage({ onReturn }) {
  const portfolio = usePortfolio();
  const { about, skills, projects, certificates, personal, resume, site } = portfolio;
  const portfolioUrl = portfolio.qrCodes?.portfolioUrl || getPortfolioUrl();
  const resumeSkills = skills.filter((skill) => skill.includeInResume !== false && skill.name?.trim());
  const resumeProjects = projects.filter((project) => project.includeInResume !== false && project.name?.trim());
  const resumeCertificates = certificates.filter((certificate) => certificate.includeInResume !== false && certificate.name?.trim());
  const appearance = site.sectionStyles.resume;
  const textStyles = appearance.elements;
  const playButtonSound = (event) => {
    if (!appearance.buttonClickSound || !event.target.closest("button")) return;
    const sound = new Audio(appearance.buttonClickSound);
    sound.play().catch((error) => console.error("Could not play the resume button sound:", error));
  };

  return (
    <main
      className="resume-page"
      onClickCapture={playButtonSound}
    >
      <header className="resume-toolbar">
        <button type="button" onClick={() => window.print()} className="resume-action-button">
          Download resume PDF
        </button>
        <button type="button" onClick={onReturn} className="resume-action-button secondary">
          Return to portfolio
        </button>
      </header>

      <article
        data-preview-element="sectionSurface"
        data-section-surface
        className="resume-sheet"
        style={getSectionSurfaceStyle(appearance)}
      >
        <SectionSurfaceBackground background={site.sectionBackgrounds.resume} />
        <header className="resume-heading">
          <div>
            <h1 data-preview-element="name" className={getElementTextClass(textStyles.name)} style={getElementTextStyle(textStyles.name)}>{personal.name}</h1>
            <p data-preview-element="body" className={`resume-role ${getElementTextClass(textStyles.body)}`} style={getElementTextStyle(textStyles.body)}>{personal.role}</p>
            <p data-preview-element="body" className={`resume-contact ${getElementTextClass(textStyles.body)}`} style={getElementTextStyle(textStyles.body)}>
              {[personal.email, personal.phone, personal.address].filter(Boolean).join(" · ")}
            </p>
            <a data-preview-element="body" className={`resume-portfolio-link ${getElementTextClass(textStyles.body)}`} style={getElementTextStyle(textStyles.body)} href={portfolioUrl}>
              Portfolio: {portfolioUrl.replace(/^https?:\/\//, "")}
            </a>
          </div>
          <figure className="resume-qr">
            {portfolio.qrCodes?.portfolioImage ? (
              <PortfolioQrCode value={portfolioUrl} href={portfolioUrl} image={portfolio.qrCodes.portfolioImage} size={88} className="resume-qr-code" title="Open the portfolio page" />
            ) : (
              <span className="resume-qr-code" aria-hidden="true" />
            )}
            <figcaption>Portfolio QR</figcaption>
          </figure>
        </header>

        <section>
          <h2 data-preview-element="sectionHeading" className={getElementTextClass(textStyles.sectionHeading)} style={getElementTextStyle(textStyles.sectionHeading)}>Professional Summary</h2>
          <p data-preview-element="body" className={getElementTextClass(textStyles.body)} style={getElementTextStyle(textStyles.body)}>{resume.summary || about.description}</p>
        </section>

        {about.experience.length > 0 && (
          <section>
            <h2 data-preview-element="sectionHeading" className={getElementTextClass(textStyles.sectionHeading)} style={getElementTextStyle(textStyles.sectionHeading)}>Experience</h2>
            <ul className="resume-entry-list">
              {about.experience.map((entry, index) => (
                <li key={`${entry.period}-${entry.detail}-${index}`}>
                  <div className="resume-entry-heading">
                    <strong data-preview-element="body" className={getElementTextClass(textStyles.body)} style={getElementTextStyle(textStyles.body)}>
                      {[entry.role || entry.detail, entry.company].filter(Boolean).join(" · ")}
                    </strong>
                    {(entry.duration || entry.period || entry.startDate || entry.endDate) && <span>{entry.duration || entry.period || [entry.startDate, entry.endDate].filter(Boolean).join(" – ")}</span>}
                  </div>
                  {entry.description && <p>{entry.description}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {about.education.length > 0 && (
          <section>
            <h2 data-preview-element="sectionHeading" className={getElementTextClass(textStyles.sectionHeading)} style={getElementTextStyle(textStyles.sectionHeading)}>Education</h2>
            <ul className="resume-entry-list">
              {about.education.map((entry, index) => (
                <li key={`${entry.period}-${entry.detail}-${index}`}>
                  <div className="resume-entry-heading">
                    <strong data-preview-element="body" className={getElementTextClass(textStyles.body)} style={getElementTextStyle(textStyles.body)}>
                      {[entry.course || entry.detail, entry.institution].filter(Boolean).join(" · ")}
                    </strong>
                    {(entry.duration || entry.period || entry.startDate || entry.endDate) && <span>{entry.duration || entry.period || [entry.startDate, entry.endDate].filter(Boolean).join(" – ")}</span>}
                  </div>
                  {entry.score && <p>{entry.score}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {resumeSkills.length > 0 && (
          <section>
            <h2 data-preview-element="sectionHeading" className={getElementTextClass(textStyles.sectionHeading)} style={getElementTextStyle(textStyles.sectionHeading)}>Skills</h2>
            <p data-preview-element="body" className={getElementTextClass(textStyles.body)} style={getElementTextStyle(textStyles.body)}>{resumeSkills.map((skill) => skill.name).join(" · ")}</p>
          </section>
        )}

        {resumeProjects.length > 0 && (
          <section>
            <h2 data-preview-element="sectionHeading" className={getElementTextClass(textStyles.sectionHeading)} style={getElementTextStyle(textStyles.sectionHeading)}>Selected Projects</h2>
            <ul className="resume-entry-list resume-project-list">
            {resumeProjects.map((project, index) => (
              <li key={`${project.name}-${index}`}>
                <strong data-preview-element="body" className={getElementTextClass(textStyles.body)} style={getElementTextStyle(textStyles.body)}>{project.name}</strong>
                <p data-preview-element="body" className={getElementTextClass(textStyles.body)} style={getElementTextStyle(textStyles.body)}>{project.description}</p>
                {project.tags?.length > 0 && (
                  <p data-preview-element="body" className="resume-project-tags">Technologies: {project.tags.join(", ")}</p>
                )}
                {project.link && <a data-preview-element="body" className={getElementTextClass(textStyles.body)} style={getElementTextStyle(textStyles.body)} href={project.link}>{project.link}</a>}
              </li>
            ))}
            </ul>
          </section>
        )}

        {resumeCertificates.length > 0 && (
          <section>
            <h2 data-preview-element="sectionHeading" className={getElementTextClass(textStyles.sectionHeading)} style={getElementTextStyle(textStyles.sectionHeading)}>Certifications</h2>
            <ul className="resume-entry-list">
              {resumeCertificates.map((certificate, index) => (
                <li key={`${certificate.name}-${index}`}>
                  <div className="resume-entry-heading">
                    <strong data-preview-element="body" className={getElementTextClass(textStyles.body)} style={getElementTextStyle(textStyles.body)}>{certificate.name}</strong>
                    {certificate.date && <span>{certificate.date}</span>}
                  </div>
                  {certificate.issuer && <p>{certificate.issuer}</p>}
                  {certificate.link && <a href={certificate.link}>{certificate.link}</a>}
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
