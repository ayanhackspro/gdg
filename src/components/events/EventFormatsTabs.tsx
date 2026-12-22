"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  HackathonIcon,
  MeetupIcon,
  TechTalkIcon,
  WorkshopIcon,
} from "@/components/common/PremiumIcons";

type FormatKey = "workshops" | "hackathons" | "talks" | "meetups";

interface EventFormat {
  key: FormatKey;
  label: string;
  dotColor: string;
  softBg: string;
  textColor: string;
  title: string;
  summary: string;
  bring: string;
  pace: string;
  highlights: string[];
  Icon: React.ComponentType<{ className?: string }>;
}

const EVENT_FORMATS: EventFormat[] = [
  {
    key: "workshops",
    label: "Workshops",
    dotColor: "#4285F4",
    softBg: "bg-[#E8F0FE]",
    textColor: "text-[#1967D2]",
    title: "Code along, step by step.",
    summary:
      "Hands-on sessions covering Web, Flutter, Cloud, and AI. Everyone writes code live instead of just watching slides.",
    bring: "Laptop + charger",
    pace: "Beginner friendly",
    highlights: [
      "Setup and starter code covered live.",
      "Organisers walk around to fix errors.",
      "Leave with something running locally.",
    ],
    Icon: WorkshopIcon,
  },
  {
    key: "hackathons",
    label: "Hackathons",
    dotColor: "#EA4335",
    softBg: "bg-[#FCE8E6]",
    textColor: "text-[#C5221F]",
    title: "Ship a working demo in a team.",
    summary:
      "Focused buildathons where student teams brainstorm a real problem, build a prototype, and show a live demo.",
    bring: "Laptop + team (or join one there)",
    pace: "Team sprint",
    highlights: [
      "Quick check-ins to keep scope realistic.",
      "Design and debugging help during the build.",
      "Short live demos instead of long decks.",
    ],
    Icon: HackathonIcon,
  },
  {
    key: "talks",
    label: "Tech Talks",
    dotColor: "#FBBC04",
    softBg: "bg-[#FEF7E0]",
    textColor: "text-[#B06000]",
    title: "Real lessons from people who built it.",
    summary:
      "Short, focused talks by seniors, alumni, and developers sharing what worked, what broke, and how real apps are put together.",
    bring: "Notebook or curiosity",
    pace: "All levels",
    highlights: [
      "Practical examples over textbook theory.",
      "Honest trade-offs and mistakes shared.",
      "Open Q&A at the end of every talk.",
    ],
    Icon: TechTalkIcon,
  },
  {
    key: "meetups",
    label: "Meetups",
    dotColor: "#34A853",
    softBg: "bg-[#E6F4EA]",
    textColor: "text-[#137333]",
    title: "Debug, chat, and meet other builders.",
    summary:
      "Relaxed campus meetups to swap feedback on side projects, fix tricky bugs together, and welcome first-years.",
    bring: "Optional: a project you're stuck on",
    pace: "Casual & open",
    highlights: [
      "Easy first session if you're new.",
      "Small-group feedback on portfolios and code.",
      "Meet teammates for future hackathons.",
    ],
    Icon: MeetupIcon,
  },
];

export function EventFormatsTabs() {
  const [activeKey, setActiveKey] = useState<FormatKey>("workshops");
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const activeIndex = EVENT_FORMATS.findIndex((f) => f.key === activeKey);
  const activeFormat = EVENT_FORMATS[activeIndex];
  const Icon = activeFormat.Icon;

  const selectFormat = (key: FormatKey) => {
    const nextIndex = EVENT_FORMATS.findIndex((f) => f.key === key);
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveKey(key);
  };

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Event formats"
        className="inline-flex w-full flex-wrap gap-1.5 rounded-2xl border border-[#DADCE0] bg-white p-1.5 sm:w-auto"
      >
        {EVENT_FORMATS.map((format) => {
          const active = format.key === activeKey;
          return (
            <button
              key={format.key}
              role="tab"
              type="button"
              id={`event-format-tab-${format.key}`}
              aria-selected={active}
              aria-controls={`event-format-panel-${format.key}`}
              onClick={() => selectFormat(format.key)}
              className={`press-feedback relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors sm:flex-none sm:px-5 ${
                active ? "text-white" : "text-[#5F6368] hover:text-[#202124]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="event-format-pill"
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
                style={{ backgroundColor: format.dotColor }}
                aria-hidden="true"
              />
              <span className="relative z-10">{format.label}</span>
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-[#DADCE0] bg-white p-7 shadow-[0_8px_30px_-16px_rgba(32,33,36,0.08)] sm:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeFormat.key}
            role="tabpanel"
            id={`event-format-panel-${activeFormat.key}`}
            aria-labelledby={`event-format-tab-${activeFormat.key}`}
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
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${activeFormat.softBg} ${activeFormat.textColor}`}
              >
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
                {activeFormat.title}
              </h3>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5F6368]">
                {activeFormat.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 font-mono text-xs">
                <span className="rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1.5 text-[#202124]">
                  Bring: {activeFormat.bring}
                </span>
                <span
                  className={`rounded-full px-3.5 py-1.5 font-semibold ${activeFormat.softBg} ${activeFormat.textColor}`}
                >
                  {activeFormat.pace}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-[#DADCE0]/80 bg-[#F8F9FA] p-6 lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
                What happens
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#202124]">
                {activeFormat.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: activeFormat.dotColor }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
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
