"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronRightIcon,
  IdeaBulbIcon,
  MentorshipIcon,
  ProjectStackIcon,
  ShieldCheckIcon,
} from "@/components/common/PremiumIcons";

const VALUES = [
  {
    number: "01",
    title: "Curiosity over credentials",
    short: "We care about what you want to learn next, not what badges you already have.",
    example:
      "First-year students with zero GitHub repos are just as welcome at workshops and build sprints as final-year developers.",
    dot: "#FBBC04",
    softBg: "bg-[#FEF7E0]",
    textColor: "text-[#B06000]",
    Icon: IdeaBulbIcon,
  },
  {
    number: "02",
    title: "Help each other out",
    short: "Seniors and peers help unblock bugs through pair debugging and open Q&A.",
    example:
      "When someone hits a setup or layout bug in a workshop, we fix it together right there instead of telling them to figure it out at home.",
    dot: "#4285F4",
    softBg: "bg-[#E8F0FE]",
    textColor: "text-[#1967D2]",
    Icon: MentorshipIcon,
  },
  {
    number: "03",
    title: "Build in public",
    short: "Sharing rough prototypes, mistakes, and trade-offs helps everyone learn faster.",
    example:
      "Short demos don't have to be polished startups—showing a working half-finished tool and what broke teaches more than a slide deck.",
    dot: "#34A853",
    softBg: "bg-[#E6F4EA]",
    textColor: "text-[#137333]",
    Icon: ProjectStackIcon,
  },
  {
    number: "04",
    title: "Respectful spaces",
    short: "Every workshop, meetup, and group chat stays welcoming for everyone.",
    example:
      "No laughing at beginner questions, no gatekeeping languages or tools, and clear credit when collaborating on projects.",
    dot: "#EA4335",
    softBg: "bg-[#FCE8E6]",
    textColor: "text-[#C5221F]",
    Icon: ShieldCheckIcon,
  },
];

export function AboutValuesList() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="divide-y divide-[#DADCE0] overflow-hidden rounded-3xl border border-[#DADCE0] bg-white">
      {VALUES.map((val, index) => {
        const isOpen = openIndex === index;
        const Icon = val.Icon;

        return (
          <div key={val.number} className="transition-colors hover:bg-[#F8F9FA]/60">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              aria-controls={`about-value-panel-${val.number}`}
              className="press-feedback flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6"
            >
              <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                <span className="hidden font-mono text-xs font-semibold text-[#5F6368] sm:inline-block sm:w-6">
                  {val.number}
                </span>

                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${val.softBg} ${val.textColor}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#202124] sm:text-xl">
                    {val.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#5F6368]">{val.short}</p>
                </div>
              </div>

              <motion.span
                animate={{ rotate: isOpen ? 90 : 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.1 }
                    : { duration: 0.2, ease: [0.23, 1, 0.32, 1] }
                }
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DADCE0] bg-white text-[#5F6368]"
                aria-hidden="true"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`about-value-panel-${val.number}`}
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.12 }
                      : { duration: 0.2, ease: [0.23, 1, 0.32, 1] }
                  }
                  className="px-6 pb-6 sm:pr-20 sm:pl-[6.75rem]"
                >
                  <div className="rounded-2xl border border-[#DADCE0]/70 bg-[#F8F9FA] px-5 py-4 text-sm leading-relaxed text-[#202124]">
                    <span
                      className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
                      style={{ backgroundColor: val.dot }}
                      aria-hidden="true"
                    />
                    {val.example}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
