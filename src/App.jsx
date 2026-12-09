import React, { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./Hero/Hero";
import BgBlur from "./components/BgBlur";
import SkillShowcase from "./Skill/SkillShowcase";
import Profile from "./Profile/Profilee";
import Contact from "./components/Contact";
import VideoIntro from "./components/VideoIntro";
import Footer from "./Hero/Footer";
import ProjectArea from "./Projectpage/ProjectArea";
import CertificatesSection from "./Certificates/CertificatesSection";
import { PortfolioContext } from "./data/PortfolioContext";
import { defaultPortfolio, mergePortfolio } from "./data/portfolio";
import { getColorPalette, getPaletteContrastColor, getPaletteThemeVariables } from "./data/colorPalettes";
import PortfolioSection from "./components/PortfolioSection";
import CinematicEffects from "./components/CinematicEffects";

const PORTFOLIO_DRAFT_KEY = "portfolio-draft";
const PORTFOLIO_DRAFT_DATABASE = "portfolio-drafts";
const PORTFOLIO_DRAFT_STORE = "drafts";
const NAMED_DRAFT_PREFIX = "named:";
const AdminPortal = React.lazy(() => import("./admin/AdminPortal"));
const ResumePage = React.lazy(() => import("./Resume/ResumePage"));

function openPortfolioDraftDatabase() {
  if (!window.indexedDB) {
    return Promise.reject(new Error("This browser does not support persistent large drafts."));
  }

  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(PORTFOLIO_DRAFT_DATABASE, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(PORTFOLIO_DRAFT_STORE);
    };
    request.onerror = () => reject(request.error || new Error("Could not open browser draft storage."));
    request.onsuccess = () => {
      request.result.onversionchange = () => request.result.close();
      resolve(request.result);
    };
  });
}

async function readPortfolioDraft() {
  const database = await openPortfolioDraftDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(PORTFOLIO_DRAFT_STORE, "readonly");
    const request = transaction.objectStore(PORTFOLIO_DRAFT_STORE).get(PORTFOLIO_DRAFT_KEY);
    request.onsuccess = () => {
      database.close();
      resolve(request.result ?? null);
    };
    request.onerror = () => {
      database.close();
      reject(request.error || new Error("Could not read the saved portfolio draft."));
    };
  });
}

async function writePortfolioDraft(portfolio) {
  const database = await openPortfolioDraftDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(PORTFOLIO_DRAFT_STORE, "readwrite");
    transaction.objectStore(PORTFOLIO_DRAFT_STORE).put(portfolio, PORTFOLIO_DRAFT_KEY);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error("Could not save the portfolio draft."));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("Saving the portfolio draft was aborted."));
    };
  });
}

async function readNamedPortfolioDrafts() {
  const database = await openPortfolioDraftDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(PORTFOLIO_DRAFT_STORE, "readonly");
    const request = transaction.objectStore(PORTFOLIO_DRAFT_STORE).getAll();
    request.onsuccess = () => {
      database.close();
      resolve(request.result.filter((entry) => entry?.type === "named").sort((a, b) => b.updatedAt - a.updatedAt));
    };
    request.onerror = () => {
      database.close();
      reject(request.error || new Error("Could not read saved portfolio drafts."));
    };
  });
}

async function writeNamedPortfolioDraft(draft) {
  const database = await openPortfolioDraftDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(PORTFOLIO_DRAFT_STORE, "readwrite");
    transaction.objectStore(PORTFOLIO_DRAFT_STORE).put(draft, `${NAMED_DRAFT_PREFIX}${draft.id}`);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error("Could not save this named draft."));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("Saving this named draft was aborted."));
    };
  });
}

async function deleteNamedPortfolioDraft(id) {
  const database = await openPortfolioDraftDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(PORTFOLIO_DRAFT_STORE, "readwrite");
    transaction.objectStore(PORTFOLIO_DRAFT_STORE).delete(`${NAMED_DRAFT_PREFIX}${id}`);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error("Could not delete this named draft."));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("Deleting this named draft was aborted."));
    };
  });
}

function ScrollBackgroundVideo({ src, opacity, speed, scrollEnabled }) {
  const videoRef = React.useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (!scrollEnabled) {
      video.loop = true;
      video.play().catch((error) => console.error("Could not play the background video:", error));
      return () => video.pause();
    }
    let frame = 0;

    let targetTime = 0;
    const seekToScrollPosition = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) : 0;
      const playbackSpeed = Math.min(3, Math.max(0.25, Number(speed) || 1));
      targetTime = Math.pow(progress, 1 / playbackSpeed) * video.duration;
      if (video.seeking || Math.abs(video.currentTime - targetTime) < 0.025) return;
      video.currentTime = targetTime;
    };

    const syncToScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(seekToScrollPosition);
    };

    video.pause();
    video.addEventListener("loadedmetadata", syncToScroll);
    video.addEventListener("seeked", syncToScroll);
    window.addEventListener("scroll", syncToScroll, { passive: true });
    window.addEventListener("resize", syncToScroll);
    syncToScroll();
    return () => {
      cancelAnimationFrame(frame);
      video.removeEventListener("loadedmetadata", syncToScroll);
      video.removeEventListener("seeked", syncToScroll);
      window.removeEventListener("scroll", syncToScroll);
      window.removeEventListener("resize", syncToScroll);
    };
  }, [src, speed, scrollEnabled]);

  if (!src) return null;
  return (
    <video
      ref={videoRef}
      className="portfolio-scroll-video"
      src={src}
      muted
      playsInline
      preload="metadata"
      autoPlay={!scrollEnabled}
      loop={!scrollEnabled}
      aria-hidden="true"
      style={{ opacity: Math.min(1, Math.max(0, Number(opacity) || 0)) }}
    />
  );
}

function App() {
  const [portfolio, setPortfolio] = useState(defaultPortfolio);
  const backgroundMusicRef = useRef(null);
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : document.documentElement.classList.contains("dark");
  });
  const [showIntro, setShowIntro] = useState(
    () => defaultPortfolio.site.showIntro && sessionStorage.getItem("portfolio-intro-seen") !== "true"
  );
  const [adminOpen, setAdminOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(() => new URLSearchParams(window.location.search).get("page") === "resume");
  const [draftError, setDraftError] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [draftEnabled, setDraftEnabled] = useState(false);
  const musicSource = portfolio.site.backgroundMusic;
  const palette = getColorPalette(portfolio.site);
  const paletteVariables = getPaletteThemeVariables(palette);

  useEffect(() => {
    const portfolioIsDark = isDarkTheme && !resumeOpen;
    document.documentElement.classList.toggle("dark", portfolioIsDark);
    document.documentElement.classList.toggle("light", !portfolioIsDark);
    localStorage.setItem("theme", isDarkTheme ? "dark" : "light");
  }, [isDarkTheme, resumeOpen]);

  useEffect(() => {
    const audio = backgroundMusicRef.current;
    if (!audio || !musicSource || !hydrated || showIntro || adminOpen || resumeOpen) {
      audio?.pause();
      return undefined;
    }

    audio.volume = 0.3;
    const startMusic = () => {
      audio.play().catch((error) => {
        if (error.name !== "AbortError") console.info("Background music autoplay needs a browser gesture.", error);
      });
    };
    startMusic();
    window.addEventListener("pointerdown", startMusic, { once: true });
    window.addEventListener("keydown", startMusic, { once: true });
    return () => {
      window.removeEventListener("pointerdown", startMusic);
      window.removeEventListener("keydown", startMusic);
      audio.pause();
    };
  }, [adminOpen, hydrated, musicSource, resumeOpen, showIntro]);

  useEffect(() => {
    let active = true;
    const hydratePortfolio = async () => {
      let savedDraft = null;
      try {
        savedDraft = await readPortfolioDraft();
      } catch (error) {
        if (active) setDraftError(`Could not read the saved draft: ${error.message}`);
      }

      if (!active) return;
      if (savedDraft) {
        const nextPortfolio = mergePortfolio(savedDraft);
        setPortfolio(nextPortfolio);
        setShowIntro(Boolean(nextPortfolio.site.showIntro) && sessionStorage.getItem("portfolio-intro-seen") !== "true");
        setDraftEnabled(true);
        setHydrated(true);
        return;
      }

      try {
        const response = await fetch(`${import.meta.env.BASE_URL}portfolio.json`);
        if (!response.ok) throw new Error(`Content file returned ${response.status}`);
        const content = await response.json();
        if (active) {
          const nextPortfolio = mergePortfolio(content);
          setPortfolio(nextPortfolio);
          setShowIntro(Boolean(nextPortfolio.site.showIntro) && sessionStorage.getItem("portfolio-intro-seen") !== "true");
        }
      } catch (error) {
        if (active) setDraftError(`Could not load portfolio.json; showing built-in content. ${error.message}`);
      } finally {
        if (active) setHydrated(true);
      }
    };

    hydratePortfolio();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated || !draftEnabled) return undefined;
    let active = true;
    writePortfolioDraft(portfolio)
      .then(() => {
        localStorage.removeItem(PORTFOLIO_DRAFT_KEY);
        if (active) setDraftError("");
      })
      .catch((error) => {
        if (active) setDraftError(`This browser could not save the draft: ${error.message}`);
      });

    return () => {
      active = false;
    };
  }, [draftEnabled, hydrated, portfolio]);

  useEffect(() => {
    document.title = portfolio.site.title || defaultPortfolio.site.title;
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon && portfolio.site.logoLight) favicon.href = portfolio.site.logoLight;
  }, [portfolio.site.logoLight, portfolio.site.title]);

  useEffect(() => {
    if (!hydrated || showIntro || adminOpen || resumeOpen || !window.location.hash) return undefined;
    const sectionId = window.location.hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [adminOpen, hydrated, portfolio.site.sectionVisibility, resumeOpen, showIntro]);

  const handleVideoEnd = useCallback(() => {
    sessionStorage.setItem("portfolio-intro-seen", "true");
    setShowIntro(false);
  }, []);

  const handlePortfolioChange = (nextPortfolio) => {
    setDraftEnabled(true);
    setPortfolio(nextPortfolio);
  };
  const returnToPortfolio = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete("page");
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    setShowIntro(false);
    setResumeOpen(false);
  };
  const isSectionVisible = (section) => portfolio.site.sectionVisibility?.[section] !== false;
  const hasVisiblePortfolioSections = ["home", "profile", "skills", "projects", "certificates", "contact", "footer"]
    .some(isSectionVisible);

  return (
        <PortfolioContext.Provider value={portfolio}>
          <div
            className={`portfolio-shell relative w-full min-h-screen ${adminOpen ? "" : "bg-[var(--bg-main)] text-[var(--text-main)]"} transition-colors duration-500`}
            style={{
              ...paletteVariables,
              "--portfolio-font-family": portfolio.site.fontFamily || defaultPortfolio.site.fontFamily,
              "--resume-font-family": portfolio.site.resumeFontFamily || defaultPortfolio.site.resumeFontFamily,
              fontFamily: portfolio.site.fontFamily || defaultPortfolio.site.fontFamily,
              "--bg-main": isDarkTheme ? palette.base : palette.surface,
              "--text-main": getPaletteContrastColor(isDarkTheme ? palette.base : palette.surface),
              backgroundColor: adminOpen ? "#f5f7fb" : undefined,
            }}
          >
            {!adminOpen && !resumeOpen && !showIntro && <CinematicEffects />}
            {!adminOpen && (
              <>
                {!resumeOpen && (
                  <audio
                    ref={backgroundMusicRef}
                    src={musicSource || undefined}
                    loop
                    preload="auto"
                    aria-hidden="true"
                    className="sr-only"
                  />
                )}
                <ScrollBackgroundVideo
                  src={portfolio.site.backgroundEnabled && portfolio.site.backgroundType === "video" ? portfolio.site.backgroundVideo : ""}
                      opacity={(portfolio.site.backgroundOpacity ?? 18) / 100}
                  speed={portfolio.site.backgroundVideoSpeed}
                      scrollEnabled={portfolio.site.backgroundVideoScroll !== false}
                />
                    {portfolio.site.backgroundEnabled && portfolio.site.backgroundType === "image" && portfolio.site.backgroundImage && (
                      <div
                        className="portfolio-site-background"
                        style={{
                          backgroundImage: `url("${portfolio.site.backgroundImage}")`,
                          opacity: (portfolio.site.backgroundOpacity ?? 18) / 100,
                          backgroundPosition: portfolio.site.backgroundPosition || "center",
                          backgroundSize: portfolio.site.backgroundSize || "cover",
                        }}
                      />
                )}
              </>
            )}
            {adminOpen ? (
              <React.Suspense fallback={<div className="app-lazy-loading" role="status">Loading dashboard…</div>}>
                <AdminPortal
                  portfolio={portfolio}
                  onChange={handlePortfolioChange}
                  onClose={() => setAdminOpen(false)}
                  draftError={draftError}
                  hasLocalDraft={draftEnabled}
                  isDarkTheme={isDarkTheme}
                  onThemeChange={setIsDarkTheme}
                  listDrafts={readNamedPortfolioDrafts}
                  saveDraft={writeNamedPortfolioDraft}
                  deleteDraft={deleteNamedPortfolioDraft}
                />
              </React.Suspense>
            ) : resumeOpen ? (
              <React.Suspense fallback={<div className="app-lazy-loading" role="status">Loading resume…</div>}>
                <ResumePage onReturn={returnToPortfolio} />
              </React.Suspense>
            ) : showIntro && portfolio.site.showIntro ? (
              <VideoIntro onEnd={handleVideoEnd} src={portfolio.site.introVideo} mobileSrc={portfolio.site.introVideoMobile} />
            ) : (
              <>
                <BgBlur />
                <div className="sticky top-0 z-50 backdrop-blur-md bg-white/60 dark:bg-black/40 border-b border-[var(--border)] w-full">
                  <Navbar onAdminOpen={() => setAdminOpen(true)} />
                </div>
                <main className="relative z-10 w-full mx-auto px-0">
                  {isSectionVisible("home") && <PortfolioSection id="home" appearance={portfolio.site.sectionStyles.home} className="hero-section !m-0 !w-full"><Hero /></PortfolioSection>}
                  {isSectionVisible("profile") && <PortfolioSection id="profile" appearance={portfolio.site.sectionStyles.profile} className="py-8 md:py-10"><Profile /></PortfolioSection>}
                  {isSectionVisible("skills") && <PortfolioSection id="skills" appearance={portfolio.site.sectionStyles.skills} className="py-3 md:py-4"><SkillShowcase /></PortfolioSection>}
                  {isSectionVisible("projects") && <PortfolioSection id="projects" appearance={portfolio.site.sectionStyles.projects} className="py-8 md:py-10"><ProjectArea /></PortfolioSection>}
                  {isSectionVisible("certificates") && <PortfolioSection id="certificates" appearance={portfolio.site.sectionStyles.certificates} className="py-8 md:py-10"><CertificatesSection /></PortfolioSection>}
                  {isSectionVisible("contact") && <PortfolioSection id="contact" appearance={portfolio.site.sectionStyles.contact} className="py-8 md:py-10"><Contact /></PortfolioSection>}
                  {isSectionVisible("footer") && <PortfolioSection id="footer" appearance={portfolio.site.sectionStyles.footer} className="pt-8 pb-4"><Footer /></PortfolioSection>}
                </main>
                {!hasVisiblePortfolioSections && portfolio.site.backgroundVideo && portfolio.site.backgroundVideoScroll !== false && (
                  <div className="portfolio-video-scroll-runway" aria-hidden="true" />
                )}
              </>
            )}
          </div>
        </PortfolioContext.Provider>
  );
}

export default App;