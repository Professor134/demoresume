import { useState } from "react";
import { motion } from "framer-motion";
import { usePortfolio } from "../data/PortfolioContext";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";

const ProjectArea = () => {
  const portfolio = usePortfolio();
  const projects = portfolio.projects;
  const textStyles = portfolio.site.sectionStyles.projects.elements;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedProject = projects[selectedIndex] ?? projects[0];

  return (
    <div className="w-full max-w-full m-0 p-0 h-auto">
      <div
        data-preview-element="sectionSurface"
        data-section-surface
        className={`max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-8 ${getSectionSurfaceClassName(portfolio.site.sectionStyles.projects)}`}
        style={getSectionSurfaceStyle(portfolio.site.sectionStyles.projects)}
      >
        <SectionSurfaceBackground background={portfolio.site.sectionBackgrounds.projects} />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-3/5 bg-white/25 dark:bg-[#161621]/25 rounded-2xl p-6 sm:p-8 lg:p-12 border border-[#D1FAE5] dark:border-[#2E2E3A] shadow-[0_10px_30px_rgba(16,185,129,0.08)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between"
        >
          <div>
            <h1 data-preview-element="heading" className={`text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0F172A] dark:text-[#F5F3FF] ${getElementTextClass(textStyles.heading)}`} style={getElementTextStyle(textStyles.heading)}>
              {portfolio.site.projectsTitle}
            </h1>
            <p data-preview-element="intro" className={`mt-4 text-base sm:text-lg max-w-xl text-[#334155] dark:text-[#D4D4D8] ${getElementTextClass(textStyles.intro)}`} style={getElementTextStyle(textStyles.intro)}>
              {portfolio.site.projectsDescription}
            </p>
          </div>
          <div className="flex justify-center lg:justify-start mt-8">
            <a
              data-preview-element="githubButton"
              href={portfolio.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#16A34A] hover:bg-[#15803D] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9] text-white font-semibold px-7 py-3 rounded-full transition-all duration-300 shadow-lg text-base"
            >
              {portfolio.site.githubButtonLabel}
            </a>
          </div>
          {selectedProject && (
            <div className="hidden lg:block mt-8">
              <div className="rounded-xl overflow-hidden border-2 border-[#16A34A] dark:border-[#7C3AED]">
                <img data-preview-element="projectImage" data-preview-index={selectedIndex} src={selectedProject.bgImage} alt={selectedProject.name} className="w-full h-72 object-cover" />
              </div>
              <div className="mt-6 space-y-4">
                <h2 data-preview-element="projectName" className={`text-2xl font-semibold text-[#0F172A] dark:text-[#F5F3FF] ${getElementTextClass(textStyles.projectName)}`} style={getElementTextStyle(textStyles.projectName)}>{selectedProject.name}</h2>
                <p data-preview-element="projectDescription" className={`text-base leading-relaxed text-[#334155] dark:text-[#D4D4D8] ${getElementTextClass(textStyles.projectDescription)}`} style={getElementTextStyle(textStyles.projectDescription)}>{selectedProject.description}</p>
                <a data-preview-element="projectLink" data-preview-index={selectedIndex} href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 bg-[#16A34A] hover:bg-[#15803D] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9] text-white font-medium px-7 py-3 rounded-full transition-all duration-300 shadow-lg">
                  {portfolio.site.projectLinkLabel || "Visit Project"}
                </a>
              </div>
            </div>
          )}
        </motion.div>

        <div data-lenis-prevent className="w-full lg:w-2/5 lg:max-h-[780px] overflow-y-auto pr-1 sm:pr-2 space-y-5 sm:space-y-6 bg-white/25 dark:bg-[#161621]/25 rounded-2xl no-scrollbar">
          {projects.map((project, index) => {
            const isSelected = selectedIndex === index;
            return (
              <motion.div
                key={`${project.name}-${index}`}
                data-preview-element="projectCard"
                data-preview-index={index}
                onClick={() => setSelectedIndex(index)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") setSelectedIndex(index);
                }}
                className={`cursor-pointer rounded-2xl overflow-hidden border transition-all duration-300 ease-in-out ${
                  isSelected
                    ? "border-[#16A34A] dark:border-[#7C3AED] scale-[1.02] shadow-[0_10px_25px_rgba(22,163,74,0.18)] dark:shadow-[0_0_25px_rgba(124,58,237,0.35)]"
                    : "border-[#D1FAE5] dark:border-[#2E2E3A] hover:shadow-[0_8px_20px_rgba(22,163,74,0.1)] dark:hover:shadow-[0_0_20px_rgba(124,58,237,0.25)]"
                } bg-white/35 dark:bg-[#161621]/35`}
                style={getElementTextStyle(textStyles.projectCard)}
              >
                <div data-preview-element="projectImage" data-preview-index={index} className="relative w-full h-60 sm:h-64 lg:h-72 bg-cover bg-center" style={{ backgroundImage: `url("${project.bgImage}")` }}>
                  <span
                    className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur-sm"
                    aria-label={`Project ${index + 1} of ${projects.length}`}
                  >
                    {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-4 sm:p-5 lg:p-6 space-y-3 sm:space-y-4 bg-white/20 dark:bg-[#161621]/20">
                  <h3 data-preview-element="projectName" data-preview-index={index} className={`min-w-0 break-words [overflow-wrap:anywhere] text-lg sm:text-xl font-semibold leading-snug text-[#0F172A] dark:text-[#F5F3FF] ${getElementTextClass(textStyles.projectName)}`} style={getElementTextStyle(textStyles.projectName)}>{project.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {(project.tags ?? []).map((tag, tagIndex) => (
                      <span key={`${tag}-${tagIndex}`} data-preview-element="projectTags" data-preview-index={index} data-preview-tag-index={tagIndex} className={`text-xs sm:text-sm px-3 py-1 rounded-full font-medium transition-all ${isSelected ? "bg-[#16A34A] text-white dark:bg-[#7C3AED]" : "bg-[#DCFCE7] text-[#166534] dark:bg-[#7C3AED]/20 dark:text-[#C4B5FD]"} ${getElementTextClass(textStyles.projectTags)}`} style={getElementTextStyle(textStyles.projectTags)}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p data-preview-element="projectDescription" data-preview-index={index} className={`min-w-0 [overflow-wrap:anywhere] text-sm sm:text-[15px] leading-relaxed text-[#334155] dark:text-[#D4D4D8] break-words ${getElementTextClass(textStyles.projectDescription)}`} style={getElementTextStyle(textStyles.projectDescription)}>{project.description}</p>
                  <a
                    data-preview-element="projectLink"
                    data-preview-index={index}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="inline-block mt-3 bg-[#16A34A] hover:bg-[#15803D] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9] text-white font-medium px-7 py-3 rounded-full transition-all duration-300 shadow-lg"
                  >
                    {portfolio.site.projectLinkLabel || "Visit Project"}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectArea;
