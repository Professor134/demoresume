import { useEffect } from "react";

export default function CinematicEffects() {
  useEffect(() => {
    let disposed = false;
    let media;

    const initialize = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);
      media = gsap.matchMedia();
      media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const hero = document.getElementById("home");
        const leftPanel = hero?.querySelector('[data-hero-split-panel="left"]');
        const rightPanel = hero?.querySelector('[data-hero-split-panel="right"]');

        if (hero && leftPanel && rightPanel) {
          gsap.to(leftPanel, {
            xPercent: -110,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top+=70",
              end: "bottom top+=70",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
          gsap.to(rightPanel, {
            xPercent: 110,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top+=70",
              end: "bottom top+=70",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }

        if (window.matchMedia("(pointer: coarse)").matches) return undefined;
        const targets = [...document.querySelectorAll(
          "#home [data-magnetic-character], #home [data-magnetic-target], #skills [data-magnetic-skill]"
        )].map((element) => ({
          element,
          moveX: gsap.quickTo(element, "x", { duration: 0.3, ease: "power3.out" }),
          moveY: gsap.quickTo(element, "y", { duration: 0.3, ease: "power3.out" }),
        }));
        const activeTargets = new Set();
        const resetTargets = () => {
          activeTargets.forEach((target) => {
            target.moveX(0);
            target.moveY(0);
            target.element.classList.remove("is-magnetic-active");
          });
          activeTargets.clear();
        };
        const handlePointerMove = (event) => {
          const nextTargets = new Set();
          const radius = 160;
          targets.forEach((target) => {
            const bounds = target.element.getBoundingClientRect();
            const deltaX = event.clientX - (bounds.left + bounds.width / 2);
            const deltaY = event.clientY - (bounds.top + bounds.height / 2);
            const distance = Math.hypot(deltaX, deltaY);
            if (distance >= radius) return;

            const strength = 20 * (1 - distance / radius);
            target.moveX(distance ? (deltaX / distance) * strength : 0);
            target.moveY(distance ? (deltaY / distance) * strength : 0);
            target.element.style.setProperty("--magnetic-ripple-x", `${event.clientX - bounds.left}px`);
            target.element.style.setProperty("--magnetic-ripple-y", `${event.clientY - bounds.top}px`);
            target.element.classList.add("is-magnetic-active");
            nextTargets.add(target);
          });
          activeTargets.forEach((target) => {
            if (!nextTargets.has(target)) {
              target.moveX(0);
              target.moveY(0);
              target.element.classList.remove("is-magnetic-active");
            }
          });
          activeTargets.clear();
          nextTargets.forEach((target) => activeTargets.add(target));
        };

        const handlePointerLeave = () => resetTargets();
        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        document.addEventListener("mouseleave", handlePointerLeave);
        window.addEventListener("blur", handlePointerLeave);

        return () => {
          window.removeEventListener("pointermove", handlePointerMove);
          document.removeEventListener("mouseleave", handlePointerLeave);
          window.removeEventListener("blur", handlePointerLeave);
          resetTargets();
          targets.forEach(({ element }) => gsap.killTweensOf(element));
        };
      });
    };

    initialize().catch((error) => {
      if (!disposed) console.error("Could not initialize the Hero split animation:", error);
    });

    return () => {
      disposed = true;
      media?.revert();
    };
  }, []);

  return null;
}
