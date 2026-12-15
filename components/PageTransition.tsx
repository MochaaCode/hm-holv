"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Animates each route entry and gently offsets the seasonal backdrop on scroll. */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) {
      root.style.setProperty("--parallax-offset", "0px");
      return;
    }

    let frame = 0;
    const updateParallax = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY * 0.075, 96);
        root.style.setProperty("--parallax-offset", `${offset.toFixed(1)}px`);
        frame = 0;
      });
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    updateParallax();

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) root.style.setProperty("--parallax-offset", "0px");
      else updateParallax();
    };
    reduceMotion.addEventListener("change", onMotionPreferenceChange);

    return () => {
      window.removeEventListener("scroll", updateParallax);
      reduceMotion.removeEventListener("change", onMotionPreferenceChange);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
