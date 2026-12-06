import { motion } from "framer-motion";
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
          <motion.div
            title={`${skill.name} · ${skill.percent}%`}
            aria-label={`${skill.name}, ${skill.percent}%`}
            className="grid h-12 w-12 place-items-center rounded-2xl bg-transparent p-2 md:h-20 md:w-20"
            animate={{ y: [0, index % 2 ? 10 : -10, 0], rotate: [0, index % 2 ? -7 : 7, 0] }}
            transition={{ duration: 3 + (index % 4), delay: (index % 5) * 0.2, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: skill.size ? `${skill.size}px` : undefined,
              height: skill.size ? `${skill.size}px` : undefined,
              opacity: 1,
              background: "transparent",
              backgroundColor: "transparent",
              boxShadow: "none",
              backdropFilter: "none",
              border: "none",
              borderRadius: skill.borderRadius || undefined,
            }}
          >
            {skill.image && <img src={skill.image} alt={skill.name} className="h-full w-full object-contain" />}
          </motion.div>
        </div>
      ))}
    </div>
  );
};

export default SkillShowcase;
