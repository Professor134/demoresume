import PcRive from "pc-rive";
import { usePortfolio } from "../data/PortfolioContext";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";

const SkillShowcase = () => {
  const { skills, site } = usePortfolio();

  return (
    <div
      data-preview-element="sectionSurface"
      data-section-surface
      className={`skill-showcase w-full rounded-2xl relative flex items-center justify-center bg-transparent overflow-hidden ${getSectionSurfaceClassName(site.sectionStyles.skills)}`}
      style={getSectionSurfaceStyle(site.sectionStyles.skills)}
    >
      <SectionSurfaceBackground background={site.sectionBackgrounds.skills} />
      <div data-preview-element="skillRive" className="absolute inset-0">
        <PcRive
          src={site.skillRive}
          stateMachines={site.skillRiveStateMachine}
          autoplay={true}
          className="w-full h-full object-contain"
        />
      </div>
      {skills.map((skill, index) => (
        <div
          key={`${skill.name}-${index}`}
          data-preview-element={`skill-${index}`}
          className="absolute"
          style={{ left: `${skill.x}%`, top: `${skill.y}%`, transform: "translate(-50%, -50%)" }}
        >
          <div
            data-magnetic-skill
            title={`${skill.name} · ${skill.percent}%`}
            aria-label={`${skill.name}, ${skill.percent}%`}
            className={`skill-badge magnetic-ripple-target ${skill.image ? "grid h-12 w-12 place-items-center rounded-2xl p-2 md:h-20 md:w-20" : "skill-image-placeholder grid h-12 w-12 place-items-center rounded-2xl p-1 text-center text-[10px] font-semibold md:h-20 md:w-20 md:text-xs"}`}
            style={{
              width: skill.size ? `${skill.size}px` : undefined,
              height: skill.size ? `${skill.size}px` : undefined,
              opacity: Number.isFinite(Number(skill.opacity)) ? Math.min(1, Math.max(0, Number(skill.opacity) / 100)) : 1,
            }}
          >
            {skill.image ? (
              <img data-preview-element="skillImage" data-preview-index={index} src={skill.image} alt={skill.name} className="h-full w-full object-contain" />
            ) : <span>{skill.name}</span>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkillShowcase;
