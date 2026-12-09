export function getSectionSurfaceStyle(appearance = {}) {
  const layout = appearance.layout ?? {};
  return {
    position: "relative",
    isolation: "isolate",
    overflow: "hidden",
    left: layout.x !== undefined ? `${layout.x}%` : undefined,
    top: layout.y !== undefined ? `${layout.y}%` : undefined,
    width: layout.width !== undefined ? `${layout.width}%` : undefined,
    minHeight: layout.height !== undefined ? `${layout.height}px` : undefined,
  };
}

export function getSectionSurfaceClassName() {
  return "";
}

export function SectionSurfaceBackground({ background, className = "", style = {} }) {
  if (background?.enabled === false) return null;
  const opacity = Math.min(1, Math.max(0, Number(background?.opacity ?? 0.24)));
  const backgroundClassName = `portfolio-section-surface-background ${className}`.trim();
  if (background?.type === "video" && background.video) {
    return (
      <video
        className={backgroundClassName}
        src={background.video}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        style={{ opacity, ...style }}
      />
    );
  }
  if (background?.video) {
    return (
      <video
        className={backgroundClassName}
        src={background.video}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        style={{ opacity, ...style }}
      />
    );
  }
  if (background?.image) {
    return (
      <div
        className={backgroundClassName}
        style={{
          backgroundImage: `url("${background.image.replace(/["\\\n\r]/g, "")}")`,
          opacity,
          ...style,
        }}
        aria-hidden="true"
      />
    );
  }
  return null;
}
