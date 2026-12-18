import React from "react";
import type { GoogleColorToken } from "@/types";
import { getGoogleColorStyles } from "@/lib/theme";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  accent?: GoogleColorToken;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  accent = "blue",
  action,
  className = "",
}: SectionHeaderProps) {
  const colors = getGoogleColorStyles(accent);

  return (
    <div
      className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-3 py-1">
          <span className={`h-2 w-2 rounded-full ${colors.dot}`} aria-hidden="true" />
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
            {eyebrow}
          </span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
          {title}
        </h2>
        {description && (
          <p className="mt-3.5 text-base leading-relaxed text-[#5F6368] sm:text-lg">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
