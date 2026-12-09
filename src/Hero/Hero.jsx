import React from "react";
import { useInView } from "react-intersection-observer";
import Typewriter from "./Typewriter";
import { motion as Motion } from "framer-motion";
import { usePortfolio } from "../data/PortfolioContext";
import { getElementTextStyle } from "../utils/textStyles";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";

function MagneticLabel({ text }) {
  return Array.from(text).map((letter, index) => (
    <span key={`${letter}-${index}`} aria-hidden="true" className="hero-magnetic-letter magnetic-ripple-target" data-magnetic-character>
      {letter === " " ? "\u00a0" : letter}
    </span>
  ));
}

const Hero = () => {
  const portfolio = usePortfolio();
  const textStyles = portfolio.site.sectionStyles.home.elements;
  const sharedBackground = [
    portfolio.site.sectionBackgrounds.home,
    textStyles.heroVisualPanel?.background,
    textStyles.heroContentPanel?.background,
  ].find((background) => background && background.enabled !== false && (background.image || background.video));
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const primaryButtonUrl = portfolio.hero.primaryButtonUrl || "#projects";
  const secondaryButtonUrl = portfolio.hero.secondaryButtonUrl || "#contact";

  return (
    <section
      ref={ref}
      className="hero-viewport relative w-full overflow-hidden bg-transparent"
    >
      <div
        data-preview-element="sectionSurface"
        data-section-surface
        className={`mx-auto w-full overflow-hidden bg-white/25 shadow-lg dark:bg-[#161621]/25 ${getSectionSurfaceClassName(portfolio.site.sectionStyles.home)}`}
        style={getSectionSurfaceStyle(portfolio.site.sectionStyles.home)}
      >
        <SectionSurfaceBackground background={sharedBackground} className="hero-shared-background" />
        <div className="hero-panel-row flex flex-col md:flex-row">

          {/* LEFT SIDE */}
          <div
          data-preview-element="heroVisualPanel"
          data-hero-split-panel="left"
          className="relative isolate flex w-full min-h-[260px] items-center justify-center overflow-hidden bg-transparent p-6 md:min-h-[600px] md:w-[32%] lg:p-8"
          style={getElementTextStyle(textStyles.heroVisualPanel)}
          >
          <div className="hero-magnetic-target magnetic-ripple-target" data-magnetic-target>
            <Motion.div
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              {portfolio.hero.image ? (
                <img
                  data-preview-element="image"
                  src={portfolio.hero.image}
                  alt={`${portfolio.personal.name} introduction`}
                  className="w-60 sm:w-72 lg:w-full max-w-xs object-contain"
                  style={getElementTextStyle(textStyles.image)}
                />
              ) : (
                <div
                  data-preview-element="image"
                  role="img"
                  aria-label={`${portfolio.personal.name} image placeholder`}
                  className="hero-image-slot w-60 sm:w-72 lg:w-full max-w-xs"
                  style={getElementTextStyle(textStyles.image)}
                />
              )}
            </Motion.div>
          </div>
          </div>

          {/* RIGHT SIDE */}
          <Motion.div
            data-preview-element="heroContentPanel"
            data-hero-split-panel="right"
            className="relative isolate w-full overflow-hidden bg-transparent px-6 py-12 sm:px-10 lg:w-[68%] lg:px-16 lg:py-20"
            style={getElementTextStyle(textStyles.heroContentPanel)}
          >
            <div className="flex flex-col justify-center space-y-8 text-center lg:text-left">

              {/* NAME SECTION */}
              <Motion.div
                initial={{ opacity: 0, y: -40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2 }}
              >
                <p data-preview-element="greeting" aria-label={portfolio.hero.greeting} className="text-3xl font-semibold text-slate-500 dark:text-zinc-400 sm:text-4xl lg:text-5xl" style={getElementTextStyle(portfolio.hero.greetingStyle)}>
                  {Array.from(portfolio.hero.greeting).map((letter, index) => (
                    <span key={`${letter}-${index}`} aria-hidden="true" className="hero-magnetic-letter magnetic-ripple-target" data-magnetic-character>{letter === " " ? "\u00a0" : letter}</span>
                  ))}
                </p>

                <h1 data-preview-element="name" aria-label={portfolio.personal.name} className={`hero-name text-4xl sm:text-5xl lg:text-6xl font-bold
                text-emerald-600 dark:text-violet-500 leading-tight mt-2`} style={getElementTextStyle(portfolio.hero.nameStyle)}>
                  {Array.from(portfolio.personal.name).map((letter, index) => (
                    <span key={`${letter}-${index}`} aria-hidden="true" className="hero-name-letter hero-magnetic-letter magnetic-ripple-target" data-magnetic-character>{letter === " " ? "\u00a0" : letter}</span>
                  ))}
                </h1>
              </Motion.div>

              {/* ROLE */}
              <Motion.p
                data-preview-element="role"
                aria-label={portfolio.personal.role}
                className="text-base font-medium text-slate-600 dark:text-zinc-300 sm:text-lg lg:text-xl"
                style={getElementTextStyle(portfolio.hero.roleStyle)}
                initial={{ opacity: 0, y: -20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.4 }}
              >
                {Array.from(portfolio.personal.role).map((letter, index) => (
                  <span key={`${letter}-${index}`} aria-hidden="true" className="hero-magnetic-letter magnetic-ripple-target" data-magnetic-character>{letter === " " ? "\u00a0" : letter}</span>
                ))}
              </Motion.p>

              {/* DESCRIPTION */}
              <Motion.div
                className="max-w-2xl mx-auto lg:mx-0 
                text-sm sm:text-base 
                text-slate-600 dark:text-zinc-400 
                leading-relaxed space-y-3"
                data-preview-element="description"
                style={getElementTextStyle(textStyles.description)}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1.6 }}
              >
                {portfolio.hero.descriptions.map((description, index) => (
                  <h2 key={`${index}-${description}`} aria-label={description}>
                    <Typewriter text={description} />
                  </h2>
                ))}
              </Motion.div>

              {/* BUTTONS */}
              <Motion.div
                className="flex flex-col sm:flex-row 
                gap-4 pt-4 
                justify-center lg:justify-start"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1.8 }}
              >
                {/* PRIMARY */}
                <Motion.a
                  aria-label={portfolio.hero.primaryButton}
                  whileHover={{ scale: textStyles.primaryButton?.hoverScale ?? 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={primaryButtonUrl}
                  target={primaryButtonUrl.startsWith("#") ? undefined : "_blank"}
                  rel={primaryButtonUrl.startsWith("#") ? undefined : "noreferrer"}
                  className="inline-flex items-center justify-center px-8 py-3
                  rounded-full 
                  text-sm sm:text-base font-medium 
                  text-white
                  bg-emerald-600 hover:bg-emerald-700
                  dark:bg-violet-600 dark:hover:bg-violet-700
                  transition-all duration-300
                  shadow-md hover:shadow-lg"
                  data-preview-element="primaryButton"
                  style={getElementTextStyle(textStyles.primaryButton)}
                >
                  <MagneticLabel text={portfolio.hero.primaryButton} />
                </Motion.a>

                {/* SECONDARY */}
                <Motion.a
                  aria-label={portfolio.hero.secondaryButton}
                  whileHover={{ scale: textStyles.secondaryButton?.hoverScale ?? 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={secondaryButtonUrl}
                  target={secondaryButtonUrl.startsWith("#") ? undefined : "_blank"}
                  rel={secondaryButtonUrl.startsWith("#") ? undefined : "noreferrer"}
                  className="inline-flex items-center justify-center px-8 py-3
                  rounded-full 
                  text-sm sm:text-base font-medium
                  border-2 hero-contact-button
                  transition-all duration-300"
                  data-preview-element="secondaryButton"
                  style={getElementTextStyle(textStyles.secondaryButton)}
                >
                  <MagneticLabel text={portfolio.hero.secondaryButton} />
                </Motion.a>
              </Motion.div>
            </div>
          </Motion.div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
