"use client";

import React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial container that is always visible on SSR/initial render (never traps
 * content at opacity: 0) while supporting subtle motion transitions.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  ...rest
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.35,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ opacity: 1, transform: `translateY(0px)` }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface HeroEntranceProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function HeroEntrance({
  children,
  delay = 0,
  className = "",
}: HeroEntranceProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
