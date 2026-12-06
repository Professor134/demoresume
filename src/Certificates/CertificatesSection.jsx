import { useRef } from "react";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";
import { usePortfolio } from "../data/PortfolioContext";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";
import "./certificates.css";

export default function CertificatesSection() {
  const { certificates, certificateSection, site } = usePortfolio();
  const railRef = useRef(null);
  const textStyles = site.sectionStyles.certificates.elements;

  const scrollCertificates = (direction) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * rail.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div
      data-preview-element="sectionSurface"
      data-section-surface
      className={`certificates-showcase ${getSectionSurfaceClassName(site.sectionStyles.certificates)}`}
      style={getSectionSurfaceStyle(site.sectionStyles.certificates)}
    >
      <SectionSurfaceBackground background={site.sectionBackgrounds.certificates} />
      <div className="certificates-intro">
        <p data-preview-element="eyebrow" className={`certificates-eyebrow ${getElementTextClass(textStyles.eyebrow)}`} style={getElementTextStyle(textStyles.eyebrow)}>{certificateSection.eyebrow}</p>
        <h2 data-preview-element="heading" className={getElementTextClass(textStyles.heading)} style={getElementTextStyle(textStyles.heading)}>
          {certificateSection.title}
        </h2>
        <p data-preview-element="intro" className={getElementTextClass(textStyles.intro)} style={getElementTextStyle(textStyles.intro)}>
          {certificateSection.description}
        </p>
        {certificateSection.buttonUrl ? (
          <a data-preview-element="certificateMoreLink" href={certificateSection.buttonUrl} target="_blank" rel="noreferrer">
            {certificateSection.buttonLabel}
          </a>
        ) : certificates.length > 1 ? (
          <button type="button" data-preview-element="certificateMoreButton" data-preview-interaction="safe" className="certificates-more-button" onClick={() => scrollCertificates(1)}>
            {certificateSection.buttonLabel}
          </button>
        ) : null}
      </div>

      <div className="certificates-gallery">
        {certificates.length ? (
          <div className="certificates-rail" ref={railRef} role="region" aria-label="Certificates" tabIndex={0}>
            {certificates.map((certificate, index) => (
              <article data-preview-element="certificateCard" data-preview-index={index} className="certificate-card" key={`${certificate.name}-${index}`}>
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
                <h3 data-preview-element="certificateName" data-preview-index={index} className={getElementTextClass(textStyles.certificateName)} style={getElementTextStyle(textStyles.certificateName)}>
                  {certificate.name}
                </h3>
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
        {certificates.length > 1 && (
          <div className="certificates-controls">
            <button type="button" data-preview-interaction="safe" aria-label="Scroll certificates left" onClick={() => scrollCertificates(-1)}>
              <ArrowLeft size={17} />
            </button>
            <button type="button" data-preview-interaction="safe" aria-label="Scroll certificates right" onClick={() => scrollCertificates(1)}>
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
