import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import logo_l from "../assets/logo_l.png";
import logo_d from "../assets/logo_d.png";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "../data/PortfolioContext";
import { scrollToSection } from "../utils/scrollToSection";
import { useLenis } from "lenis/react";
import { getElementTextClass, getElementTextStyle } from "../utils/textStyles";
import { getSectionSurfaceClassName, getSectionSurfaceStyle, SectionSurfaceBackground } from "../utils/sectionSurface";

const sections = ["home", "profile", "skills", "projects", "certificates", "contact"];

const Navbar = ({ onAdminOpen, preview = false }) => {
  const portfolio = usePortfolio();
  const lenis = useLenis();
  const navAppearance = portfolio.site.sectionStyles.navbar;
  const navLinkStyle = navAppearance.elements.link;
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const lastLogoTap = useRef(0);

  const handleScroll = (id) => {
    const target = document.getElementById(id);
    if (lenis && target) lenis.scrollTo(target, { offset: -76, duration: 1.5 });
    else scrollToSection(id);
    setActive(id);
  };
  const playButtonSound = (event) => {
    if (!navAppearance?.buttonClickSound || !event.target.closest("button")) return;
    const sound = new Audio(navAppearance.buttonClickSound);
    sound.play().catch((error) => console.error("Could not play the navigation button sound:", error));
  };

  useEffect(() => {
    const handleScrollActive = () => {
      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (
          section &&
          window.scrollY >= section.offsetTop - 80 &&
          window.scrollY < section.offsetTop + section.offsetHeight - 80
        ) {
          setActive(id);
        }
      });
    };
    window.addEventListener("scroll", handleScrollActive);
    return () => window.removeEventListener("scroll", handleScrollActive);
  }, []);

  return (
    <motion.nav
      className={`portfolio-navbar ${preview ? "relative top-auto left-auto" : "fixed top-0 left-0"} ${navAppearance?.buttonColor || navAppearance?.buttonBackgroundImage || navAppearance?.buttonBorderRadius || navAppearance?.buttonOpacity !== 100 ? "has-section-button-background" : ""} ${navAppearance?.buttonTextColor ? "has-section-button-text" : ""} ${navAppearance?.buttonBackgroundImage ? "has-section-button-image" : ""} w-full z-50 bg-[#F9FEFB]/70 dark:bg-[#0B0B0F]/70 border-b border-[#D1FAE5] dark:border-[#2E2E3A] shadow-sm`}
      onClickCapture={preview ? undefined : playButtonSound}
      initial={{ opacity: 0, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div
        data-section-surface
        className={`portfolio-navbar-content
        max-w-[1200px] mx-auto
        flex justify-between items-center
        px-4 sm:px-6 lg:px-8
        h-[70px]
        ${getSectionSurfaceClassName(navAppearance)}
      `}
        style={{ ...getSectionSurfaceStyle(navAppearance), overflow: "visible" }}
      >
        <SectionSurfaceBackground background={portfolio.site.sectionBackgrounds.navbar} />

        {/* Logo */}
        <button
          data-preview-element="link"
          type="button"
          aria-label="Portfolio logo. Double-click to open admin sign-in."
          onClick={() => handleScroll("home")}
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
          className="cursor-pointer flex items-center border-0 bg-transparent p-0"
        >
          <motion.img
            data-preview-element="logoImage"
            data-preview-field="logoLight"
            src={portfolio.site.logoLight || logo_l}
            alt="Logo"
            className="w-12 h-12 block dark:hidden"
            whileHover={{ rotateY: 360 }}
            transition={{ duration: 1.5 }}
          />
          <motion.img
            data-preview-element="logoImage"
            data-preview-field="logoDark"
            src={portfolio.site.logoDark || logo_d}
            alt="Logo"
            className="w-12 h-12 hidden dark:block"
            whileHover={{ rotateY: 360 }}
            transition={{ duration: 1.5 }}
          />
        </button>

        {/* Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              text-[#0F172A] dark:text-[#F5F3FF]
              text-2xl
            "
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        {/* Nav Items */}
        <AnimatePresence>
          {(menuOpen || window.innerWidth >= 768) && (
            <motion.ul
              className="
                absolute md:static
                top-[70px] left-0
                w-full md:w-auto
                bg-[#F9FEFB]/85 dark:bg-[#0B0B0F]/85
                md:bg-transparent
                flex flex-col md:flex-row
                items-center
                gap-2 md:gap-6
                px-4 md:px-0
                py-6 md:py-0
                border-b md:border-0
                border-[#D1FAE5] dark:border-[#2E2E3A]
              "
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
            >
              {sections.map((link, index) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="w-full md:w-auto"
                >
                  <button
                    data-preview-element="link"
                    data-preview-section={link}
                    onClick={() => handleScroll(link)}
                    className={`
                      w-full md:w-auto
                      px-5 py-2
                      rounded-full
                      text-[15px] font-medium
                      transition-all duration-300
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
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
