"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  CompassIcon,
  LearningCircuitIcon,
  SparkStarIcon,
} from "@/components/common/PremiumIcons";

type TabKey = "mission" | "vision" | "format";

interface ChapterTab {
  key: TabKey;
  label: string;
  dotColor: string;
  softBg: string;
  accentText: string;
  title: string;
  body: string;
  points: string[];
  ctaLabel: string;
  ctaHref: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const CHAPTER_TABS: ChapterTab[] = [
  {
    key: "mission",
    label: "Mission",
    dotColor: "#4285F4",
    softBg: "bg-[#E8F0FE]",
    accentText: "text-[#1967D2]",
    title: "Turn tutorials into real code.",
    body: "Help students move from just watching tutorials to writing real code, working in teams, and building useful things for people around them.",
    points: [
      "Hands-on workshops where everyone writes code.",
      "Clear starter paths for first-years and beginners.",
      "Small team projects with proper Git workflows.",
    ],
    ctaLabel: "Check upcoming events",
    ctaHref: "/events",
    Icon: CompassIcon,
  },
  {
    key: "vision",
    label: "Vision",
    dotColor: "#34A853",
    softBg: "bg-[#E6F4EA]",
    accentText: "text-[#137333]",
    title: "A community that keeps getting stronger.",
    body: "Build a strong developer community at Amity University Patna where each batch leaves behind better notes, open projects, and mentors for the next one.",
    points: [
      "Reusable notes and resource lists for future semesters.",
      "Students teaching students across CSE, IT, BCA, and MCA.",
      "A welcoming space to try ideas early and ship them.",
    ],
    ctaLabel: "Explore resources",
    ctaHref: "/resources",
    Icon: SparkStarIcon,
  },
  {
    key: "format",
    label: "How we run",
    dotColor: "#EA4335",
    softBg: "bg-[#FCE8E6]",
    accentText: "text-[#C5221F]",
    title: "Simple, practical, and student-run.",
    body: "No long slide decks or gatekeeping. We mix workshops, short talks, open meetups, and focused buildathons so you can join at whatever level you're at.",
    points: [
      "Workshops for Web, Flutter, Cloud, and AI basics.",
      "Peer meetups for debugging, Q&A, and project feedback.",
      "Free chapter membership via the official GDG page.",
    ],
    ctaLabel: "Join the chapter",
    ctaHref: "/join",
    Icon: LearningCircuitIcon,
  },
];

export function AboutChapterTabs() {
  const [activeKey, setActiveKey] = useState<TabKey>("mission");
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const activeIndex = CHAPTER_TABS.findIndex((t) => t.key === activeKey);
  const activeTab = CHAPTER_TABS[activeIndex];
  const Icon = activeTab.Icon;

  const selectTab = (key: TabKey) => {
    const nextIndex = CHAPTER_TABS.findIndex((t) => t.key === key);
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveKey(key);
  };

  return (
    <div className="space-y-6">
      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label="Mission, vision, and chapter format"
        className="inline-flex w-full flex-wrap gap-1.5 rounded-2xl border border-[#DADCE0] bg-white p-1.5 sm:w-auto"
      >
        {CHAPTER_TABS.map((tab) => {
          const active = tab.key === activeKey;
          return (
            <button
              key={tab.key}
              role="tab"
              type="button"
              id={`about-tab-${tab.key}`}
              aria-selected={active}
              aria-controls={`about-panel-${tab.key}`}
              onClick={() => selectTab(tab.key)}
              className={`press-feedback relative flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors sm:flex-none ${
                active ? "text-white" : "text-[#5F6368] hover:text-[#202124]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="about-chapter-tab"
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
                style={{ backgroundColor: tab.dotColor }}
                aria-hidden="true"
              />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Panel */}
      <div className="overflow-hidden rounded-[2rem] border border-[#DADCE0] bg-white p-7 shadow-[0_8px_30px_-16px_rgba(32,33,36,0.08)] sm:p-10 lg:p-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab.key}
            role="tabpanel"
            id={`about-panel-${activeTab.key}`}
            aria-labelledby={`about-tab-${activeTab.key}`}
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
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${activeTab.softBg} ${activeTab.accentText}`}
              >
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl lg:text-[2.1rem] lg:leading-[1.15]">
                {activeTab.title}
              </h3>

              <p className="mt-3.5 max-w-xl text-base leading-relaxed text-[#5F6368] sm:text-lg">
                {activeTab.body}
              </p>

              <Link
                href={activeTab.ctaHref}
                className="press-feedback mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#4285F4] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1967D2]"
              >
                <span>{activeTab.ctaLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            {/* Right Key Points */}
            <div className="rounded-2xl border border-[#DADCE0]/80 bg-[#F8F9FA] p-6 lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
                In practice
              </p>
              <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#202124]">
                {activeTab.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: activeTab.dotColor }}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
