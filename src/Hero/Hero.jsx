import React from "react";
import { useInView } from "react-intersection-observer";
import SolidTriangle from "./SolidTriangle";
import ImageTriangle from "./ImageTriangle";
import Typewriter from "./Typewriter";
import { motion } from "framer-motion";
import { usePortfolio } from "../data/PortfolioContext";
import { scrollToSection } from "../utils/scrollToSection";
import { useLenis } from "lenis/react";
import { getElementTextStyle } from "../utils/textStyles";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";

const Hero = () => {
  const portfolio = usePortfolio();
  const lenis = useLenis();
  const textStyles = portfolio.site.sectionStyles.home.elements;
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });
  const moveToSection = (id) => {
    const target = document.getElementById(id);
    if (lenis && target) lenis.scrollTo(target, { offset: -76, duration: 1.5 });
    else scrollToSection(id);
  };
  const primaryButtonUrl = portfolio.hero.primaryButtonUrl || "#projects";
  const secondaryButtonUrl = portfolio.hero.secondaryButtonUrl || "#contact";
  const handleButtonNavigation = (event, url) => {
    if (!url.startsWith("#")) return;
    event.preventDefault();
    moveToSection(url.slice(1));
  };

  return (
    <section
      ref={ref}
      className="
        relative w-full 
        overflow-hidden 
        mt-2 
        px-4 sm:px-6 lg:px-8
        bg-transparent
        transition-colors duration-500
      "
    >
      <div
        data-preview-element="sectionSurface"
        data-section-surface
        className={`max-w-7xl mx-auto rounded-2xl overflow-hidden shadow-lg border border-emerald-100 dark:border-zinc-800 ${getSectionSurfaceClassName(portfolio.site.sectionStyles.home)}`}
        style={getSectionSurfaceStyle(portfolio.site.sectionStyles.home)}
      >
        <SectionSurfaceBackground background={portfolio.site.sectionBackgrounds.home} />

        <div className="flex flex-col lg:flex-row">

          {/* LEFT SIDE */}
          <div className="w-full lg:w-[32%] min-h-[260px] lg:min-h-[600px] 
          bg-emerald-50/20 dark:bg-black/20
          flex items-center justify-center 
          p-6 lg:p-8">
            <img
              data-preview-element="image"
              src={portfolio.hero.image || "/media/images/images.webp"}
              alt={`${portfolio.personal.name} introduction`}
              className="w-60 sm:w-72 lg:w-full max-w-xs object-contain"
              style={getElementTextStyle(textStyles.image)}
            />
          </div>

          {/* RIGHT SIDE */}
          <motion.div
            className="w-full lg:w-[68%] 
            bg-white/25 dark:bg-zinc-900/25
            px-6 sm:px-10 lg:px-16 
            py-12 lg:py-20"
            initial={{ opacity: 0, x: 100 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <div className="flex flex-col justify-center h-full text-center lg:text-left space-y-8">

              {/* NAME SECTION */}
              <motion.div
                initial={{ opacity: 0, y: -40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2 }}
              >
                <p data-preview-element="greeting" className={`text-3xl sm:text-4xl lg:text-5xl font-semibold
                text-slate-500 dark:text-zinc-400 ${portfolio.hero.greetingStyle.color ? "custom-text-color" : ""}`} style={getElementTextStyle(portfolio.hero.greetingStyle)}>
                  {portfolio.hero.greeting}
                </p>

                <h1 data-preview-element="name" className={`text-4xl sm:text-5xl lg:text-6xl font-bold
                text-emerald-600 dark:text-violet-500 leading-tight mt-2 ${portfolio.hero.nameStyle.color ? "custom-text-color" : ""}`} style={getElementTextStyle(portfolio.hero.nameStyle)}>
                  {portfolio.personal.name}
                </h1>
              </motion.div>

              {/* ROLE */}
              <motion.p
                data-preview-element="role"
                className={`text-base sm:text-lg lg:text-xl font-medium
                  text-slate-600 dark:text-zinc-300 ${portfolio.hero.roleStyle.color ? "custom-text-color" : ""}`}
                style={getElementTextStyle(portfolio.hero.roleStyle)}
                initial={{ opacity: 0, y: -20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.4 }}
              >
                {portfolio.personal.role}
              </motion.p>

              {/* DESCRIPTION */}
              <motion.div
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
                  <h2 key={`${index}-${description}`}>
                    <Typewriter text={description} />
                  </h2>
                ))}
              </motion.div>

              {/* BUTTONS */}
              <motion.div
                className="flex flex-col sm:flex-row 
                gap-4 pt-4 
                justify-center lg:justify-start"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1.8 }}
              >
                {/* PRIMARY */}
                <motion.a
                  whileHover={{ scale: 1.05 }}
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
                  onClick={(event) => handleButtonNavigation(event, primaryButtonUrl)}
                >
                  {portfolio.hero.primaryButton}
                </motion.a>

                {/* SECONDARY */}
                <motion.a
                  whileHover={{ scale: 1.05 }}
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
                  onClick={(event) => handleButtonNavigation(event, secondaryButtonUrl)}
                >
                  {portfolio.hero.secondaryButton}
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* TRIANGLES - only visible on large screens */}
      {(portfolio.hero.showSolidTriangle !== false || portfolio.hero.showImageTriangle !== false) && (
        <div className="hidden lg:block">
          {portfolio.hero.showSolidTriangle !== false && <SolidTriangle isVisible={inView} data-preview-element="solidTriangle" />}
          {portfolio.hero.showImageTriangle !== false && <ImageTriangle isVisible={inView} data-preview-element="imageTriangle" />}
        </div>
      )}
    </section>
  );
};

export default Hero;
