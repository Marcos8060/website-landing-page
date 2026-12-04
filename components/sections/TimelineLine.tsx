"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Timeline container with a faint static hairline and a gold line that draws as you scroll.
 * Progress runs from when the timeline top reaches 75% of the viewport to when its bottom does,
 * matching the Stitch prototype. Reduced motion: the gold line is simply fully drawn.
 */
export function TimelineTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 75%"] });

  const line = "absolute top-0 bottom-0 left-4 w-px md:left-1/2 md:-translate-x-1/2";
  return (
    <div ref={ref} className="relative">
      <div className={`${line} bg-outline-variant/25`} aria-hidden="true" />
      <motion.div
        className={`${line} origin-top bg-secondary`}
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
