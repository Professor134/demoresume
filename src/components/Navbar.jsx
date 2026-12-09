import React, { useState, useEffect, useRef, useMemo } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { motion as Motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "../data/PortfolioContext";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";

const sections = ["home", "profile", "skills", "projects", "certificates", "contact", "footer"];

const Navbar = ({ onAdminOpen, preview = false }) => {
  const portfolio = usePortfolio();
  const visibleSections = useMemo(
    () => sections.filter((section) => portfolio.site.sectionVisibility?.[section] !== false),
    [portfolio.site.sectionVisibility]
  );
  const navAppearance = portfolio.site.sectionStyles.navbar;
  const navLinkStyle = navAppearance.elements.link;
  const [active, setActive] = useState(() => window.location.hash.slice(1) || "home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktop, setDesktop] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  const lastLogoTap = useRef(0);

  const playButtonSound = (event) => {
    if (!navAppearance?.buttonClickSound || !event.target.closest("button, a")) return;
    const sound = new Audio(navAppearance.buttonClickSound);
    sound.play().catch((error) => console.error("Could not play the navigation button sound:", error));
  };

  const navigateToSection = (event, section) => {
    if (preview) {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    setActive(section);
    setMenuOpen(false);
    window.history.pushState(null, "", `#${section}`);
    const scrollToTarget = () => {
      document.getElementById(section)?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    };
    if (menuOpen) {
      window.setTimeout(scrollToTarget, 400);
    } else {
      window.requestAnimationFrame(scrollToTarget);
    }
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const syncViewport = () => setDesktop(mediaQuery.matches);
    mediaQuery.addEventListener("change", syncViewport);
    return () => mediaQuery.removeEventListener("change", syncViewport);
  }, []);

  useEffect(() => {
    const handleHistoryNavigation = () => {
      const section = window.location.hash.slice(1);
      if (!section) return;

      setActive(section);
      window.requestAnimationFrame(() => {
        document.getElementById(section)?.scrollIntoView({
          block: "start",
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
      });
    };

    window.addEventListener("popstate", handleHistoryNavigation);
    return () => window.removeEventListener("popstate", handleHistoryNavigation);
  }, []);

  useEffect(() => {
    const targets = visibleSections
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!targets.length || preview) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
      if (current) setActive(current.target.id);
    }, { rootMargin: "-70px 0px -55% 0px", threshold: [0, 0.1, 0.35, 0.6] });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [preview, visibleSections]);

  return (
    <Motion.nav
      className="portfolio-navbar relative z-50 w-full border-b border-[#D1FAE5] bg-[#F9FEFB]/90 shadow-sm dark:border-[#2E2E3A] dark:bg-[#0B0B0F]/90"
      onClickCapture={preview ? undefined : playButtonSound}
      initial={{ opacity: 0, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div
        data-section-surface
        className={`portfolio-navbar-content flex h-[70px] w-full items-center justify-between px-4 sm:px-6 lg:px-8 ${getSectionSurfaceClassName(navAppearance)}`}
        style={{ ...getSectionSurfaceStyle(navAppearance), overflow: "visible" }}
      >
        <SectionSurfaceBackground background={portfolio.site.sectionBackgrounds.navbar} />

        <a
          data-preview-element="link"
          href={`#${visibleSections[0] || "home"}`}
          aria-label="Portfolio logo. Double-click to open admin sign-in."
          onClick={(event) => {
            navigateToSection(event, visibleSections[0] || "home");
          }}
          onDoubleClick={onAdminOpen}
          onTouchEnd={() => {
            const now = Date.now();
            if (now - lastLogoTap.current < 400) {
              onAdminOpen?.();
              lastLogoTap.current = 0;
            } else {
              lastLogoTap.current = now;
            }
          }}
          className="flex items-center border-0 bg-transparent p-0 no-underline"
        >
          {portfolio.site.logoLight || portfolio.site.logoDark ? (
            <Motion.img
              data-preview-element="logoImage"
              data-preview-field="logoLight"
              src={portfolio.site.logoLight || portfolio.site.logoDark}
              alt="Portfolio logo"
              className="w-12 h-12 block"
              whileHover={{ rotateY: 360 }}
              transition={{ duration: 1.5 }}
            />
          ) : (
            <Motion.span
              data-preview-element="logoImage"
              data-preview-field="logoLight"
              aria-label="Portfolio initials"
              className="portfolio-logo-placeholder grid h-12 w-12 place-items-center rounded-full border-2 border-[var(--portfolio-accent-light)] text-sm font-bold"
              whileHover={{ rotateY: 360 }}
              transition={{ duration: 1.5 }}
            >
              {portfolio.personal.name.split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "P"}
            </Motion.span>
          )}
        </a>

        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="portfolio-mobile-menu"
            className="text-2xl text-[#0F172A] dark:text-[#F5F3FF]"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        {/* Nav Items */}
        <AnimatePresence>
          {(menuOpen || desktop) && (
            <Motion.ul
              id="portfolio-mobile-menu"
              className="absolute left-0 top-[70px] z-10 flex max-h-[calc(100vh-70px)] w-full flex-col items-center gap-2 overflow-y-auto border-b bg-[#F9FEFB]/95 px-4 py-6 shadow-lg backdrop-blur-md dark:bg-[#0B0B0F]/95 lg:static lg:max-h-none lg:w-auto lg:flex-row lg:gap-4 lg:overflow-visible lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:shadow-none lg:backdrop-blur-none"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
            >
              {visibleSections.map((link, index) => (
                <Motion.li
                  key={link}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="w-full lg:w-auto"
                >
                  <a
                    data-preview-element="link"
                    data-preview-section={link}
                    href={`#${link}`}
                    aria-current={active === link ? "location" : undefined}
                    onClick={(event) => navigateToSection(event, link)}
                    className={`
                      block w-full lg:w-auto
                      px-5 py-2
                      rounded-full
                      text-[15px] font-medium
                      no-underline transition-colors duration-200
                      ${getElementTextClass(navLinkStyle)}
                      
                      ${
                        active === link
                          ? "bg-[#16A34A] dark:bg-[#7C3AED] text-white shadow-md"
                          : `
                            text-[#0F172A] dark:text-[#D4D4D8]
                            hover:bg-[#DCFCE7] 
                            dark:hover:bg-[#1E1E2A]
                          `
                      }
                    `}
                    style={getElementTextStyle(navLinkStyle)}
                  >
                    {portfolio.site.navLabels?.[link] || link.charAt(0).toUpperCase() + link.slice(1)}
                  </a>
                </Motion.li>
              ))}
            </Motion.ul>
          )}
        </AnimatePresence>
      </div>
    </Motion.nav>
  );
};

export default Navbar;
