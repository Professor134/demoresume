import { useEffect, useRef, useState } from "react";

export default function VideoIntro({ onEnd, src, mobileSrc, soundEnabled = true }) {
  const videoRef = useRef(null);
  const [soundOn, setSoundOn] = useState(Boolean(soundEnabled));
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  const selectedSrc = isMobile && mobileSrc ? mobileSrc : src;
  const toggleSound = () => {
    const video = videoRef.current;
    const nextSoundOn = !soundOn;
    setSoundOn(nextSoundOn);
    if (!video) return;
    video.muted = !nextSoundOn;
    if (nextSoundOn) {
      video.play().catch((error) => console.error("Could not enable introduction video audio:", error));
    }
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateDevice = (event) => setIsMobile(event.matches);
    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener("change", updateDevice);
    return () => mediaQuery.removeEventListener("change", updateDevice);
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      const tryPlay = async () => {
        try {
          await video.play();
        } catch {
          if (soundOn) {
            video.muted = true;
            setSoundOn(false);
            try {
              await video.play();
            } catch (error) {
              console.error("Could not autoplay the introduction video:", error);
            }
          } else {
            console.error("The introduction video could not autoplay.");
          }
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
  }, [onEnd, selectedSrc, soundOn]);

  return (
    <div className="fixed inset-0 z-50 bg-[var(--bg-main)] flex items-center justify-center w-full h-[100dvh] overflow-hidden">

      {/* Video */}
      <video
        key={selectedSrc || "/media/videos/ayo.mp4"}
        ref={videoRef}
        className="w-full h-full object-cover"
        muted={!soundOn}
        autoPlay
        playsInline
        preload="auto"
      >
        <source src={selectedSrc || "/media/videos/ayo.mp4"} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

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
          hover:shadow-[0_0_20px_rgba(200,16,35,0.35)]
        "
      >
        Skip Intro
      </button>
      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundOn ? "Mute intro video audio" : "Enable intro video audio"}
        className="absolute bottom-6 left-6 rounded-full border border-white/40 bg-black/55 px-4 py-2 text-sm font-medium text-white shadow-lg backdrop-blur-md transition-colors hover:bg-black/75 sm:bottom-8 sm:left-8"
      >
        {soundOn ? "Mute sound" : "Enable sound"}
      </button>
    </div>
  );
}