import React from "react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Lightweight section wrapper that renders content immediately with zero
 * SSR/client hydration mismatch (even when prefers-reduced-motion is enabled).
 */
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}

interface HeroEntranceProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function HeroEntrance({ children, className = "" }: HeroEntranceProps) {
  return <div className={className}>{children}</div>;
}
