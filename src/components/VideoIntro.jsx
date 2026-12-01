import { useEffect, useRef, useState } from "react";

export default function VideoIntro({ onEnd, src, soundEnabled = false }) {
  const videoRef = useRef(null);
  const [soundOn, setSoundOn] = useState(Boolean(soundEnabled));

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      const tryPlay = async () => {
        try {
          await video.play();
        } catch (err) {
          console.error("Autoplay failed:", err);
        }
      };

      tryPlay();
      video.addEventListener("ended", onEnd);
    }

    return () => {
      if (video) {
        video.removeEventListener("ended", onEnd);
      }
    };
  }, [onEnd]);

  return (
    <div className="fixed inset-0 z-50 bg-[var(--bg-main)] flex items-center justify-center w-full h-[100dvh] overflow-hidden">

      {/* Video */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        muted={!soundOn}
        autoPlay
        playsInline
        preload="auto"
      >
        <source src={src || "/media/videos/ayo.mp4"} type="video/mp4" />

        <button
          type="button"
          onClick={async () => {
            const nextSoundOn = !soundOn;
            setSoundOn(nextSoundOn);
            if (!videoRef.current) return;
            videoRef.current.muted = !nextSoundOn;
            if (videoRef.current.paused) {
              try {
                await videoRef.current.play();
              } catch (error) {
                console.error("Could not play the intro video:", error);
              }
            }
          }}
          aria-pressed={soundOn}
          className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 rounded-full border border-white/30 bg-black/50 px-4 py-2 text-xs text-white backdrop-blur-md"
        >
          {soundOn ? "Mute intro" : "Enable intro sound"}
        </button>
        Your browser does not support the video tag.
      </video>

      {/* Subtle Overlay Tint for Theme Feel */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 via-transparent to-[var(--primary)]/10 pointer-events-none" />

      {/* Skip Button */}
      <button
        onClick={onEnd}
        aria-label="Skip intro video"
        className="
          absolute
          bottom-6 right-6
          sm:bottom-8 sm:right-8
          px-4 py-2
          sm:px-6 sm:py-3
          text-xs sm:text-sm
          font-medium
          rounded-full
          bg-[var(--card-bg)]
          text-[var(--text-main)]
          border border-[var(--border)]
          shadow-lg
          backdrop-blur-md
          transition-all duration-300
          hover:bg-[var(--primary)]
          hover:text-white
          hover:shadow-[0_0_20px_rgba(124,58,237,0.35)]
        "
      >
        Skip Intro
      </button>
    </div>
  );
}