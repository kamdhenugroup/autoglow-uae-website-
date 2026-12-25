"use client";

import type { ReactNode } from "react";
import { LazyMotion } from "motion/react";

// The animation engine arrives after the page is usable; menus and dialogs work before it does.
const features = () => import("@/lib/motion-features").then((m) => m.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={features}>{children}</LazyMotion>;
}
