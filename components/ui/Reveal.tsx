"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
  id?: string;
  delay?: number;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Editorial fade-up on first scroll into view.
 * With prefers-reduced-motion, `[data-reveal]` is forced visible in globals.css.
 */
export function Reveal({ children, className, as = "div", id, delay = 0 }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      id={id}
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}
