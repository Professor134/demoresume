function SectionBackground({ background }) {
  if (!background?.image && !background?.video) return null;
  const opacity = Math.min(0.85, Math.max(0, Number(background.opacity) || 0));
  return (
    <div className="portfolio-section-background" style={{ opacity }} aria-hidden="true">
      {background.video ? (
        <video src={background.video} autoPlay muted loop playsInline />
      ) : (
        <div style={{ backgroundImage: `url("${background.image}")` }} />
      )}
    </div>
  );
}

export default function PortfolioSection({ id, background, appearance, className = "", children, playButtonSound = true }) {
  const sectionStyle = {
    position: "relative",
    backgroundColor: appearance?.backgroundColor
      ? `color-mix(in srgb, ${appearance.backgroundColor} ${appearance.backgroundOpacity ?? 100}%, transparent)`
      : undefined,
    color: appearance?.textColor || undefined,
    fontFamily: appearance?.fontFamily || undefined,
    fontSize: appearance?.fontSize ? `${appearance.fontSize}px` : undefined,
    border: appearance?.borderWidth ? `${appearance.borderWidth}px solid ${appearance.borderColor || "currentColor"}` : undefined,
    borderRadius: appearance?.borderRadius || undefined,
    "--section-text-color": appearance?.textColor || undefined,
    "--section-button-color": appearance?.buttonColor || undefined,
    "--section-button-text-color": appearance?.buttonTextColor || undefined,
    "--section-button-image": appearance?.buttonBackgroundImage ? `url("${appearance.buttonBackgroundImage}")` : undefined,
    "--section-button-radius": appearance?.buttonBorderRadius || undefined,
    "--section-button-opacity": (appearance?.buttonOpacity ?? 100) / 100,
  };
  const hasAppearance = Boolean(appearance && Object.entries(appearance).some(([key, value]) => key !== "elements" && Boolean(value)));
  const hasButtonBackground = Boolean(
    appearance?.buttonColor
    || appearance?.buttonBackgroundImage
    || appearance?.buttonBorderRadius
    || appearance?.buttonOpacity !== 100
  );
  const handleButtonSound = (event) => {
    if (!playButtonSound || !appearance?.buttonClickSound || !event.target.closest("button")) return;
    const sound = new Audio(appearance.buttonClickSound);
    sound.play().catch((error) => console.error("Could not play the section button sound:", error));
  };

  return (
    <section
      id={id}
      className={`portfolio-section ${hasAppearance ? "has-section-appearance" : ""} ${appearance?.textColor ? "has-section-text-color" : ""} ${hasButtonBackground ? "has-section-button-background" : ""} ${appearance?.buttonTextColor ? "has-section-button-text" : ""} ${appearance?.buttonBackgroundImage ? "has-section-button-image" : ""} ${className}`}
      style={sectionStyle}
      onClickCapture={handleButtonSound}
    >
      <SectionBackground background={background} />
      <div className="portfolio-section-content">{children}</div>
    </section>
  );
}
