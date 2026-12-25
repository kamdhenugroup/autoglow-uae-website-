"use client";

import * as React from "react";
import { useEffect } from "react";

/** Eased wheel scrolling on computers. Phones and tablets keep their own scrolling, and never load this. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    let gone = false;
    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (gone) return;
      const lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
      });
      let id = requestAnimationFrame(function raf(time) {
        lenis.raf(time);
        id = requestAnimationFrame(raf);
      });
      stop = () => {
        cancelAnimationFrame(id);
        lenis.destroy();
      };
    };
    // the first turn of the wheel or move of the mouse
    addEventListener("pointermove", start, { once: true, passive: true });
    return () => {
      gone = true;
      removeEventListener("pointermove", start);
      stop();
    };
  }, []);

  return <>{children}</>;
}
