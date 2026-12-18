"use client";

import React, { useMemo, useState } from "react";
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

  const categories = useMemo(() => {
    const present = Array.from(new Set(resources.map((r) => r.category)));
    return ["All", ...present] as ("All" | ResourceCategory)[];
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
    <div className="space-y-10">
      {/* Category & Search Bar */}
      <div className="rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
            Browse {filteredResources.length} curated resource
            {filteredResources.length === 1 ? "" : "s"}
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
              className="h-11 w-full rounded-full border border-[#DADCE0] bg-white pr-4 pl-10 text-sm text-[#202124] placeholder:text-[#5F6368] focus:border-[#4285F4] focus:outline-none"
            />
          </div>
        </div>

        <div
          className="mt-4 flex flex-wrap gap-2 border-t border-[#DADCE0] pt-4"
          aria-label="Filter resources by type"
        >
          {categories.map((category) => {
            const active = categoryFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setCategoryFilter(category)}
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#FEF7E0] text-[#B06000] ring-1 ring-[#FBBC04]"
                    : "border border-[#DADCE0] bg-white text-[#5F6368] hover:bg-[#F1F3F4] hover:text-[#202124]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results or Empty State */}
      {filteredResources.length === 0 ? (
        <div className="empty-state-enter flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#DADCE0] bg-[#F8F9FA] px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#5F6368] shadow-2xs">
            <EmptyStateIcon className="h-6 w-6" />
          </div>
          <h2 className="mt-5 font-display text-xl font-bold text-[#202124]">
            No matching resources found
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#5F6368]">
            Clear your search query or select All to browse documentation, roadmaps,
            and developer guides.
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
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  );
}
