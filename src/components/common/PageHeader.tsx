import React from "react";
import type { GoogleColorToken } from "@/types";
import { getGoogleColorStyles } from "@/lib/theme";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  accent?: GoogleColorToken;
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  accent = "blue",
  children,
}: PageHeaderProps) {
  const colors = getGoogleColorStyles(accent);

  return (
    <section className="relative overflow-hidden border-b border-[#DADCE0] bg-[#F8F9FA] py-14 sm:py-20">
      <div
        className="io-dot-grid pointer-events-none absolute top-0 right-0 hidden h-full w-1/3 opacity-45 md:block"
        aria-hidden="true"
      />
      <div className="container-editorial relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-3.5 py-1">
            <span className={`h-2 w-2 rounded-full ${colors.dot}`} aria-hidden="true" />
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
              {eyebrow}
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#202124] sm:text-5xl lg:leading-[1.08]">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5F6368] sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </section>
  );
}
