"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircleIcon,
  ResetIcon,
} from "@/components/common/PremiumIcons";
import { getGoogleColorStyles } from "@/lib/theme";
import type { GoogleColorToken, RoadmapPhase } from "@/types";

interface RoadmapChecklistProps {
  slug: string;
  title: string;
  accentColor: GoogleColorToken;
  phases: RoadmapPhase[];
}

export function RoadmapChecklist({
  slug,
  title,
  accentColor,
  phases,
}: RoadmapChecklistProps) {
  const storageKey = `gdg-aup-roadmap-progress:${slug}`;
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [collapsedPhases, setCollapsedPhases] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const colors = getGoogleColorStyles(accentColor);
  const allItemIds = phases.flatMap((p) => p.learnItems.map((i) => i.id));
  const totalCount = allItemIds.length;
  const doneCount = checkedIds.filter((id) => allItemIds.includes(id)).length;
  const percent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        const frame = window.requestAnimationFrame(() => {
          setCheckedIds(
            parsed.filter((item): item is string => typeof item === "string")
          );
        });
        return () => window.cancelAnimationFrame(frame);
      }
    } catch {
      // Ignore unavailable storage
    }
  }, [storageKey]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  };

  const togglePhaseComplete = (phase: RoadmapPhase) => {
    const ids = phase.learnItems.map((i) => i.id);
    const allChecked = ids.every((id) => checkedIds.includes(id));
    setCheckedIds((prev) => {
      const next = allChecked
        ? prev.filter((id) => !ids.includes(id))
        : Array.from(new Set([...prev, ...ids]));
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  };

  const toggleCollapse = (phaseNumber: string) => {
    setCollapsedPhases((prev) =>
      prev.includes(phaseNumber)
        ? prev.filter((n) => n !== phaseNumber)
        : [...prev, phaseNumber]
    );
  };

  const resetProgress = () => {
    setCheckedIds([]);
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore unavailable storage
    }
  };

  const copyGuideLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
      {/* Sticky Left Sidebar: Progress + Phase Navigator + Print/Share */}
      <aside className="print-hide lg:sticky lg:top-24 lg:col-span-4">
        <div className="overflow-hidden rounded-3xl border border-[#DADCE0] bg-white shadow-[0_8px_30px_-18px_rgba(32,33,36,0.12)]">
          <div
            className="h-1.5 w-full"
            style={{ backgroundColor: colors.hex }}
            aria-hidden="true"
          />

          <div className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
                  Guide Progress
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#202124]">
                  {percent}%
                  <span className="ml-2 font-mono text-xs font-medium text-[#5F6368]">
                    {doneCount}/{totalCount} steps
                  </span>
                </p>
              </div>
              {doneCount > 0 && (
                <button
                  type="button"
                  onClick={resetProgress}
                  className="press-feedback inline-flex items-center gap-1 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#5F6368] hover:bg-[#F1F3F4] hover:text-[#202124]"
                >
                  <ResetIcon className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F1F3F4]">
              <div
                className="h-full rounded-full transition-[width] duration-300 ease-out"
                style={{
                  width: `${percent}%`,
                  backgroundColor: colors.hex,
                }}
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${title} completion progress`}
              />
            </div>

            {/* Phase Quick-Jump Navigator */}
            <nav
              aria-label="Roadmap phases"
              className="mt-6 space-y-1.5 border-t border-[#DADCE0]/70 pt-5"
            >
              {phases.map((phase) => {
                const phaseDone = phase.learnItems.filter((item) =>
                  checkedIds.includes(item.id)
                ).length;
                const phaseTotal = phase.learnItems.length;
                const complete = phaseDone === phaseTotal && phaseTotal > 0;

                return (
                  <a
                    key={phase.number}
                    href={`#phase-${phase.number}`}
                    className="press-feedback flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-[#F8F9FA]"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                          complete
                            ? "text-white"
                            : `${colors.bgSoft} ${colors.text}`
                        }`}
                        style={
                          complete ? { backgroundColor: colors.hex } : undefined
                        }
                      >
                        {complete ? (
                          <CheckCircleIcon className="h-3.5 w-3.5" />
                        ) : (
                          phase.number
                        )}
                      </span>
                      <span
                        className={`truncate font-medium ${
                          complete ? "text-[#5F6368]" : "text-[#202124]"
                        }`}
                      >
                        {phase.title}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-[#5F6368]">
                      {phaseDone}/{phaseTotal}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Export / Share Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-[#DADCE0]/70 pt-5">
              <button
                type="button"
                onClick={copyGuideLink}
                className="press-feedback inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#DADCE0] bg-white px-4 py-2 text-xs font-semibold text-[#202124] hover:bg-[#F8F9FA]"
              >
                {copied ? "Link copied" : "Copy link"}
              </button>
              <a
                href={`/roadmaps/${slug}.pdf`}
                download={`GDG-AUP-${slug}-roadmap.pdf`}
                className={`press-feedback inline-flex min-h-[42px] items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white hover:opacity-90 ${colors.bgSolid}`}
              >
                Download PDF
              </a>
            </div>

            <p className="mt-3 text-center font-mono text-[10px] text-[#5F6368]">
              Progress saves locally in this browser.
            </p>
          </div>
        </div>
      </aside>

      {/* Right Connected Timeline Spine */}
      <div className="relative space-y-6 lg:col-span-8">
        {/* Subtle vertical timeline line on sm+ */}
        <div
          className="print-hide pointer-events-none absolute top-10 bottom-10 left-[23px] hidden w-[2px] bg-[#DADCE0] sm:block"
          aria-hidden="true"
        />

        {phases.map((phase) => {
          const phaseDone = phase.learnItems.filter((item) =>
            checkedIds.includes(item.id)
          ).length;
          const phaseTotal = phase.learnItems.length;
          const phasePercent =
            phaseTotal > 0 ? Math.round((phaseDone / phaseTotal) * 100) : 0;
          const complete = phaseDone === phaseTotal && phaseTotal > 0;
          const collapsed = collapsedPhases.includes(phase.number);

          return (
            <div
              key={phase.number}
              id={`phase-${phase.number}`}
              className="scroll-mt-24 sm:pl-16"
            >
              {/* Floating timeline node on sm+ */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => togglePhaseComplete(phase)}
                  title={
                    complete
                      ? `Uncheck Phase ${phase.number}`
                      : `Mark Phase ${phase.number} complete`
                  }
                  aria-label={
                    complete
                      ? `Uncheck all steps in Phase ${phase.number}`
                      : `Mark all steps in Phase ${phase.number} complete`
                  }
                  className={`print-hide press-feedback absolute top-6 -left-16 hidden h-12 w-12 items-center justify-center rounded-2xl border-2 font-mono text-sm font-bold shadow-2xs transition-colors sm:flex ${
                    complete
                      ? "border-transparent text-white"
                      : `bg-white ${colors.border} ${colors.text} hover:bg-[#F8F9FA]`
                  }`}
                  style={complete ? { backgroundColor: colors.hex } : undefined}
                >
                  {complete ? (
                    <CheckCircleIcon className="h-5 w-5" />
                  ) : (
                    phase.number
                  )}
                </button>

                <article className="print-card overflow-hidden rounded-3xl border border-[#DADCE0] bg-white">
                  {/* Phase Header */}
                  <div className="border-b border-[#DADCE0]/70 bg-[#F8F9FA] px-5 py-5 sm:px-7 sm:py-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex h-7 items-center rounded-full px-2.5 font-mono text-[11px] font-bold sm:hidden ${colors.bgSoft} ${colors.text}`}
                          >
                            Phase {phase.number}
                          </span>
                          <span className="rounded-full border border-[#DADCE0] bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#5F6368]">
                            {phase.timeframe}
                          </span>
                          {complete && (
                            <span className="rounded-full bg-[#E6F4EA] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#137333]">
                              Completed
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#202124] sm:text-2xl">
                          {phase.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5F6368]">
                          {phase.summary}
                        </p>
                      </div>

                      <div className="print-hide flex shrink-0 items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#5F6368]">
                          {phaseDone}/{phaseTotal}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleCollapse(phase.number)}
                          aria-expanded={!collapsed}
                          className="press-feedback rounded-full border border-[#DADCE0] bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#202124] hover:bg-[#F1F3F4]"
                        >
                          {collapsed ? "Expand" : "Hide"}
                        </button>
                      </div>
                    </div>

                    {/* Mini per-phase progress bar */}
                    <div className="print-hide mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#DADCE0]/60">
                      <div
                        className="h-full rounded-full transition-[width] duration-300 ease-out"
                        style={{
                          width: `${phasePercent}%`,
                          backgroundColor: colors.hex,
                        }}
                      />
                    </div>
                  </div>

                  {/* Phase Body */}
                  <div className={collapsed ? "hidden" : "space-y-6 p-5 sm:p-7"}>
                    <ul className="space-y-2.5">
                      {phase.learnItems.map((item) => {
                        const checked = checkedIds.includes(item.id);
                        return (
                          <li key={item.id}>
                            <label
                              className={`press-feedback flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition-colors ${
                                checked
                                  ? `${colors.border} ${colors.bgSoft}/45`
                                  : "border-[#DADCE0] bg-white hover:border-[#202124]/25 hover:bg-[#F8F9FA]"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleItem(item.id)}
                                className="sr-only"
                              />
                              <span
                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                  checked
                                    ? `${colors.bgSolid} border-transparent text-white`
                                    : "border-[#5F6368]/50 bg-white"
                                }`}
                                aria-hidden="true"
                              >
                                {checked && (
                                  <CheckCircleIcon className="h-3.5 w-3.5" />
                                )}
                              </span>
                              <div className="min-w-0">
                                <p
                                  className={`text-sm font-semibold sm:text-[15px] ${
                                    checked
                                      ? "text-[#5F6368] line-through decoration-[#5F6368]/60"
                                      : "text-[#202124]"
                                  }`}
                                >
                                  {item.label}
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-[#5F6368] sm:text-sm">
                                  {item.detail}
                                </p>
                              </div>
                            </label>
                          </li>
                        );
                      })}
                    </ul>

                    {/* Tools + Checkpoint */}
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
                      <div className="rounded-2xl border border-[#DADCE0]/80 bg-[#F8F9FA] p-4 sm:col-span-5">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5F6368]">
                          Tools to try
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {phase.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-md border border-[#DADCE0] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#202124]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        className={`rounded-2xl border p-4 sm:col-span-7 ${colors.border} ${colors.bgSoft}/55`}
                      >
                        <p
                          className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${colors.text}`}
                        >
                          Phase {phase.number} Checkpoint
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#202124]">
                          {phase.checkpoint}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
