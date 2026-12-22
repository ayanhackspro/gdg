"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRightIcon } from "@/components/common/PremiumIcons";

const FAQS = [
  {
    q: "Do I need prior coding experience?",
    a: "No. First-year students and complete beginners are welcome. Our intro workshops walk through setup step by step.",
    dot: "#34A853",
  },
  {
    q: "Is there any membership fee or interview?",
    a: "No. Membership is free on the official GDG chapter page, with no closed interviews or paywalls.",
    dot: "#4285F4",
  },
  {
    q: "Which branches and semesters can join?",
    a: "Students from any department and batch at Amity University Patna—CSE, IT, BCA, MCA, design, or anywhere else—can join.",
    dot: "#FBBC04",
  },
  {
    q: "What are the basic community guidelines?",
    a: "Be patient with beginners, give credit when sharing code or designs built with others, keep discussions focused on learning, and respect campus labs and session timings.",
    dot: "#EA4335",
  },
];

export function JoinFaqList() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="divide-y divide-[#DADCE0] overflow-hidden rounded-3xl border border-[#DADCE0] bg-white">
      {FAQS.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.q} className="transition-colors hover:bg-[#F8F9FA]/60">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              aria-controls={`join-faq-panel-${index}`}
              className="press-feedback flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8"
            >
              <span className="flex items-center gap-3.5">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.dot }}
                  aria-hidden="true"
                />
                <span className="font-display text-base font-bold text-[#202124] sm:text-lg">
                  {item.q}
                </span>
              </span>

              <motion.span
                animate={{ rotate: isOpen ? 90 : 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.1 }
                    : { duration: 0.2, ease: [0.23, 1, 0.32, 1] }
                }
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DADCE0] bg-white text-[#5F6368]"
                aria-hidden="true"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`join-faq-panel-${index}`}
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
                  className="px-6 pb-5 sm:pr-16 sm:pl-14"
                >
                  <p className="text-sm leading-relaxed text-[#5F6368] sm:text-[15px]">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
