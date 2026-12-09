import { useEffect, useRef, useState } from "react";
import { usePortfolio } from "../data/PortfolioContext";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";

const ProjectArea = () => {
  const portfolio = usePortfolio();
  const projects = portfolio.projects;
  const textStyles = portfolio.site.sectionStyles.projects.elements;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const introPanelRef = useRef(null);
  const [introHeight, setIntroHeight] = useState(null);
  const selectedProject = projects[selectedIndex] ?? projects[0];

  useEffect(() => {
    const introPanel = introPanelRef.current;
    if (!introPanel) return undefined;

    const updatePanelHeight = () => {
      setIntroHeight(window.matchMedia("(min-width: 1024px)").matches
        ? Math.round(introPanel.getBoundingClientRect().height)
        : null);
    };
    const observer = new ResizeObserver(updatePanelHeight);
    observer.observe(introPanel);
    window.addEventListener("resize", updatePanelHeight);
    updatePanelHeight();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updatePanelHeight);
    };
  }, [selectedIndex, projects.length]);

  return (
    <div className="m-0 h-auto w-full max-w-full p-0">
      <div
        data-preview-element="sectionSurface"
        data-section-surface
        className={`mx-auto flex max-w-[1300px] flex-col items-stretch gap-8 lg:grid lg:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)] lg:items-start ${getSectionSurfaceClassName(portfolio.site.sectionStyles.projects)}`}
        style={getSectionSurfaceStyle(portfolio.site.sectionStyles.projects)}
      >
        <SectionSurfaceBackground background={portfolio.site.sectionBackgrounds.projects} />
        <div
          data-preview-element="projectIntroPanel"
          ref={introPanelRef}
          className="relative isolate flex w-full min-w-0 flex-col justify-between rounded-2xl border border-[#D1FAE5] bg-white/25 p-6 shadow-[0_10px_30px_rgba(16,185,129,0.08)] dark:border-[#2E2E3A] dark:bg-[#161621]/25 sm:p-8 lg:p-10"
          style={getElementTextStyle(textStyles.projectIntroPanel)}
        >
          <SectionSurfaceBackground background={textStyles.projectIntroPanel?.background} />
          <div>
            <h1 data-preview-element="heading" className={`text-3xl font-bold leading-tight text-[#0F172A] dark:text-[#F5F3FF] sm:text-4xl lg:text-5xl ${getElementTextClass(textStyles.heading)}`} style={getElementTextStyle(textStyles.heading)}>
              {portfolio.site.projectsTitle}
            </h1>
            <p data-preview-element="intro" className={`mt-4 max-w-xl text-base text-[#334155] dark:text-[#D4D4D8] sm:text-lg ${getElementTextClass(textStyles.intro)}`} style={getElementTextStyle(textStyles.intro)}>
              {portfolio.site.projectsDescription}
            </p>
          </div>
          <div className="mt-8 flex justify-center lg:justify-start">
            <a
              data-preview-element="githubButton"
              href={portfolio.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#16A34A] px-7 py-3 text-base font-semibold text-white shadow-lg transition-colors hover:bg-[#15803D] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
            >
              {portfolio.site.githubButtonLabel}
            </a>
          </div>
          {selectedProject && (
            <div className="mt-8">
              <div className="flex h-[clamp(260px,38vh,420px)] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-[#16A34A] bg-white/70 dark:border-[#7C3AED] dark:bg-black/20">
                {selectedProject.bgVideo ? (
                  <video data-preview-element="projectVideo" data-preview-index={selectedIndex} src={selectedProject.bgVideo} autoPlay muted loop playsInline aria-hidden="true" className="h-full w-full object-contain" />
                ) : selectedProject.bgImage ? (
                  <img data-preview-element="projectImage" data-preview-index={selectedIndex} src={selectedProject.bgImage} alt={selectedProject.name} className="h-full w-full object-contain" />
                ) : (
                  <div data-preview-element="projectImage" data-preview-index={selectedIndex} role="img" aria-label={`${selectedProject.name} image placeholder`} className="project-image-placeholder h-full w-full" />
                )}
              </div>
              <div className="mt-6 space-y-4">
                <h2 data-preview-element="projectName" className={`text-2xl font-semibold text-[#0F172A] dark:text-[#F5F3FF] ${getElementTextClass(textStyles.projectName)}`} style={getElementTextStyle(textStyles.projectName)}>{selectedProject.name}</h2>
                <p data-preview-element="projectDescription" className={`text-base leading-relaxed text-[#334155] dark:text-[#D4D4D8] ${getElementTextClass(textStyles.projectDescription)}`} style={getElementTextStyle(textStyles.projectDescription)}>{selectedProject.description}</p>
                <a data-preview-element="projectLink" data-preview-index={selectedIndex} href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-[#16A34A] px-7 py-3 font-medium text-white shadow-lg transition-colors hover:bg-[#15803D] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]">
                  {portfolio.site.projectLinkLabel || "Visit Project"}
                </a>
              </div>
            </div>
          )}
        </div>

        <div
          data-preview-element="projectCardsPanel"
          role="region"
          aria-label="Project list"
          tabIndex={0}
          className="relative isolate flex w-full min-h-0 min-w-0 flex-col gap-5 overflow-y-auto overscroll-contain rounded-2xl bg-white/25 dark:bg-[#161621]/25 sm:gap-6 lg:pr-2"
          style={{ ...getElementTextStyle(textStyles.projectCardsPanel), height: introHeight ? `${introHeight}px` : undefined }}
        >
          <SectionSurfaceBackground background={textStyles.projectCardsPanel?.background} />
          {projects.map((project, index) => {
            const isSelected = selectedIndex === index;
            return (
              <article
                key={`${project.name}-${index}`}
                data-preview-element="projectCard"
                data-preview-index={index}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedIndex(index);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                className={`project-card shrink-0 cursor-pointer overflow-hidden rounded-2xl border transition-colors ${
                  isSelected
                    ? "border-[#16A34A] shadow-[0_10px_25px_rgba(22,163,74,0.18)] dark:border-[#7C3AED] dark:shadow-[0_0_25px_rgba(124,58,237,0.35)]"
                    : "border-[#D1FAE5] hover:shadow-[0_8px_20px_rgba(22,163,74,0.1)] dark:border-[#2E2E3A] dark:hover:shadow-[0_0_20px_rgba(124,58,237,0.25)]"
                } bg-white/35 dark:bg-[#161621]/35`}
                style={getElementTextStyle(textStyles.projectCard)}
              >
                <div className="relative flex h-60 w-full items-center justify-center bg-white/60 sm:h-64 lg:h-72 dark:bg-black/20">
                  {project.bgVideo ? (
                    <video data-preview-element="projectVideo" data-preview-index={index} src={project.bgVideo} autoPlay muted loop playsInline aria-hidden="true" className="h-full w-full object-contain" />
                  ) : project.bgImage ? (
                    <img data-preview-element="projectImage" data-preview-index={index} src={project.bgImage} alt={project.name} className="h-full w-full object-contain" />
                  ) : (
                    <div data-preview-element="projectImage" data-preview-index={index} role="img" aria-label={`${project.name} image placeholder`} className="project-image-placeholder h-full w-full" />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur-sm" aria-label={`Project ${index + 1} of ${projects.length}`}>
                    {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="space-y-3 bg-white/20 p-4 dark:bg-[#161621]/20 sm:space-y-4 sm:p-5 lg:p-6">
                  <h3 data-preview-element="projectName" data-preview-index={index} className={`min-w-0 break-words text-lg font-semibold leading-snug text-[#0F172A] [overflow-wrap:anywhere] dark:text-[#F5F3FF] sm:text-xl ${getElementTextClass(textStyles.projectName)}`} style={getElementTextStyle(textStyles.projectName)}>{project.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {(project.tags ?? []).map((tag, tagIndex) => (
                      <span key={`${tag}-${tagIndex}`} data-preview-element="projectTags" data-preview-index={index} data-preview-tag-index={tagIndex} className={`rounded-full px-3 py-1 text-xs font-medium sm:text-sm ${isSelected ? "bg-[#16A34A] text-white dark:bg-[#7C3AED]" : "bg-[#DCFCE7] text-[#166534] dark:bg-[#7C3AED]/20 dark:text-[#C4B5FD]"} ${getElementTextClass(textStyles.projectTags)}`} style={getElementTextStyle(textStyles.projectTags)}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p data-preview-element="projectDescription" data-preview-index={index} className={`min-w-0 break-words text-sm leading-relaxed text-[#334155] [overflow-wrap:anywhere] dark:text-[#D4D4D8] sm:text-[15px] ${getElementTextClass(textStyles.projectDescription)}`} style={getElementTextStyle(textStyles.projectDescription)}>{project.description}</p>
                  <a
                    data-preview-element="projectLink"
                    data-preview-index={index}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="inline-block rounded-full bg-[#16A34A] px-7 py-3 font-medium text-white shadow-lg transition-colors hover:bg-[#15803D] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
                  >
                    {portfolio.site.projectLinkLabel || "Visit Project"}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectArea;
