import { usePortfolio } from "../data/PortfolioContext";
import PortfolioQrCode from "../components/PortfolioQrCode";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getPortfolioUrl } from "../utils/pageUrls";
import "./resume.css";

export default function ResumePage({ onReturn }) {
  const portfolio = usePortfolio();
  const { about, skills, projects, certificates, personal, resume, site } = portfolio;
  const resumeSkills = skills.filter((skill) => skill.includeInResume !== false && skill.name?.trim());
  const resumeProjects = projects.filter((project) => project.includeInResume !== false && project.name?.trim());
  const resumeCertificates = certificates.filter((certificate) => certificate.includeInResume !== false && certificate.name?.trim());
  const appearance = site.sectionStyles.resume;
  const textStyles = appearance.elements;
  const background = site.sectionBackgrounds.resume;
  const playButtonSound = (event) => {
    if (!appearance.buttonClickSound || !event.target.closest("button")) return;
    const sound = new Audio(appearance.buttonClickSound);
    sound.play().catch((error) => console.error("Could not play the resume button sound:", error));
  };

  return (
    <main
      className={`resume-page ${appearance.textColor ? "has-resume-text-color" : ""} ${appearance.buttonColor || appearance.buttonBackgroundImage || appearance.buttonBorderRadius || appearance.buttonOpacity !== 100 ? "has-resume-button-background" : ""} ${appearance.buttonTextColor ? "has-resume-button-text" : ""} ${appearance.buttonBackgroundImage ? "has-resume-button-image" : ""}`}
      style={{
        backgroundColor: appearance.backgroundColor
          ? `color-mix(in srgb, ${appearance.backgroundColor} ${appearance.backgroundOpacity ?? 100}%, transparent)`
          : undefined,
        color: appearance.textColor || undefined,
        fontFamily: appearance.fontFamily || undefined,
        fontSize: appearance.fontSize ? `${appearance.fontSize}px` : undefined,
        border: appearance.borderWidth ? `${appearance.borderWidth}px solid ${appearance.borderColor || "currentColor"}` : undefined,
        borderRadius: appearance.borderRadius || undefined,
        "--resume-button-color": appearance.buttonColor || undefined,
        "--resume-button-text-color": appearance.buttonTextColor || undefined,
        "--resume-button-image": appearance.buttonBackgroundImage ? `url("${appearance.buttonBackgroundImage}")` : undefined,
        "--resume-text-color": appearance.textColor || undefined,
        "--resume-button-radius": appearance.buttonBorderRadius || undefined,
        "--resume-button-opacity": (appearance.buttonOpacity ?? 100) / 100,
      }}
      onClickCapture={playButtonSound}
    >
      {background.video ? (
        <video className="resume-background" src={background.video} autoPlay muted loop playsInline style={{ opacity: background.opacity }} />
      ) : background.image ? (
        <div className="resume-background" style={{ backgroundImage: `url("${background.image}")`, opacity: background.opacity }} />
      ) : null}
      <header className="resume-toolbar">
        <button type="button" onClick={() => window.print()} className="resume-action-button">
          Download resume PDF
        </button>
        <button type="button" onClick={onReturn} className="resume-action-button secondary">
          Return to portfolio
        </button>
      </header>

      <article
        className="resume-sheet"
        style={{
          fontFamily: appearance.fontFamily || undefined,
          fontSize: appearance.fontSize ? `${appearance.fontSize}px` : undefined,
        }}
      >
        <header className="resume-heading">
          <div>
            <h1 data-preview-element="name" className={getElementTextClass(textStyles.name)} style={getElementTextStyle(textStyles.name)}>{personal.name}</h1>
            <p data-preview-element="body" className={`resume-role ${getElementTextClass(textStyles.body)}`} style={getElementTextStyle(textStyles.body)}>{personal.role}</p>
            <p data-preview-element="body" className={`resume-contact ${getElementTextClass(textStyles.body)}`} style={getElementTextStyle(textStyles.body)}>
              {[personal.email, personal.phone, personal.address].filter(Boolean).join(" · ")}
            </p>
            <a data-preview-element="body" className={`resume-portfolio-link ${getElementTextClass(textStyles.body)}`} style={getElementTextStyle(textStyles.body)} href={getPortfolioUrl()}>
              Portfolio: {window.location.host}
            </a>
          </div>
          <figure className="resume-qr">
            <PortfolioQrCode value={getPortfolioUrl()} href={getPortfolioUrl()} image={portfolio.qrCodes?.portfolioImage} size={88} className="resume-qr-code" title="Open the portfolio page" />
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
                    <strong data-preview-element="body" className={getElementTextClass(textStyles.body)} style={getElementTextStyle(textStyles.body)}>{entry.detail}</strong>
                    {entry.period && <span>{entry.period}</span>}
                  </div>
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
                    <strong data-preview-element="body" className={getElementTextClass(textStyles.body)} style={getElementTextStyle(textStyles.body)}>{entry.detail}</strong>
                    {entry.period && <span>{entry.period}</span>}
                  </div>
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
