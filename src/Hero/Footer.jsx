import React, { createElement } from "react";
import { motion as Motion } from "framer-motion";
import {
  FaInstagram,
  FaPinterest,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { usePortfolio } from "../data/PortfolioContext";
import PortfolioQrCode from "../components/PortfolioQrCode";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getResumeUrl } from "../utils/pageUrls";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";

const socialIcons = {
  linkedin: FaLinkedin,
  github: FaGithub,
  instagram: FaInstagram,
  pinterest: FaPinterest,
  whatsapp: FaWhatsapp,
};

const Footer = () => {
  const portfolio = usePortfolio();
  const { footer, contact, personal } = portfolio;
  const resumeUrl = portfolio.qrCodes?.resumeUrl || getResumeUrl();
  const textStyles = portfolio.site.sectionStyles.footer.elements;

  return (
    <footer className="w-full bg-[#F9FEFB]/30 dark:bg-[#0B0B0F]/30 text-[#0F172A] dark:text-[#F5F3FF] mt-2 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full flex flex-col items-center">

        {/* Main Card */}
        <div
          data-preview-element="sectionSurface"
          data-section-surface
          className={`w-full bg-white/35 dark:bg-[#161621]/35
          border border-[#D1FAE5] dark:border-[#2E2E3A]
          rounded-2xl shadow-[0_10px_30px_rgba(16,185,129,0.08)] 
          dark:shadow-[0_15px_40px_rgba(0,0,0,0.6)]
          p-6 sm:p-8 flex flex-col lg:flex-row gap-6 lg:gap-10 ${getSectionSurfaceClassName(portfolio.site.sectionStyles.footer)}`}
          style={getSectionSurfaceStyle(portfolio.site.sectionStyles.footer)}
        >
          <SectionSurfaceBackground background={portfolio.site.sectionBackgrounds.footer} />

          {/* Left Section */}
          <div
            data-preview-element="footerInfoPanel"
            className="relative isolate flex-1 space-y-2 sm:space-y-3 text-sm sm:text-base"
            style={getElementTextStyle(textStyles.footerInfoPanel)}
          >
            <SectionSurfaceBackground background={textStyles.footerInfoPanel?.background} />
            <h3 data-preview-element="name" className={`text-xl font-semibold ${getElementTextClass(textStyles.name)}`} style={getElementTextStyle(textStyles.name)}>{personal.name}</h3>
            <p data-preview-element="role" className={`text-[#334155] dark:text-[#D4D4D8] ${getElementTextClass(textStyles.role)}`} style={getElementTextStyle(textStyles.role)}>{personal.role}</p>
            <p data-preview-element="details" data-preview-field="address" className={`text-[#64748B] dark:text-[#A1A1AA] ${getElementTextClass(textStyles.details)}`} style={getElementTextStyle(textStyles.details)}>{personal.address}</p>
            <p data-preview-element="details" data-preview-field="email" className={`text-[#64748B] dark:text-[#A1A1AA] ${getElementTextClass(textStyles.details)}`} style={getElementTextStyle(textStyles.details)}>
              Email:{" "}
              <a
                href={`mailto:${personal.email}`}
                className={`underline text-[#16A34A] dark:text-[#A78BFA] hover:opacity-80 ${getElementTextClass(textStyles.details)}`}
                style={getElementTextStyle(textStyles.details)}
              >
                {personal.email}
              </a>
            </p>
            <p data-preview-element="details" data-preview-field="phone" className={`text-[#64748B] dark:text-[#A1A1AA] ${getElementTextClass(textStyles.details)}`} style={getElementTextStyle(textStyles.details)}>Phone: {personal.phone}</p>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px bg-[#D1FAE5] dark:bg-[#2E2E3A]"></div>

          {/* Right Section */}
          <div
            data-preview-element="footerVisualPanel"
            className="relative isolate flex-1 flex flex-col items-center text-center space-y-3 sm:space-y-4"
            style={getElementTextStyle(textStyles.footerVisualPanel)}
          >
            <SectionSurfaceBackground background={textStyles.footerVisualPanel?.background} />
            {footer.portrait ? (
              <img
                data-preview-element="portrait"
                src={footer.portrait}
                alt={personal.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-[#16A34A] dark:border-[#7C3AED] shadow-md transition-transform duration-300 hover:scale-105"
                style={getElementTextStyle(textStyles.portrait)}
              />
            ) : (
              <div
                data-preview-element="portrait"
                role="img"
                aria-label={`${personal.name} portrait placeholder`}
                className="footer-portrait-placeholder w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-[#16A34A] dark:border-[#7C3AED]"
                style={getElementTextStyle(textStyles.portrait)}
              />
            )}
            <p data-preview-element="quote" className={`text-sm italic text-[#334155] dark:text-[#D4D4D8] ${getElementTextClass(textStyles.quote)}`} style={getElementTextStyle(textStyles.quote)}>
              {`"${footer.quote}"`}
            </p>
            <p data-preview-element="description" className={`text-xs sm:text-sm text-[#64748B] dark:text-[#A1A1AA] ${getElementTextClass(textStyles.description)}`} style={getElementTextStyle(textStyles.description)}>
              {footer.description}
            </p>
            <div className="footer-portfolio-qr">
              {portfolio.qrCodes?.resumeImage ? (
                <PortfolioQrCode value={resumeUrl} href={resumeUrl} image={portfolio.qrCodes.resumeImage} size={80} className="footer-portfolio-qr-image" title="Open the resume page" />
              ) : (
                <span className="footer-portfolio-qr-image" role="img" aria-label="QR code image placeholder" />
              )}
              <span>Scan to view my resume</span>
            </div>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8">
          {contact.socials.map((link, idx) => {
            const label = link.label || "Social";
            const Icon = socialIcons[label.toLowerCase()] ?? FaGithub;
            return (
            <Motion.a
              key={`${label}-${idx}`}
              data-preview-element="footerSocialIcon"
              data-preview-index={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center
              rounded-xl bg-[#ECFDF5] dark:bg-[#1E1E2A]
              border border-[#16A34A] dark:border-[#7C3AED]
              text-[#16A34A] dark:text-[#C4B5FD]
              transition-all duration-300 shadow-sm
              hover:shadow-[0_10px_20px_rgba(22,163,74,0.25)]
              dark:hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]"
              title={link.label}
            >
              {createElement(Icon, { size: 22 })}
            </Motion.a>
            );
          })}
        </div>

        {/* Bottom Copyright */}
        <p className={`text-xs mt-8 text-[#64748B] dark:text-[#A1A1AA] text-center ${getElementTextClass(textStyles.details)}`} style={getElementTextStyle(textStyles.details)}>
          © {new Date().getFullYear()} {personal.name}. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;