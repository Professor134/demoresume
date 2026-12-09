import { Award } from "lucide-react";
import { usePortfolio } from "../data/PortfolioContext";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";
import "./certificates.css";

export default function CertificatesSection() {
  const { certificates, certificateSection, site } = usePortfolio();
  const textStyles = site.sectionStyles.certificates.elements;

  return (
    <div
      data-preview-element="sectionSurface"
      data-section-surface
      className={`certificates-showcase ${getSectionSurfaceClassName(site.sectionStyles.certificates)}`}
      style={getSectionSurfaceStyle(site.sectionStyles.certificates)}
    >
      <SectionSurfaceBackground background={site.sectionBackgrounds.certificates} />
      <div
        data-preview-element="certificateIntroPanel"
        className="certificates-intro relative isolate"
        style={getElementTextStyle(textStyles.certificateIntroPanel)}
      >
        <SectionSurfaceBackground background={textStyles.certificateIntroPanel?.background} />
        <p data-preview-element="eyebrow" className={`certificates-eyebrow ${getElementTextClass(textStyles.eyebrow)}`} style={getElementTextStyle(textStyles.eyebrow)}>
          {certificateSection.eyebrow}
        </p>
        <h2 data-preview-element="heading" className={getElementTextClass(textStyles.heading)} style={getElementTextStyle(textStyles.heading)}>
          {certificateSection.title}
        </h2>
        <p data-preview-element="intro" className={getElementTextClass(textStyles.intro)} style={getElementTextStyle(textStyles.intro)}>
          {certificateSection.description}
        </p>
      </div>

      <div
        data-preview-element="certificateGalleryPanel"
        className="certificates-gallery relative isolate"
        style={getElementTextStyle(textStyles.certificateGalleryPanel)}
      >
        <SectionSurfaceBackground background={textStyles.certificateGalleryPanel?.background} />
        {certificates.length ? (
          <div className="certificates-rail" role="region" aria-label="Certificates" tabIndex={0}>
            {certificates.map((certificate, index) => (
              <article
                data-preview-element="certificateCard"
                data-preview-index={index}
                className="certificate-card"
                key={`${certificate.name}-${index}`}
                style={getElementTextStyle(textStyles.certificateCard)}
              >
                <div className="certificate-artwork">
                  {certificate.image ? (
                    <img data-preview-element="certificateImage" data-preview-index={index} src={certificate.image} alt={`${certificate.name} certificate`} loading="lazy" />
                  ) : (
                    <div className="certificate-artwork-empty" aria-hidden="true">
                      <Award size={38} />
                      <span>Certificate</span>
                    </div>
                  )}
                </div>
                {certificate.name && (
                  <h3 data-preview-element="certificateName" data-preview-index={index} className={getElementTextClass(textStyles.certificateName)} style={getElementTextStyle(textStyles.certificateName)}>
                    {certificate.name}
                  </h3>
                )}
                {certificate.issuer && (
                  <p data-preview-element="issuer" data-preview-index={index} className={`certificate-issuer ${getElementTextClass(textStyles.issuer)}`} style={getElementTextStyle(textStyles.issuer)}>
                    {certificate.issuer}
                  </p>
                )}
                {certificate.date && <p data-preview-element="certificateDate" data-preview-index={index} className="certificate-date">{certificate.date}</p>}
                {certificate.description && <p data-preview-element="certificateDescription" data-preview-index={index} className="certificate-description">{certificate.description}</p>}
                {certificate.link && (
                  <a data-preview-element="certificateLink" data-preview-index={index} className="certificate-view-link" href={certificate.link} target="_blank" rel="noreferrer">
                    {certificate.linkLabel || "View certificate"}
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="certificates-empty">
            <Award size={28} />
            <p>Add certificate cards from the dashboard to build this gallery.</p>
          </div>
        )}
      </div>
    </div>
  );
}
