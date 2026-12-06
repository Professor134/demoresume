import { createElement, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePortfolio } from "../data/PortfolioContext";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";

const fadeInVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: "easeOut" },
  }),
};

const Profile = () => {
  const { about, site } = usePortfolio();
  const textStyles = site.sectionStyles.profile.elements;
  const [ref, inView] = useInView({ threshold: 0.25, triggerOnce: true });
  const [activePage, setActivePage] = useState("education");
  const isEducation = activePage === "education";
  const entries = isEducation ? about.education : about.experience;
  const pageTitle = isEducation ? about.educationTitle : about.experienceTitle;
  const flipPage = (page) => setActivePage(page);

  return (
    <section
      ref={ref}
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16"
    >
      <div
        data-preview-element="sectionSurface"
        data-section-surface
        className={`relative flex flex-col lg:flex-row gap-10 lg:gap-16 rounded-2xl border p-6 sm:p-8 lg:p-12 bg-white/25 dark:bg-[#161621]/25 border-[#D1FAE5] dark:border-[#2E2E3A] shadow-[0_10px_30px_rgba(16,185,129,0.08)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.6)] transition-all duration-300 ${getSectionSurfaceClassName(site.sectionStyles.profile)}`}
        style={getSectionSurfaceStyle(site.sectionStyles.profile)}
      >
        <SectionSurfaceBackground background={site.sectionBackgrounds.profile} />
        <div className="w-full lg:w-1/2 flex flex-col justify-center gap-6 z-10">
          <motion.h1
            data-preview-element="title"
            variants={fadeInVariant}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={0.1}
            className={`text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0F172A] dark:text-[#F5F3FF] leading-tight ${getElementTextClass(textStyles.title)}`}
            style={getElementTextStyle(textStyles.title)}
          >
            {about.title}
          </motion.h1>
          <motion.div
            data-preview-element="heading"
            variants={fadeInVariant}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={0.3}
            className={`text-2xl sm:text-3xl lg:text-[32px] font-semibold text-[#0F172A] dark:text-[#F5F3FF] ${getElementTextClass(textStyles.heading)}`}
            style={getElementTextStyle(textStyles.heading)}
          >
            {about.heading}
          </motion.div>
          <motion.p
            data-preview-element="description"
            variants={fadeInVariant}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={0.5}
            className={`text-base sm:text-lg leading-relaxed text-[#334155] dark:text-[#D4D4D8] max-w-xl ${getElementTextClass(textStyles.description)}`}
            style={getElementTextStyle(textStyles.description)}
          >
            {about.description}
          </motion.p>
        </div>

        <div className="w-full lg:w-1/2 min-w-0 z-10">
          <div className="profile-book" aria-label="Education and experience book">
            <div className="profile-book-spiral" aria-hidden="true">
              {Array.from({ length: 10 }, (_, index) => <span key={index} />)}
            </div>
            <div className="profile-book-page">
              <div className="profile-book-tabs" role="tablist" aria-label="Profile pages">
                <button
                  type="button"
                  data-preview-interaction="safe"
                  data-preview-element="timelineTitle"
                  data-preview-field="educationTitle"
                  role="tab"
                  aria-selected={isEducation}
                  className={`${isEducation ? "active" : ""} ${getElementTextClass(textStyles.timelineTitle)}`}
                  style={getElementTextStyle(textStyles.timelineTitle)}
                  onClick={() => flipPage("education")}
                >
                  {about.educationTitle}
                </button>
                <button
                  type="button"
                  data-preview-interaction="safe"
                  data-preview-element="timelineTitle"
                  data-preview-field="experienceTitle"
                  role="tab"
                  aria-selected={!isEducation}
                  className={`${!isEducation ? "active" : ""} ${getElementTextClass(textStyles.timelineTitle)}`}
                  style={getElementTextStyle(textStyles.timelineTitle)}
                  onClick={() => flipPage("experience")}
                >
                  {about.experienceTitle}
                </button>
              </div>

              <div className="profile-book-page-window" style={{ perspective: "1100px" }}>
                <AnimatePresence mode="wait" initial={false}>
                  {createElement(
                    motion.article,
                    {
                      key: activePage,
                      className: "profile-book-sheet",
                      "data-preview-element": "timelinePage",
                      role: "tabpanel",
                      initial: { opacity: 0, rotateY: -82, x: 28 },
                      animate: { opacity: 1, rotateY: 0, x: 0 },
                      exit: { opacity: 0, rotateY: 82, x: 24 },
                      transition: { duration: 0.58, ease: [0.22, 0.68, 0, 1] },
                      style: { transformOrigin: "left center", transformStyle: "preserve-3d" },
                    },
                    <>
                      <h3 data-preview-element="timelineTitle" data-preview-field={isEducation ? "educationTitle" : "experienceTitle"} className={getElementTextClass(textStyles.timelineTitle)} style={getElementTextStyle(textStyles.timelineTitle)}>{pageTitle}</h3>
                      <div className="profile-book-entries">
                        {entries.length ? entries.map((entry, index) => (
                          <div className="profile-book-entry" key={`${entry.period}-${index}`}>
                            <span data-preview-element="timelinePeriod" data-preview-collection={isEducation ? "education" : "experience"} data-preview-index={index} className={getElementTextClass(textStyles.timelinePeriod)} style={getElementTextStyle(textStyles.timelinePeriod)}>{entry.period}</span>
                            <p data-preview-element="timelineDetail" data-preview-collection={isEducation ? "education" : "experience"} data-preview-index={index} className={getElementTextClass(textStyles.timelineDetail)} style={getElementTextStyle(textStyles.timelineDetail)}>{entry.detail}</p>
                          </div>
                        )) : <p className="profile-book-empty">Add {activePage} details in the dashboard.</p>}
                      </div>
                      <div className="profile-book-page-number">{isEducation ? "01" : "02"}</div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              <div className="profile-book-controls">
                <button
                  type="button"
                  data-preview-element="timelineControl"
                  aria-label="Previous book page"
                  onClick={() => flipPage("education")}
                  disabled={isEducation}
                >
                  <ChevronLeft size={17} /> Previous
                </button>
                <span>{isEducation ? "1" : "2"} / 2</span>
                <button
                  type="button"
                  data-preview-element="timelineControl"
                  aria-label="Next book page"
                  onClick={() => flipPage("experience")}
                  disabled={!isEducation}
                >
                  Next <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
