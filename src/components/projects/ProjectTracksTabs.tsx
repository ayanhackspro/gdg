"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BuildPillarIcon,
  GlobeIcon,
  IdeaBulbIcon,
  ProjectStackIcon,
} from "@/components/common/PremiumIcons";

type TrackKey = "web" | "mobile" | "ai" | "campus";

interface BuildTrack {
  key: TrackKey;
  label: string;
  dotColor: string;
  softBg: string;
  textColor: string;
  title: string;
  summary: string;
  stack: string[];
  ideas: string[];
  Icon: React.ComponentType<{ className?: string }>;
}

const BUILD_TRACKS: BuildTrack[] = [
  {
    key: "web",
    label: "Web & Cloud",
    dotColor: "#4285F4",
    softBg: "bg-[#E8F0FE]",
    textColor: "text-[#1967D2]",
    title: "Fast web apps and APIs that stay live.",
    summary:
      "Full-stack sites, dashboards, and REST APIs hosted cleanly so anyone on campus can open and test them from a link.",
    stack: ["Next.js", "TypeScript", "Firebase", "Cloud Run"],
    ideas: [
      "Club event RSVP tracker or attendance sheet.",
      "Lightweight notes or past-paper index for batches.",
      "Personal portfolio or developer blog built from scratch.",
    ],
    Icon: GlobeIcon,
  },
  {
    key: "mobile",
    label: "Mobile & Flutter",
    dotColor: "#34A853",
    softBg: "bg-[#E6F4EA]",
    textColor: "text-[#137333]",
    title: "Cross-platform apps built for real phones.",
    summary:
      "Android and iOS apps styled with Material 3 components, focused on clean layouts and offline-friendly habits.",
    stack: ["Flutter", "Dart", "Material 3", "Firebase Auth"],
    ideas: [
      "Timetable widget or exam countdown app.",
      "Habit tracker or study timer built with friends.",
      "Event check-in scanner using simple QR codes.",
    ],
    Icon: BuildPillarIcon,
  },
  {
    key: "ai",
    label: "AI & ML",
    dotColor: "#EA4335",
    softBg: "bg-[#FCE8E6]",
    textColor: "text-[#C5221F]",
    title: "Practical AI tools that solve one clear job.",
    summary:
      "Small, useful apps wired to Gemini API or open models — skipping hype and keeping prompts, evals, and latency honest.",
    stack: ["Gemini API", "Python", "FastAPI", "Structured Outputs"],
    ideas: [
      "Study flashcard helper from messy class notes.",
      "Code explainer that walks through error logs step by step.",
      "Doc search tool scoped to a single PDF or syllabus.",
    ],
    Icon: IdeaBulbIcon,
  },
  {
    key: "campus",
    label: "Campus & Civic",
    dotColor: "#FBBC04",
    softBg: "bg-[#FEF7E0]",
    textColor: "text-[#B06000]",
    title: "Utilities people around Patna can actually use.",
    summary:
      "Tools built around real day-to-day problems on campus or around the city — simple UI, clear data, zero clutter.",
    stack: ["Maps", "PWA", "Open Data", "Supabase / Firestore"],
    ideas: [
      "Lost-and-found board for campus hostels and blocks.",
      "Local bus/route helper or study-spot directory.",
      "Simple issue tracker for student clubs and fests.",
    ],
    Icon: ProjectStackIcon,
  },
];

export function ProjectTracksTabs() {
  const [activeKey, setActiveKey] = useState<TrackKey>("web");
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const activeIndex = BUILD_TRACKS.findIndex((t) => t.key === activeKey);
  const activeTrack = BUILD_TRACKS[activeIndex];
  const Icon = activeTrack.Icon;

  const selectTrack = (key: TrackKey) => {
    const nextIndex = BUILD_TRACKS.findIndex((t) => t.key === key);
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveKey(key);
  };

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Project build tracks"
        className="inline-flex w-full flex-wrap gap-1.5 rounded-2xl border border-[#DADCE0] bg-white p-1.5 sm:w-auto"
      >
        {BUILD_TRACKS.map((track) => {
          const active = track.key === activeKey;
          return (
            <button
              key={track.key}
              role="tab"
              type="button"
              id={`project-track-tab-${track.key}`}
              aria-selected={active}
              aria-controls={`project-track-panel-${track.key}`}
              onClick={() => selectTrack(track.key)}
              className={`press-feedback relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors sm:flex-none sm:px-5 ${
                active ? "text-white" : "text-[#5F6368] hover:text-[#202124]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="project-track-pill"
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
                style={{ backgroundColor: track.dotColor }}
                aria-hidden="true"
              />
              <span className="relative z-10">{track.label}</span>
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-[#DADCE0] bg-white p-7 shadow-[0_8px_30px_-16px_rgba(32,33,36,0.08)] sm:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTrack.key}
            role="tabpanel"
            id={`project-track-panel-${activeTrack.key}`}
            aria-labelledby={`project-track-tab-${activeTrack.key}`}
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
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10"
          >
            <div className="lg:col-span-7">
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${activeTrack.softBg} ${activeTrack.textColor}`}
              >
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
                {activeTrack.title}
              </h3>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5F6368]">
                {activeTrack.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeTrack.stack.map((tool) => (
                  <span
                    key={tool}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold ${activeTrack.softBg} ${activeTrack.textColor}`}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#DADCE0]/80 bg-[#F8F9FA] p-6 lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
                Starter ideas to build
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#202124]">
                {activeTrack.ideas.map((idea) => (
                  <li key={idea} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: activeTrack.dotColor }}
                      aria-hidden="true"
                    />
                    <span>{idea}</span>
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
