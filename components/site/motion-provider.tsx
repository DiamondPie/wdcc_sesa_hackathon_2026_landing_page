"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Motion defaults to ignoring the OS reduced-motion setting. Opting in to
 * "user" makes every Motion animation on the page honour it, matching what
 * the CSS media query already does for keyframe animations.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
