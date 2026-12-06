"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";

const LenisContext = createContext<Lenis | null>(null);

/**
 * Locks page scrolling while `active` is true (for modals and drawers).
 * Pauses Lenis as well, because Lenis drives the scroll itself and ignores `overflow: hidden`.
 */
export function useScrollLock(active: boolean) {
  const lenis = useContext(LenisContext);

  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [active, lenis]);
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const instance = reduceMotion
      ? null
      : new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          smoothWheel: true,
          autoRaf: true,
        });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Lenis needs the DOM, so it is created here and shared once ready
    setLenis(instance);

    // Intercept in-page hash links for fluid scrolling
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      e.preventDefault();
      if (href === "#") {
        if (instance) instance.scrollTo(0, { duration: 1.4, force: true });
        else window.scrollTo({ top: 0 });
        return;
      }

      const element = document.querySelector(href);
      if (element instanceof HTMLElement) {
        if (instance) instance.scrollTo(element, { offset: -40, duration: 1.4, force: true });
        else element.scrollIntoView();
        history.replaceState(null, "", href);
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      instance?.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
