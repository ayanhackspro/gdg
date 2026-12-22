"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { TeamMember } from "@/types";
import { TeamCard } from "@/components/team/TeamCard";

interface TeamExplorerProps {
  members: TeamMember[];
}

const ROLE_DOTS: Record<string, string> = {
  All: "#202124",
  Organizer: "#4285F4",
  "Co-Organizer": "#FBBC04",
  "Event Lead": "#34A853",
};

export function TeamExplorer({ members }: TeamExplorerProps) {
  const [roleFilter, setRoleFilter] = useState<string>("All");
  const prefersReducedMotion = useReducedMotion();

  const roles = useMemo(() => {
    const unique = Array.from(new Set(members.map((m) => m.role)));
    return ["All", ...unique];
  }, [members]);

  const visibleMembers = useMemo(() => {
    if (roleFilter === "All") return members;
    return members.filter((m) => m.role === roleFilter);
  }, [members, roleFilter]);

  return (
    <div className="space-y-9">
      {/* Role Filter Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter organisers by role"
          className="inline-flex w-full flex-wrap gap-1.5 rounded-2xl border border-[#DADCE0] bg-white p-1.5 sm:w-auto"
        >
          {roles.map((role) => {
            const active = roleFilter === role;
            const count =
              role === "All"
                ? members.length
                : members.filter((m) => m.role === role).length;
            const dotColor = ROLE_DOTS[role] || "#4285F4";

            return (
              <button
                key={role}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setRoleFilter(role)}
                className={`press-feedback relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors sm:flex-none ${
                  active ? "text-white" : "text-[#5F6368] hover:text-[#202124]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="team-role-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.12 }
                        : { type: "spring", duration: 0.28, bounce: 0.12 }
                    }
                    className="absolute inset-0 rounded-xl bg-[#202124]"
                    aria-hidden="true"
                  />
                )}
                {role !== "All" && (
                  <span
                    className="relative z-10 h-2 w-2 rounded-full"
                    style={{ backgroundColor: dotColor }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{role}</span>
                <span
                  className={`relative z-10 font-mono text-[11px] ${
                    active ? "text-white/75" : "text-[#5F6368]/75"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs font-medium text-[#5F6368]">
          Showing {visibleMembers.length} of {members.length} organiser
          {members.length === 1 ? "" : "s"}
        </p>
      </div>

      {/* Animated Minimal Card Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleMembers.map((member) => (
            <motion.div
              key={member.id}
              layout
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.14, ease: "easeOut" }
                  : { duration: 0.22, ease: [0.23, 1, 0.32, 1] }
              }
              className="h-full"
            >
              <TeamCard member={member} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
