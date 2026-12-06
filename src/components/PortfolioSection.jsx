export default function PortfolioSection({ id, appearance, className = "", children, playButtonSound = true }) {
  const handleButtonSound = (event) => {
    if (!playButtonSound || !appearance?.buttonClickSound || !event.target.closest("button")) return;
    const sound = new Audio(appearance.buttonClickSound);
    sound.play().catch((error) => console.error("Could not play the section button sound:", error));
  };

  return (
    <section
      id={id}
      className="portfolio-section"
      onClickCapture={handleButtonSound}
    >
      <div className={`portfolio-section-content ${className}`}>
        <div className="portfolio-section-foreground">{children}</div>
      </div>
    </section>
  );
}
