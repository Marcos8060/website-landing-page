"use client";

import { motion, useScroll } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Timeline container with a faint static hairline and a gold line that draws as you scroll.
 * Progress runs from when the timeline top reaches 75% of the viewport to when its bottom does,
 * matching the Stitch prototype. Reduced motion: the gold line is simply fully drawn. This is done in CSS
 * (transform-none overrides the inline scale) so server and client markup match and hydration stays clean.
 */
export function TimelineTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 75%"] });

  const line = "absolute top-0 bottom-0 left-4 w-px md:left-1/2 md:-translate-x-1/2";
  return (
    <div ref={ref} className="relative">
      <div className={`${line} bg-outline-variant/25`} aria-hidden="true" />
      <motion.div
        className={`${line} origin-top bg-secondary motion-reduce:transform-none!`}
        style={{ scaleY: scrollYProgress }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
