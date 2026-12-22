"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  EmptyStateIcon,
  ResetIcon,
  SearchIcon,
} from "@/components/common/PremiumIcons";
import type { LearningResource, ResourceCategory } from "@/types";
import { ResourceCard } from "@/components/resources/ResourceCard";

interface ResourcesExplorerProps {
  resources: LearningResource[];
}

export function ResourcesExplorer({ resources }: ResourcesExplorerProps) {
  const [categoryFilter, setCategoryFilter] = useState<"All" | ResourceCategory>(
    "All"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const prefersReducedMotion = useReducedMotion();

  const categories = useMemo(() => {
    const counts = new Map<ResourceCategory, number>();
    resources.forEach((r) => {
      counts.set(r.category, (counts.get(r.category) ?? 0) + 1);
    });
    return [
      { key: "All" as const, count: resources.length },
      ...Array.from(counts.entries()).map(([key, count]) => ({ key, count })),
    ];
  }, [resources]);

  const filteredResources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return resources.filter((res) => {
      if (categoryFilter !== "All" && res.category !== categoryFilter) {
        return false;
      }
      if (!query) return true;
      return (
        res.title.toLowerCase().includes(query) ||
        res.description.toLowerCase().includes(query) ||
        res.category.toLowerCase().includes(query) ||
        (res.relatedEventTitle?.toLowerCase().includes(query) ?? false)
      );
    });
  }, [resources, categoryFilter, searchQuery]);

  const resetFilters = () => {
    setCategoryFilter("All");
    setSearchQuery("");
  };

  return (
    <div className="space-y-8">
      {/* Category & Search Bar */}
      <div className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
            Showing {filteredResources.length} of {resources.length} resource
            {resources.length === 1 ? "" : "s"}
          </p>

          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="resources-search" className="sr-only">
              Search resources
            </label>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#5F6368]" />
            <input
              id="resources-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search docs, roadmaps, or guides..."
              className="h-11 w-full rounded-full border border-[#DADCE0] bg-[#F8F9FA] pr-4 pl-10 text-sm text-[#202124] placeholder:text-[#5F6368] focus:border-[#4285F4] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter resources by type"
          className="mt-4 flex flex-wrap gap-1.5 border-t border-[#DADCE0] pt-4"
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
                    layoutId="resource-category-pill"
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
      </div>

      {/* Results or Empty State */}
      {filteredResources.length === 0 ? (
        <div className="empty-state-enter flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#DADCE0] bg-white px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8F9FA] text-[#5F6368]">
            <EmptyStateIcon className="h-6 w-6" />
          </div>
          <h3 className="mt-5 font-display text-xl font-bold text-[#202124]">
            No matching resources found
          </h3>
          <p className="mt-2 max-w-md text-sm text-[#5F6368]">
            Clear your search or switch back to All to see every official guide.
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
      ) : (
        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredResources.map((resource) => (
              <motion.div
                key={resource.id}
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
                <ResourceCard resource={resource} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
