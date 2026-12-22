"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon } from "@/components/common/PremiumIcons";
import { getGoogleColorStyles } from "@/lib/theme";
import type { RoadmapGuide } from "@/types";

type GoalId = "ai-apps" | "servers" | "search" | "websites" | "mobile";
type LevelId = "new" | "some" | "shipping";

const GOALS: { id: GoalId; label: string; dot: string }[] = [
  { id: "ai-apps", label: "Build fast with AI", dot: "#4285F4" },
  { id: "servers", label: "Linux, cloud & deploys", dot: "#EA4335" },
  { id: "search", label: "Rank sites on Google", dot: "#FBBC04" },
  { id: "websites", label: "Web apps & APIs", dot: "#34A853" },
  { id: "mobile", label: "Android / Flutter apps", dot: "#4285F4" },
];

const LEVELS: { id: LevelId; label: string }[] = [
  { id: "new", label: "Starting from zero" },
  { id: "some", label: "Know basic code" },
  { id: "shipping", label: "Already shipping" },
];

function getRecommendation(goal: GoalId, level: LevelId): {
  primary: string;
  secondary: string;
  reason: string;
} {
  if (goal === "ai-apps") {
    return level === "new"
      ? {
          primary: "full-stack-web",
          secondary: "professional-vibe-coding",
          reason:
            "Build basic HTML/JS/Git comfort first so AI tools speed you up instead of confusing you.",
        }
      : {
          primary: "professional-vibe-coding",
          secondary: "applied-ai",
          reason:
            "Start with clean AI-assisted workflow habits, then wire Gemini API features into real apps.",
        };
  }
  if (goal === "servers") {
    return level === "new"
      ? {
          primary: "devops",
          secondary: "full-stack-web",
          reason:
            "Take Phases 01–02 of DevOps first (Linux + DNS), and pair it with a tiny web app you can host yourself.",
        }
      : {
          primary: "devops",
          secondary: "professional-vibe-coding",
          reason:
            "Go straight into Docker, GitHub Actions CI/CD, HTTPS, and uptime monitoring on one real project.",
        };
  }
  if (goal === "search") {
    return level === "new"
      ? {
          primary: "seo",
          secondary: "full-stack-web",
          reason:
            "Learn crawling, metadata, and search intent first—knowing basic HTML makes technical fixes much easier.",
        }
      : {
          primary: "seo",
          secondary: "devops",
          reason:
            "Fix Core Web Vitals, Search Console indexing, and structured data across your live sites.",
        };
  }
  if (goal === "mobile") {
    return {
      primary: "flutter-android",
      secondary: level === "shipping" ? "applied-ai" : "professional-vibe-coding",
      reason:
        level === "shipping"
          ? "Ship a Material 3 Flutter app and layer in Gemini API features with clean server boundaries."
          : "Start with Dart layouts and Material 3 themes, then test an APK directly on your phone.",
    };
  }
  return {
    primary: "full-stack-web",
    secondary: level === "shipping" ? "seo" : "professional-vibe-coding",
    reason:
      level === "shipping"
        ? "Round out your live web apps with Search Console, fast Core Web Vitals, and clean metadata."
        : "Master HTML/CSS, TypeScript, and Next.js App Router before adding AI editors to move faster.",
  };
}

interface RoadmapFinderProps {
  roadmaps: RoadmapGuide[];
}

export function RoadmapFinder({ roadmaps }: RoadmapFinderProps) {
  const [goal, setGoal] = useState<GoalId>("ai-apps");
  const [level, setLevel] = useState<LevelId>("some");
  const prefersReducedMotion = useReducedMotion();

  const rec = getRecommendation(goal, level);
  const primary = roadmaps.find((r) => r.slug === rec.primary);
  const secondary = roadmaps.find((r) => r.slug === rec.secondary);

  if (!primary || !secondary) return null;
  const primaryColors = getGoogleColorStyles(primary.accentColor);
  const secondaryColors = getGoogleColorStyles(secondary.accentColor);

  return (
    <div className="overflow-hidden rounded-[2rem] border border-[#DADCE0] bg-white shadow-[0_12px_40px_-24px_rgba(32,33,36,0.12)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Inputs */}
        <div className="space-y-6 p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-[#DADCE0]">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
              1 · What do you want to work on?
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {GOALS.map((item) => {
                const active = goal === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGoal(item.id)}
                    aria-pressed={active}
                    className={`press-feedback inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold sm:text-sm ${
                      active
                        ? "border-[#202124] bg-[#202124] text-white"
                        : "border-[#DADCE0] bg-[#F8F9FA] text-[#202124] hover:border-[#202124]/30 hover:bg-white"
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.dot }}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#DADCE0]/70 pt-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
              2 · Where are you right now?
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {LEVELS.map((item) => {
                const active = level === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLevel(item.id)}
                    aria-pressed={active}
                    className={`press-feedback rounded-full border px-4 py-2 text-xs font-semibold sm:text-sm ${
                      active
                        ? "border-[#4285F4] bg-[#E8F0FE] text-[#1967D2]"
                        : "border-[#DADCE0] bg-[#F8F9FA] text-[#5F6368] hover:border-[#202124]/30 hover:text-[#202124]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Recommendation */}
        <div className="flex flex-col justify-between border-t border-[#DADCE0] bg-[#F8F9FA] p-6 sm:p-8 lg:col-span-5 lg:border-t-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${goal}-${level}`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.12 }
                  : { duration: 0.18, ease: [0.23, 1, 0.32, 1] }
              }
              className="flex h-full flex-col justify-between gap-6"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
                  Recommended start
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${primaryColors.bgSoft} ${primaryColors.text}`}
                  >
                    {primary.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#5F6368]">
                    {primary.phases.length} phases
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#202124]">
                  {primary.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                  {rec.reason}
                </p>
              </div>

              <div className="space-y-3">
                <Link
                  href={`/roadmaps/${primary.slug}`}
                  className={`press-feedback inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 ${primaryColors.bgSolid}`}
                >
                  <span>Start {primary.shortTitle}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>

                <Link
                  href={`/roadmaps/${secondary.slug}`}
                  className="press-feedback flex items-center justify-between gap-2 rounded-2xl border border-[#DADCE0] bg-white px-4 py-3 text-xs font-semibold text-[#202124] hover:border-[#202124]/25"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: secondaryColors.hex }}
                      aria-hidden="true"
                    />
                    <span>Pair next with {secondary.title}</span>
                  </span>
                  <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#5F6368]" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
