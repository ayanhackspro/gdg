"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  LearnPillarIcon,
  MeetupIcon,
  ProjectStackIcon,
} from "@/components/common/PremiumIcons";
import { siteConfig } from "@/config/site";

type PathKey = "beginner" | "builder" | "helper";

interface JoinPath {
  key: PathKey;
  label: string;
  dotColor: string;
  softBg: string;
  textColor: string;
  title: string;
  summary: string;
  steps: string[];
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
  Icon: React.ComponentType<{ className?: string }>;
}

const JOIN_PATHS: JoinPath[] = [
  {
    key: "beginner",
    label: "I'm a beginner",
    dotColor: "#34A853",
    softBg: "bg-[#E6F4EA]",
    textColor: "text-[#137333]",
    title: "Start from zero. No pressure.",
    summary:
      "You don't need hackathon wins or strong GitHub history. Show up to one intro session and start from there.",
    steps: [
      "Join the chapter free on the official GDG page.",
      "Pick one starter guide on the Roadmaps page (Vibe Coding, Web, Flutter, or AI).",
      "Come to our next workshop and ask questions freely during setup.",
    ],
    ctaLabel: "Open roadmaps",
    ctaHref: "/roadmaps",
    Icon: LearnPillarIcon,
  },
  {
    key: "builder",
    label: "I build projects",
    dotColor: "#4285F4",
    softBg: "bg-[#E8F0FE]",
    textColor: "text-[#1967D2]",
    title: "Find teammates and ship together.",
    summary:
      "Already comfortable with code or design? Join buildathons, share rough prototypes, and meet people across batches.",
    steps: [
      "Sign up on GDG so you hear when hackathons and sprints open.",
      "Bring a side project to a meetup for honest feedback and debugging.",
      "Team up with other students to turn ideas into real GitHub repos.",
    ],
    ctaLabel: "Check events",
    ctaHref: "/events",
    Icon: ProjectStackIcon,
  },
  {
    key: "helper",
    label: "I want to help out",
    dotColor: "#FBBC04",
    softBg: "bg-[#FEF7E0]",
    textColor: "text-[#B06000]",
    title: "Share what you know on campus.",
    summary:
      "You don't need an official title to contribute. Help peers debug during labs, give a short talk, or reach out to an organiser.",
    steps: [
      "Join the official GDG chapter and follow Instagram/LinkedIn.",
      "Say hi to an organiser at a session or message the chapter page.",
      "Pitch a 15-minute talk or help run setup during our next workshop.",
    ],
    ctaLabel: "Join on GDG Portal",
    ctaHref: siteConfig.links.joinCommunityForm.url,
    external: true,
    Icon: MeetupIcon,
  },
];

export function JoinStepsTabs() {
  const [activeKey, setActiveKey] = useState<PathKey>("beginner");
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const activeIndex = JOIN_PATHS.findIndex((p) => p.key === activeKey);
  const activePath = JOIN_PATHS[activeIndex];
  const Icon = activePath.Icon;

  const selectPath = (key: PathKey) => {
    const nextIndex = JOIN_PATHS.findIndex((p) => p.key === key);
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveKey(key);
  };

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Choose how you want to start"
        className="inline-flex w-full flex-wrap gap-1.5 rounded-2xl border border-[#DADCE0] bg-white p-1.5 sm:w-auto"
      >
        {JOIN_PATHS.map((path) => {
          const active = path.key === activeKey;
          return (
            <button
              key={path.key}
              role="tab"
              type="button"
              id={`join-path-tab-${path.key}`}
              aria-selected={active}
              aria-controls={`join-path-panel-${path.key}`}
              onClick={() => selectPath(path.key)}
              className={`press-feedback relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors sm:flex-none sm:px-5 ${
                active ? "text-white" : "text-[#5F6368] hover:text-[#202124]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="join-path-pill"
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
            id={`join-path-panel-${activePath.key}`}
            aria-labelledby={`join-path-tab-${activePath.key}`}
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
            <div className="lg:col-span-6">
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

              {activePath.external ? (
                <a
                  href={activePath.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#4285F4] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1967D2]"
                >
                  <span>{activePath.ctaLabel}</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href={activePath.ctaHref}
                  className="press-feedback mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#4285F4] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1967D2]"
                >
                  <span>{activePath.ctaLabel}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              )}
            </div>

            <div className="rounded-2xl border border-[#DADCE0]/80 bg-[#F8F9FA] p-6 lg:col-span-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
                Next 3 steps
              </p>
              <ol className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#202124]">
                {activePath.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${activePath.softBg} ${activePath.textColor}`}
                    >
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
