"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon } from "@/components/common/PremiumIcons";
import { getGoogleColorStyles } from "@/lib/theme";
import type { RoadmapGuide } from "@/types";

interface RoadmapHeroMapProps {
  roadmaps: RoadmapGuide[];
}

export function RoadmapHeroMap({ roadmaps }: RoadmapHeroMapProps) {
  const [selectedSlug, setSelectedSlug] = useState(roadmaps[0]?.slug ?? "");
  const prefersReducedMotion = useReducedMotion();

  const active = roadmaps.find((r) => r.slug === selectedSlug) ?? roadmaps[0];
  if (!active) return null;

  const activeColors = getGoogleColorStyles(active.accentColor);

  return (
    <div className="mx-auto mt-10 max-w-5xl rounded-[2rem] border border-[#DADCE0] bg-white p-4 shadow-[0_18px_50px_-28px_rgba(32,33,36,0.18)] sm:mt-12 sm:p-6">
      {/* Track selector bar styled like a subway/route map */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DADCE0]/70 pb-4">
        <div
          role="tablist"
          aria-label="Preview a roadmap path"
          className="flex w-full flex-wrap gap-1.5 sm:w-auto"
        >
          {roadmaps.map((guide) => {
            const isSelected = guide.slug === active.slug;
            const c = getGoogleColorStyles(guide.accentColor);
            return (
              <button
                key={guide.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedSlug(guide.slug)}
                className={`press-feedback relative inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
                  isSelected
                    ? "text-white"
                    : "text-[#5F6368] hover:bg-[#F8F9FA] hover:text-[#202124]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hero-map-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.12 }
                        : { type: "spring", duration: 0.28, bounce: 0.12 }
                    }
                    className="absolute inset-0 rounded-full bg-[#202124]"
                    aria-hidden="true"
                  />
                )}
                <span
                  className="relative z-10 h-2 w-2 rounded-full"
                  style={{ backgroundColor: c.hex }}
                  aria-hidden="true"
                />
                <span className="relative z-10">{guide.shortTitle}</span>
              </button>
            );
          })}
        </div>

        <span className="hidden font-mono text-[11px] font-medium uppercase tracking-wider text-[#5F6368] md:inline">
          Interactive Path Preview
        </span>
      </div>

      {/* Connected node-flow diagram of the selected roadmap */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.slug}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.14 }
              : { duration: 0.22, ease: [0.23, 1, 0.32, 1] }
          }
          className="pt-5"
        >
          {/* Subway-style horizontal phase track */}
          <div className="relative">
            {/* Connector line on lg+ */}
            <div
              className="pointer-events-none absolute top-[22px] right-10 left-10 hidden h-[2px] lg:block"
              style={{
                background: `linear-gradient(90deg, ${activeColors.hex}40, ${activeColors.hex}, ${activeColors.hex}40)`,
              }}
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
              {active.phases.map((phase, idx) => (
                <Link
                  key={phase.number}
                  href={`/roadmaps/${active.slug}#phase-${phase.number}`}
                  className="card-hover-lift group relative flex flex-col justify-between rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-3.5 hover:border-[#202124]/25 hover:bg-white sm:p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white shadow-2xs"
                        style={{ backgroundColor: activeColors.hex }}
                      >
                        {phase.number}
                      </span>
                      <span className="font-mono text-[10px] font-medium text-[#5F6368]">
                        {phase.timeframe}
                      </span>
                    </div>
                    <p className="mt-3 font-display text-sm leading-snug font-bold text-[#202124] group-hover:text-[#1967D2]">
                      {phase.title}
                    </p>
                  </div>
                  <p className="mt-2 font-mono text-[10px] text-[#5F6368]">
                    {phase.learnItems.length} steps
                    {idx === active.phases.length - 1 ? " · Ship" : ""}
                  </p>
                </Link>
              ))}

              {/* Fill the 5th slot visually for 4-phase tracks with Starter Project */}
              {active.phases.length === 4 && (
                <Link
                  href={`/roadmaps/${active.slug}`}
                  className={`card-hover-lift group flex flex-col justify-between rounded-2xl border p-3.5 sm:p-4 ${activeColors.border} ${activeColors.bgSoft}/65 hover:bg-white`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full bg-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${activeColors.text}`}
                      >
                        Final Build
                      </span>
                    </div>
                    <p className="mt-3 font-display text-sm leading-snug font-bold text-[#202124] group-hover:text-[#1967D2]">
                      {active.starterProject.title}
                    </p>
                  </div>
                  <p className="mt-2 font-mono text-[10px] text-[#5F6368]">
                    {active.starterProject.deliverables.length} deliverables
                  </p>
                </Link>
              )}
            </div>
          </div>

          {/* Bottom Action Strip */}
          <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl bg-[#F8F9FA] px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
            <p className="text-sm text-[#5F6368]">
              <strong className="font-semibold text-[#202124]">
                {active.title}:
              </strong>{" "}
              {active.tagline}
            </p>
            <Link
              href={`/roadmaps/${active.slug}`}
              className={`press-feedback inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-white hover:opacity-90 sm:text-sm ${activeColors.bgSolid}`}
            >
              <span>Open full guide</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
