"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  EmptyStateIcon,
  ResetIcon,
  SearchIcon,
} from "@/components/common/PremiumIcons";
import { getGoogleColorStyles } from "@/lib/theme";
import type { RoadmapGuide } from "@/types";

interface RoadmapsExplorerProps {
  roadmaps: RoadmapGuide[];
}

function TrackGraphic({ slug }: { slug: string }) {
  if (slug === "professional-vibe-coding") {
    return (
      <div
        className="flex h-full min-h-[176px] flex-col justify-between rounded-2xl border border-[#4285F4]/25 bg-[#E8F0FE] p-5"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EA4335]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC04]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#34A853]" />
          </div>
          <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1967D2]">
            spec → diff → ship
          </span>
        </div>
        <div className="my-4 space-y-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
            <div className="h-2.5 flex-1 rounded-full bg-white/85" />
          </div>
          <div className="flex items-center gap-2 pl-5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#34A853]" />
            <div className="h-2.5 w-3/4 rounded-full bg-[#34A853]/30" />
          </div>
          <div className="flex items-center gap-2 pl-5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
            <div className="h-2.5 w-2/3 rounded-full bg-[#4285F4]/25" />
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-[#1967D2]">
          <span>git commit ✓</span>
          <span>build ok</span>
        </div>
      </div>
    );
  }

  if (slug === "devops") {
    return (
      <div
        className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#2C2D30] px-4 py-3 font-mono text-[11px] text-[#E8EAED]"
        aria-hidden="true"
      >
        <span className="text-[#34A853]">$</span>
        <span>docker build</span>
        <span className="text-white/35">→</span>
        <span className="text-[#8AB4F8]">ci checks</span>
        <span className="text-white/35">→</span>
        <span className="text-[#FDD663]">https live</span>
      </div>
    );
  }

  if (slug === "seo") {
    return (
      <div
        className="space-y-2 rounded-2xl border border-[#FBBC04]/40 bg-white/85 p-3.5"
        aria-hidden="true"
      >
        <div className="flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
          <div className="h-2 w-24 rounded-full bg-[#DADCE0]" />
        </div>
        <div className="space-y-1.5 px-1 pt-1">
          <div className="h-2.5 w-3/4 rounded-full bg-[#1967D2]/35" />
          <div className="h-2 w-full rounded-full bg-[#DADCE0]/75" />
          <div className="h-2 w-2/3 rounded-full bg-[#34A853]/35" />
        </div>
      </div>
    );
  }

  if (slug === "full-stack-web") {
    return (
      <div
        className="flex items-center justify-between gap-2 rounded-2xl border border-[#34A853]/25 bg-[#E6F4EA] p-4"
        aria-hidden="true"
      >
        <div className="flex-1 space-y-1.5">
          <div className="h-2 w-10 rounded-full bg-[#34A853]" />
          <div className="h-2 w-full rounded-full bg-white/90" />
          <div className="h-2 w-3/4 rounded-full bg-white/75" />
        </div>
        <div className="grid h-12 w-12 grid-cols-2 gap-1.5 rounded-xl bg-white p-2 shadow-2xs">
          <span className="rounded bg-[#4285F4]/35" />
          <span className="rounded bg-[#34A853]/50" />
          <span className="col-span-2 rounded bg-[#DADCE0]/70" />
        </div>
      </div>
    );
  }

  if (slug === "flutter-android") {
    return (
      <div
        className="flex items-center justify-between gap-3 rounded-2xl border border-[#4285F4]/25 bg-[#E8F0FE] p-4"
        aria-hidden="true"
      >
        <div className="space-y-1.5">
          <span className="inline-block rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1967D2]">
            Material 3
          </span>
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#4285F4]" />
            <span className="h-3 w-3 rounded-full bg-[#34A853]" />
            <span className="h-3 w-3 rounded-full bg-[#FBBC04]" />
          </div>
        </div>
        <div className="flex h-14 w-9 flex-col justify-between rounded-xl border-2 border-[#1967D2]/50 bg-white p-1.5">
          <span className="mx-auto h-1 w-3 rounded-full bg-[#DADCE0]" />
          <span className="h-4 w-full rounded bg-[#E8F0FE]" />
          <span className="h-1.5 w-full rounded-full bg-[#4285F4]/45" />
        </div>
      </div>
    );
  }

  if (slug === "mcp") {
    return (
      <div
        className="flex items-center justify-between gap-2 rounded-2xl border border-[#4285F4]/25 bg-[#E8F0FE] p-4"
        aria-hidden="true"
      >
        <span className="rounded-lg bg-white px-2.5 py-1.5 font-mono text-[10px] font-bold text-[#202124] shadow-2xs">
          Host
        </span>
        <span className="h-[2px] flex-1 bg-[#4285F4]/45" />
        <span className="rounded-lg bg-[#4285F4] px-2.5 py-1.5 font-mono text-[10px] font-bold text-white shadow-2xs">
          MCP
        </span>
        <span className="h-[2px] flex-1 bg-[#4285F4]/45" />
        <span className="rounded-lg bg-white px-2.5 py-1.5 font-mono text-[10px] font-bold text-[#1967D2] shadow-2xs">
          Tools
        </span>
      </div>
    );
  }

  if (slug === "agent-skills") {
    return (
      <div
        className="flex items-center justify-between gap-3 rounded-2xl border border-[#34A853]/25 bg-[#E6F4EA] p-4"
        aria-hidden="true"
      >
        <div className="space-y-1.5">
          <span className="inline-block rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#137333] shadow-2xs">
            SKILL.md
          </span>
          <div className="h-2 w-24 rounded-full bg-white/90" />
          <div className="h-2 w-16 rounded-full bg-[#34A853]/35" />
        </div>
        <div className="flex flex-col gap-1">
          <span className="rounded bg-white px-2 py-0.5 font-mono text-[9px] font-semibold text-[#5F6368]">
            rules
          </span>
          <span className="rounded bg-white px-2 py-0.5 font-mono text-[9px] font-semibold text-[#5F6368]">
            scripts
          </span>
        </div>
      </div>
    );
  }

  if (slug === "ai-agents") {
    return (
      <div
        className="flex items-center justify-between gap-2 rounded-2xl border border-[#EA4335]/25 bg-[#FCE8E6] p-4"
        aria-hidden="true"
      >
        <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#C5221F]">
          <span className="rounded-md bg-white px-2 py-1 shadow-2xs">Plan</span>
          <span>→</span>
          <span className="rounded-md bg-[#EA4335] px-2 py-1 text-white shadow-2xs">
            Tool
          </span>
          <span>→</span>
          <span className="rounded-md bg-white px-2 py-1 shadow-2xs">Check</span>
        </div>
        <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[9px] font-semibold text-[#5F6368]">
          max: 6
        </span>
      </div>
    );
  }

  if (slug === "context-engineering") {
    return (
      <div
        className="flex items-center justify-between gap-3 rounded-2xl border border-[#FBBC04]/45 bg-[#FEF7E0] p-4"
        aria-hidden="true"
      >
        <div className="flex-1 space-y-1.5">
          <span className="inline-block rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#B06000] shadow-2xs">
            AGENTS.md
          </span>
          <div className="h-2 w-full rounded-full bg-[#FBBC04]/40" />
          <div className="h-2 w-2/3 rounded-full bg-white/90" />
        </div>
        <span className="rounded-xl bg-white px-2.5 py-2 font-mono text-[10px] font-bold text-[#B06000] shadow-2xs">
          Signal
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex items-center justify-between gap-3 rounded-2xl border border-[#34A853]/25 bg-[#E6F4EA] p-4"
      aria-hidden="true"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white font-mono text-[11px] font-bold text-[#137333] shadow-2xs">
          {"{ }"}
        </span>
        <div className="space-y-1">
          <div className="h-2 w-16 rounded-full bg-[#34A853]/45" />
          <div className="h-2 w-11 rounded-full bg-white/90" />
        </div>
      </div>
      <div className="flex items-center gap-1">
        <span className="h-5 w-1.5 rounded-full bg-[#34A853]/40" />
        <span className="h-8 w-1.5 rounded-full bg-[#34A853]/70" />
        <span className="h-6 w-1.5 rounded-full bg-[#34A853]" />
      </div>
    </div>
  );
}

export function RoadmapsExplorer({ roadmaps }: RoadmapsExplorerProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const prefersReducedMotion = useReducedMotion();

  // Read saved localStorage progress strictly after hydration
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const next: Record<string, number> = {};
      roadmaps.forEach((guide) => {
        try {
          const saved = window.localStorage.getItem(
            `gdg-aup-roadmap-progress:${guide.slug}`
          );
          if (!saved) return;
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            const validIds = new Set(
              guide.phases.flatMap((p) => p.learnItems.map((i) => i.id))
            );
            next[guide.slug] = parsed.filter(
              (id): id is string => typeof id === "string" && validIds.has(id)
            ).length;
          }
        } catch {
          // Ignore unavailable storage
        }
      });
      setProgressMap(next);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [roadmaps]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    roadmaps.forEach((r) => {
      counts.set(r.category, (counts.get(r.category) ?? 0) + 1);
    });
    return [
      { key: "All", count: roadmaps.length },
      ...Array.from(counts.entries()).map(([key, count]) => ({ key, count })),
    ];
  }, [roadmaps]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return roadmaps.filter((r) => {
      if (categoryFilter !== "All" && r.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.tagline.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.phases.some(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.tools.some((t) => t.toLowerCase().includes(q))
        )
      );
    });
  }, [roadmaps, categoryFilter, searchQuery]);

  const isDefaultView = categoryFilter === "All" && searchQuery.trim() === "";
  const vibeGuide = roadmaps.find((r) => r.slug === "professional-vibe-coding");
  const devopsGuide = roadmaps.find((r) => r.slug === "devops");
  const seoGuide = roadmaps.find((r) => r.slug === "seo");
  const agentSlugs = new Set([
    "mcp",
    "agent-skills",
    "ai-agents",
    "context-engineering",
  ]);
  const agentGuides = roadmaps.filter((r) => agentSlugs.has(r.slug));
  const secondaryGuides = roadmaps.filter(
    (r) =>
      r.slug !== "professional-vibe-coding" &&
      r.slug !== "devops" &&
      r.slug !== "seo" &&
      !agentSlugs.has(r.slug)
  );

  const resetFilters = () => {
    setCategoryFilter("All");
    setSearchQuery("");
  };

  const getStepCount = (guide: RoadmapGuide) =>
    guide.phases.reduce((acc, p) => acc + p.learnItems.length, 0);

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#DADCE0] bg-white p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter roadmaps by topic"
          className="flex flex-wrap gap-1.5"
        >
          {categories.map(({ key, count }) => {
            const active = categoryFilter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategoryFilter(key)}
                className={`press-feedback relative inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold sm:text-sm ${
                  active ? "text-white" : "text-[#5F6368] hover:text-[#202124]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="roadmap-category-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.12 }
                        : { type: "spring", duration: 0.28, bounce: 0.12 }
                    }
                    className="absolute inset-0 rounded-full bg-[#202124]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{key}</span>
                <span
                  className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[#F1F3F4] text-[#5F6368]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="roadmaps-search" className="sr-only">
            Search roadmaps
          </label>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#5F6368]" />
          <input
            id="roadmaps-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Vibe Coding, DevOps, SEO..."
            className="h-11 w-full rounded-full border border-[#DADCE0] bg-[#F8F9FA] pr-4 pl-10 text-sm text-[#202124] placeholder:text-[#5F6368] focus:border-[#4285F4] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="empty-state-enter flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#DADCE0] bg-white px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8F9FA] text-[#5F6368]">
            <EmptyStateIcon className="h-6 w-6" />
          </div>
          <h3 className="mt-5 font-display text-xl font-bold text-[#202124]">
            No matching roadmaps found
          </h3>
          <p className="mt-2 max-w-md text-sm text-[#5F6368]">
            Try clearing your search or switching back to All.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="press-feedback mt-6 inline-flex items-center gap-2 rounded-full bg-[#202124] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4285F4]"
          >
            <ResetIcon className="h-4 w-4" />
            <span>Reset filters</span>
          </button>
        </div>
      ) : isDefaultView && vibeGuide && devopsGuide && seoGuide ? (
        <div className="space-y-5">
          {/* Row 1: Full-width Featured Lead Track (Professional Vibe Coding) */}
          {(() => {
            const done = progressMap[vibeGuide.slug] ?? 0;
            const total = getStepCount(vibeGuide);
            return (
              <Link
                href={`/roadmaps/${vibeGuide.slug}`}
                className="card-hover-lift group grid grid-cols-1 gap-7 overflow-hidden rounded-[2rem] border border-[#DADCE0] bg-white p-6 hover:border-[#4285F4]/50 hover:shadow-md sm:p-9 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#E8F0FE] px-3 py-1 font-mono text-[11px] font-semibold text-[#1967D2]">
                      Featured Guide · {vibeGuide.category}
                    </span>
                    <span className="rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3 py-1 font-mono text-[11px] text-[#5F6368]">
                      {vibeGuide.level}
                    </span>
                    {done > 0 && (
                      <span className="rounded-full bg-[#E6F4EA] px-3 py-1 font-mono text-[11px] font-semibold text-[#137333]">
                        {done}/{total} done
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#202124] group-hover:text-[#1967D2] sm:text-4xl">
                    {vibeGuide.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5F6368]">
                    {vibeGuide.overview}
                  </p>

                  {/* Mini phase chips */}
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {vibeGuide.phases.map((p) => (
                      <span
                        key={p.number}
                        className="rounded-lg border border-[#DADCE0] bg-[#F8F9FA] px-2.5 py-1 font-mono text-[11px] text-[#202124]"
                      >
                        <span className="mr-1 font-bold text-[#1967D2]">
                          {p.number}
                        </span>
                        {p.title}
                      </span>
                    ))}
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1967D2]">
                    <span>Open full roadmap guide</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>

                <div className="lg:col-span-5">
                  <TrackGraphic slug={vibeGuide.slug} />
                </div>
              </Link>
            );
          })()}

          {/* Row 2: Varied Asymmetric 7/5 Split — Dark DevOps Card + Warm Yellow SEO Card */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* DevOps (Dark Editorial Contrast Card) */}
            {(() => {
              const done = progressMap[devopsGuide.slug] ?? 0;
              const total = getStepCount(devopsGuide);
              return (
                <Link
                  href={`/roadmaps/${devopsGuide.slug}`}
                  className="card-hover-lift group flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[#202124] bg-[#202124] p-7 text-white hover:border-[#EA4335]/70 hover:shadow-lg sm:p-8 lg:col-span-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#F28B82]">
                        <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
                        {devopsGuide.category}
                      </span>
                      <span className="font-mono text-[11px] text-white/65">
                        {done > 0
                          ? `${done}/${total} done`
                          : `${devopsGuide.phases.length} phases · ${devopsGuide.level}`}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white group-hover:text-[#F28B82] sm:text-3xl">
                      {devopsGuide.title}
                    </h3>
                    <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
                      {devopsGuide.tagline}
                    </p>

                    <div className="mt-6">
                      <TrackGraphic slug={devopsGuide.slug} />
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/12 pt-4 text-sm font-semibold text-white">
                    <span>Open DevOps guide</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })()}

            {/* SEO (Warm Google Yellow Tinted Card) */}
            {(() => {
              const done = progressMap[seoGuide.slug] ?? 0;
              const total = getStepCount(seoGuide);
              return (
                <Link
                  href={`/roadmaps/${seoGuide.slug}`}
                  className="card-hover-lift group flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[#FBBC04]/50 bg-[#FEF7E0] p-7 hover:border-[#FBBC04] hover:shadow-md sm:p-8 lg:col-span-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#B06000]">
                        <span className="h-2 w-2 rounded-full bg-[#FBBC04]" />
                        {seoGuide.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#B06000]/85">
                        {done > 0
                          ? `${done}/${total} done`
                          : `${seoGuide.phases.length} phases`}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
                      {seoGuide.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5F6368]">
                      {seoGuide.tagline}
                    </p>

                    <div className="mt-6">
                      <TrackGraphic slug={seoGuide.slug} />
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#FBBC04]/35 pt-4 text-sm font-semibold text-[#B06000]">
                    <span>Open SEO guide</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })()}
          </div>

          {/* Row 3: 3 Distinct Visual Track Cards (Full-Stack, Flutter, Applied AI) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {secondaryGuides.map((guide) => {
              const colors = getGoogleColorStyles(guide.accentColor);
              const done = progressMap[guide.slug] ?? 0;
              const total = getStepCount(guide);

              return (
                <Link
                  key={guide.slug}
                  href={`/roadmaps/${guide.slug}`}
                  className="card-hover-lift group flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-6 hover:border-[#202124]/25 hover:shadow-md"
                >
                  <div>
                    <TrackGraphic slug={guide.slug} />

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${colors.bgSoft} ${colors.text}`}
                      >
                        {guide.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#5F6368]">
                        {done > 0
                          ? `${done}/${total} done`
                          : `${guide.phases.length} phases · ${total} steps`}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#202124] group-hover:text-[#1967D2]">
                      {guide.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                      {guide.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#DADCE0]/70 pt-4 text-sm font-semibold text-[#1967D2]">
                    <span>Open guide</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Row 4: Dedicated 2x2 AI Systems & Agents Grid */}
          {agentGuides.length > 0 && (
            <div className="pt-4">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
                    AI Systems &amp; Agents Series
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#202124] sm:text-2xl">
                    MCP, Agent Skills, and context workflows.
                  </h3>
                </div>
                <span className="rounded-full border border-[#DADCE0] bg-white px-3 py-1 font-mono text-[11px] text-[#5F6368]">
                  {agentGuides.length} guides
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {agentGuides.map((guide) => {
                  const colors = getGoogleColorStyles(guide.accentColor);
                  const done = progressMap[guide.slug] ?? 0;
                  const total = getStepCount(guide);

                  return (
                    <Link
                      key={guide.slug}
                      href={`/roadmaps/${guide.slug}`}
                      className="card-hover-lift group flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-6 hover:border-[#202124]/25 hover:shadow-md sm:p-7"
                    >
                      <div>
                        <TrackGraphic slug={guide.slug} />

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${colors.bgSoft} ${colors.text}`}
                          >
                            {guide.category}
                          </span>
                          <span className="font-mono text-[11px] text-[#5F6368]">
                            {done > 0
                              ? `${done}/${total} done`
                              : `${guide.phases.length} phases · ${total} steps`}
                          </span>
                        </div>

                        <h4 className="mt-4 font-display text-xl font-bold tracking-tight text-[#202124] group-hover:text-[#1967D2] sm:text-2xl">
                          {guide.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                          {guide.tagline}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#DADCE0]/70 pt-4 text-sm font-semibold text-[#1967D2]">
                        <span>Open guide</span>
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Filtered / Searched Grid */
        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((guide) => {
              const colors = getGoogleColorStyles(guide.accentColor);
              const done = progressMap[guide.slug] ?? 0;
              const total = getStepCount(guide);

              return (
                <motion.div
                  key={guide.slug}
                  layout={!prefersReducedMotion}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.14 }
                      : { duration: 0.22, ease: [0.23, 1, 0.32, 1] }
                  }
                  className="flex"
                >
                  <Link
                    href={`/roadmaps/${guide.slug}`}
                    className="card-hover-lift group flex w-full flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-6 hover:border-[#202124]/25 hover:shadow-md"
                  >
                    <div>
                      <TrackGraphic slug={guide.slug} />

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${colors.bgSoft} ${colors.text}`}
                        >
                          {guide.category}
                        </span>
                        <span className="font-mono text-[11px] text-[#5F6368]">
                          {done > 0
                            ? `${done}/${total} done`
                            : `${guide.phases.length} phases · ${total} steps`}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#202124] group-hover:text-[#1967D2]">
                        {guide.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                        {guide.tagline}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#DADCE0]/70 pt-4 text-sm font-semibold text-[#1967D2]">
                      <span>Open guide</span>
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
