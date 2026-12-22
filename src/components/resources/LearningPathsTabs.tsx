"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRightIcon,
  BuildPillarIcon,
  GlobeIcon,
  SparkStarIcon,
} from "@/components/common/PremiumIcons";

type PathKey = "web" | "flutter" | "cloud-ai";

interface LearningPath {
  key: PathKey;
  label: string;
  dotColor: string;
  softBg: string;
  textColor: string;
  title: string;
  summary: string;
  steps: {
    title: string;
    note: string;
    href: string;
  }[];
  Icon: React.ComponentType<{ className?: string }>;
}

const LEARNING_PATHS: LearningPath[] = [
  {
    key: "web",
    label: "Web Dev",
    dotColor: "#4285F4",
    softBg: "bg-[#E8F0FE]",
    textColor: "text-[#1967D2]",
    title: "Build fast, accessible websites.",
    summary:
      "Start with solid HTML, CSS, and layout fundamentals before layering frameworks and backend hosting.",
    steps: [
      {
        title: "Web.dev Modern Web Fundamentals",
        note: "Responsive CSS, accessibility, and Core Web Vitals.",
        href: "https://web.dev/learn",
      },
      {
        title: "Material Design 3 Guidelines",
        note: "Colour roles, spacing, and readable type scales.",
        href: "https://m3.material.io/",
      },
      {
        title: "Firebase Build & Hosting",
        note: "Ship your first live site with auth or a simple database.",
        href: "https://firebase.google.com/docs",
      },
    ],
    Icon: GlobeIcon,
  },
  {
    key: "flutter",
    label: "Flutter & Mobile",
    dotColor: "#34A853",
    softBg: "bg-[#E6F4EA]",
    textColor: "text-[#137333]",
    title: "Ship your first cross-platform app.",
    summary:
      "Learn widget composition and Material 3 themes first, then connect data with Firebase when your UI feels right.",
    steps: [
      {
        title: "Flutter & Material 3 Docs",
        note: "Core widgets, layouts, and clean Material theming.",
        href: "https://docs.flutter.dev/ui/design/material",
      },
      {
        title: "Material Design 3 Tokens",
        note: "Make navigation, buttons, and dark mode feel native.",
        href: "https://m3.material.io/",
      },
      {
        title: "Firebase Docs",
        note: "Add login, Firestore sync, and quick testing builds.",
        href: "https://firebase.google.com/docs",
      },
    ],
    Icon: BuildPillarIcon,
  },
  {
    key: "cloud-ai",
    label: "Cloud & Gemini AI",
    dotColor: "#FBBC04",
    softBg: "bg-[#FEF7E0]",
    textColor: "text-[#B06000]",
    title: "Deploy backends and practical AI apps.",
    summary:
      "Move past local notebooks by wiring APIs, structured outputs, and serverless hosting you can share as a URL.",
    steps: [
      {
        title: "Gemini API Quickstarts",
        note: "Structured outputs, tool calling, and multimodal prompts.",
        href: "https://ai.google.dev/gemini-api/docs",
      },
      {
        title: "Google Cloud Skills Boost",
        note: "Hands-on labs for containers, Cloud Run, and basics.",
        href: "https://www.cloudskillsboost.google/",
      },
      {
        title: "Firebase Hosting & Functions",
        note: "Fastest path from prototype to a working demo link.",
        href: "https://firebase.google.com/docs",
      },
    ],
    Icon: SparkStarIcon,
  },
];

export function LearningPathsTabs() {
  const [activeKey, setActiveKey] = useState<PathKey>("web");
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const activeIndex = LEARNING_PATHS.findIndex((p) => p.key === activeKey);
  const activePath = LEARNING_PATHS[activeIndex];
  const Icon = activePath.Icon;

  const selectPath = (key: PathKey) => {
    const nextIndex = LEARNING_PATHS.findIndex((p) => p.key === key);
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveKey(key);
  };

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Starter learning roadmaps"
        className="inline-flex w-full flex-wrap gap-1.5 rounded-2xl border border-[#DADCE0] bg-white p-1.5 sm:w-auto"
      >
        {LEARNING_PATHS.map((path) => {
          const active = path.key === activeKey;
          return (
            <button
              key={path.key}
              role="tab"
              type="button"
              id={`learning-path-tab-${path.key}`}
              aria-selected={active}
              aria-controls={`learning-path-panel-${path.key}`}
              onClick={() => selectPath(path.key)}
              className={`press-feedback relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors sm:flex-none sm:px-5 ${
                active ? "text-white" : "text-[#5F6368] hover:text-[#202124]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="learning-path-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.12 }
                      : { type: "spring", duration: 0.28, bounce: 0.12 }
                  }
                  className="absolute inset-0 rounded-xl bg-[#202124]"
                  aria-hidden="true"
                />
              )}
              <span
                className="relative z-10 h-2 w-2 rounded-full"
                style={{ backgroundColor: path.dotColor }}
                aria-hidden="true"
              />
              <span className="relative z-10">{path.label}</span>
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-[#DADCE0] bg-white p-7 shadow-[0_8px_30px_-16px_rgba(32,33,36,0.08)] sm:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePath.key}
            role="tabpanel"
            id={`learning-path-panel-${activePath.key}`}
            aria-labelledby={`learning-path-tab-${activePath.key}`}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction * 12 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction * -12 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.14, ease: "easeOut" }
                : { duration: 0.22, ease: [0.23, 1, 0.32, 1] }
            }
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className="lg:col-span-5">
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${activePath.softBg} ${activePath.textColor}`}
              >
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
                {activePath.title}
              </h3>

              <p className="mt-3 max-w-lg text-base leading-relaxed text-[#5F6368]">
                {activePath.summary}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {activePath.steps.map((step, i) => (
                <a
                  key={step.title}
                  href={step.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-hover-lift group flex items-center justify-between gap-4 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4 hover:border-[#202124]/25 hover:bg-white sm:p-5"
                >
                  <div className="flex min-w-0 items-start gap-3.5">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${activePath.softBg} ${activePath.textColor}`}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-[#202124] sm:text-base">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#5F6368] sm:text-sm">
                        {step.note}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#5F6368] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1967D2]" />
                </a>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
