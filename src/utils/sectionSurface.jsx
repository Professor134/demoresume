export function getSectionSurfaceStyle(appearance = {}) {
  const borderWidth = Number(appearance.borderWidth) || 0;
  const layout = appearance.layout ?? {};
  const style = {
    position: "relative",
    isolation: "isolate",
    overflow: "hidden",
    left: layout.x !== undefined ? `${layout.x}%` : undefined,
    top: layout.y !== undefined ? `${layout.y}%` : undefined,
    width: layout.width !== undefined ? `${layout.width}%` : undefined,
    minHeight: layout.height !== undefined ? `${layout.height}px` : undefined,
    backgroundColor: appearance.backgroundColor
      ? `color-mix(in srgb, ${appearance.backgroundColor} ${appearance.backgroundOpacity ?? 100}%, transparent)`
      : undefined,
    fontFamily: appearance.fontFamily || undefined,
    fontSize: appearance.fontSize ? `${appearance.fontSize}px` : undefined,
    border: borderWidth ? `${borderWidth}px solid ${appearance.borderColor || "currentColor"}` : undefined,
    borderRadius: appearance.borderRadius || undefined,
    "--section-button-color": appearance.buttonColor || undefined,
    "--section-button-text-color": appearance.buttonTextColor || undefined,
    "--section-button-image": appearance.buttonBackgroundImage ? `url("${appearance.buttonBackgroundImage}")` : undefined,
    "--section-button-radius": appearance.buttonBorderRadius || undefined,
    "--section-button-opacity": (appearance.buttonOpacity ?? 100) / 100,
  };
  return style;
}

export function getSectionSurfaceClassName(appearance = {}) {
  return [
    (appearance.buttonColor || appearance.buttonBackgroundImage || appearance.buttonBorderRadius || appearance.buttonOpacity !== 100)
      && "has-section-button-background",
    appearance.buttonTextColor && "has-section-button-text",
    appearance.buttonBackgroundImage && "has-section-button-image",
  ].filter(Boolean).join(" ");
}

export function SectionSurfaceBackground({ background }) {
  if (background?.video) {
    return (
      <video
        className="portfolio-section-surface-background"
        src={background.video}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        style={{ opacity: background.opacity ?? 0.24 }}
      />
    );
  }
  if (background?.image) {
    return (
      <div
        className="portfolio-section-surface-background"
        style={{
          backgroundImage: `url("${background.image.replace(/["\\\n\r]/g, "")}")`,
          opacity: background.opacity ?? 0.24,
        }}
        aria-hidden="true"
      />
    );
  }
  return null;
}
