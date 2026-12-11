import { usePortfolio } from "../data/PortfolioContext";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";

function splitLegacyDetail(detail = "") {
  const [primary, ...secondary] = String(detail).split(/\s[-–—]\s/);
  return secondary.length ? [primary, secondary.join(" - ")] : [detail, ""];
}

function getEntryDuration(entry) {
  return entry.duration
    || entry.period
    || [entry.startDate, entry.endDate].filter(Boolean).join(" – ");
}

function getEntryStartYear(entry) {
  const date = [entry.startDate, entry.period, entry.duration, entry.endDate, entry.detail].filter(Boolean).join(" ");
  const year = date.match(/\b(?:19|20)\d{2}\b/);
  return year ? Number(year[0]) : Number.MAX_SAFE_INTEGER;
}

const Profile = () => {
  const { about, personal, site } = usePortfolio();
  const textStyles = site.sectionStyles.profile.elements;
  const groups = [
    { key: "education", title: about.educationTitle || "Education", entries: Array.isArray(about.education) ? about.education : [] },
    { key: "experience", title: about.experienceTitle || "Experience", entries: Array.isArray(about.experience) ? about.experience : [] },
  ];
  const timelineEntries = groups.flatMap(({ key, title, entries }) => entries.map((entry, index) => ({
    key,
    title,
    entry,
    index,
    year: getEntryStartYear(entry),
  }))).sort((left, right) => left.year - right.year || left.key.localeCompare(right.key) || left.index - right.index);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div
        data-preview-element="sectionSurface"
        data-section-surface
        className={`relative flex w-full flex-col gap-10 rounded-2xl border border-[#D1FAE5] bg-white/25 p-6 shadow-[0_10px_30px_rgba(16,185,129,0.08)] transition-colors dark:border-[#2E2E3A] dark:bg-[#161621]/25 sm:p-8 lg:p-12 ${getSectionSurfaceClassName(site.sectionStyles.profile)}`}
        style={getSectionSurfaceStyle(site.sectionStyles.profile)}
      >
        <SectionSurfaceBackground background={site.sectionBackgrounds.profile} />
        <div className="relative z-10 flex w-full flex-col items-center gap-8 md:flex-row md:items-center">
          <div
            data-preview-element="profileContentPanel"
            className="relative isolate flex min-w-0 flex-1 flex-col justify-center gap-6"
            style={getElementTextStyle(textStyles.profileContentPanel)}
          >
            <SectionSurfaceBackground background={textStyles.profileContentPanel?.background} />
            <h1
              data-preview-element="title"
              className={`text-3xl font-bold leading-tight text-[#0F172A] dark:text-[#F5F3FF] sm:text-4xl lg:text-[42px] ${getElementTextClass(textStyles.title)}`}
              style={getElementTextStyle(textStyles.title)}
            >
              {about.title}
            </h1>
            <div
              data-preview-element="heading"
              className={`text-2xl font-semibold text-[#0F172A] dark:text-[#F5F3FF] sm:text-3xl lg:text-[32px] ${getElementTextClass(textStyles.heading)}`}
              style={getElementTextStyle(textStyles.heading)}
            >
              {about.heading}
            </div>
            <p
              data-preview-element="description"
              className={`max-w-3xl text-base leading-relaxed text-[#334155] dark:text-[#D4D4D8] sm:text-lg ${getElementTextClass(textStyles.description)}`}
              style={getElementTextStyle(textStyles.description)}
            >
              {about.description}
            </p>
          </div>
          {about.portrait && (
            <figure
              data-preview-element="portrait"
              className="relative isolate aspect-square w-48 shrink-0 overflow-hidden rounded-2xl border border-white/60 shadow-[0_20px_50px_rgba(15,23,42,0.2)] sm:w-56 md:w-60"
              style={{ backgroundColor: about.portraitBackground || "transparent" }}
            >
              <img src={about.portrait} alt={`${personal.name} portrait`} className="h-full w-full object-cover" />
            </figure>
          )}
        </div>

        <div
          data-preview-element="profileDiaryPanel"
          className="relative isolate z-10 w-full min-w-0"
          style={getElementTextStyle(textStyles.profileDiaryPanel)}
        >
          <SectionSurfaceBackground background={textStyles.profileDiaryPanel?.background} />
          <div className="profile-timeline">
            {timelineEntries.length ? (
              <>
                <h3 className="profile-timeline-heading">Education &amp; Experience Timeline</h3>
                <div className="profile-timeline-scroll" role="region" aria-label="Education and experience timeline" tabIndex={0}>
                <div
                  className="profile-timeline-track"
                  style={{ "--timeline-columns": Math.max(timelineEntries.length, 1) }}
                >
                  <div className="profile-timeline-axis" aria-hidden="true" />
                  {timelineEntries.map(({ key, title, entry, index }, columnIndex) => {
                    const [legacyPrimary, legacySecondary] = splitLegacyDetail(entry.detail);
                    const heading = key === "education"
                      ? entry.course || legacyPrimary
                      : entry.role || legacyPrimary;
                    const organization = key === "education"
                      ? entry.institution || legacySecondary
                      : entry.company || legacySecondary;
                    const duration = getEntryDuration(entry);
                    const column = columnIndex + 1;
                    const isAbove = columnIndex % 2 === 0;
                    const cardRow = isAbove ? 1 : 3;

                    return (
                      <div className="profile-timeline-column" key={`${key}-${heading}-${index}`}>
                        <article
                          className={`profile-timeline-entry profile-timeline-entry-${key} ${isAbove ? "profile-timeline-entry-above" : "profile-timeline-entry-below"}`}
                          style={{ gridColumn: column, gridRow: cardRow }}
                        >
                          <span className="profile-timeline-kind" data-preview-element="timelineTitle" data-preview-field={key === "education" ? "educationTitle" : "experienceTitle"} style={getElementTextStyle(textStyles.timelineTitle)}>{title}</span>
                          <h4
                            data-preview-element="timelineDetail"
                            data-preview-collection={key}
                            data-preview-index={index}
                            className={getElementTextClass(textStyles.timelineDetail)}
                            style={getElementTextStyle(textStyles.timelineDetail)}
                          >
                            {heading}
                          </h4>
                          {organization && <p className="profile-timeline-institution">{organization}</p>}
                          {(duration || entry.location || entry.status || entry.score) && (
                            <div className="profile-timeline-meta">
                              {duration && (
                                <span
                                  data-preview-element="timelinePeriod"
                                  data-preview-collection={key}
                                  data-preview-index={index}
                                  className={getElementTextClass(textStyles.timelinePeriod)}
                                  style={getElementTextStyle(textStyles.timelinePeriod)}
                                >
                                  {duration}
                                </span>
                              )}
                              {entry.location && <span>{entry.location}</span>}
                              {entry.status && <span>{entry.status}</span>}
                              {entry.score && <span>{entry.score}</span>}
                            </div>
                          )}
                          {entry.description && <p className="profile-timeline-description">{entry.description}</p>}
                        </article>
                        <span
                          className={`profile-timeline-point profile-timeline-point-${key} profile-timeline-point-${isAbove ? "above" : "below"}`}
                          style={{ gridColumn: column, gridRow: 2 }}
                          aria-hidden="true"
                        >
                          {key === "education" ? <GraduationCap size={19} /> : <BriefcaseBusiness size={18} />}
                        </span>
                      </div>
                    );
                  })}
                </div>
                </div>
              </>
            ) : (
              <p className="profile-timeline-empty">Add education or experience details in the dashboard.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
