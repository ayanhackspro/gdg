"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  EmptyStateIcon,
  ProjectStackIcon,
  ResetIcon,
  SearchIcon,
} from "@/components/common/PremiumIcons";
import type { CommunityProject, ProjectCategory } from "@/types";
import { ProjectCard } from "@/components/projects/ProjectCard";

const PROJECT_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Web & Cloud",
  "Mobile & Flutter",
  "AI & ML",
  "Campus & Civic",
];

interface ProjectsExplorerProps {
  projects: CommunityProject[];
}

export function ProjectsExplorer({ projects }: ProjectsExplorerProps) {
  const [categoryFilter, setCategoryFilter] = useState<"All" | ProjectCategory>("All");
  const [techFilter, setTechFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const allTechnologies = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.techStack.forEach((tech) => set.add(tech)));
    return ["All", ...Array.from(set).sort()];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (categoryFilter !== "All" && project.category !== categoryFilter) {
        return false;
      }
      if (techFilter !== "All" && !project.techStack.includes(techFilter)) {
        return false;
      }
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.tagline.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [projects, categoryFilter, techFilter, searchQuery]);

  if (projects.length === 0) {
    return (
      <div className="empty-state-enter flex flex-col items-center justify-center rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] px-6 py-16 text-center sm:py-20">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#34A853] shadow-2xs">
          <ProjectStackIcon className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-bold text-[#202124]">
          No projects published yet
        </h2>
        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#5F6368] sm:text-base">
          Student projects and open-source tools built during our workshops and
          hackathons will be featured here as teams ship.
        </p>
        <Link
          href="/join"
          className="press-feedback mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#34A853] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
        >
          <span>Join the Community to Build</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const resetFilters = () => {
    setCategoryFilter("All");
    setTechFilter("All");
    setSearchQuery("");
  };

  return (
    <div className="space-y-10">
      {/* Filter Controls */}
      <div className="rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap gap-2"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = categoryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setCategoryFilter(category)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "bg-[#202124] text-white"
                      : "border border-[#DADCE0] bg-white text-[#5F6368] hover:bg-[#F1F3F4] hover:text-[#202124]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="projects-search" className="sr-only">
              Search projects
            </label>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#5F6368]" />
            <input
              id="projects-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or stack..."
              className="h-11 w-full rounded-full border border-[#DADCE0] bg-white pr-4 pl-10 text-sm text-[#202124] placeholder:text-[#5F6368] focus:border-[#4285F4] focus:outline-none"
            />
          </div>
        </div>

        {/* Tech stack pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#DADCE0] pt-4">
          <span className="mr-1 font-mono text-xs text-[#5F6368]">Tech:</span>
          {allTechnologies.map((tech) => {
            const active = techFilter === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setTechFilter(tech)}
                aria-pressed={active}
                className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                  active
                    ? "bg-[#E6F4EA] font-semibold text-[#137333] ring-1 ring-[#34A853]/40"
                    : "border border-[#DADCE0] bg-white text-[#5F6368] hover:text-[#202124]"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="empty-state-enter flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#DADCE0] bg-[#F8F9FA] px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#5F6368] shadow-2xs">
            <EmptyStateIcon className="h-6 w-6" />
          </div>
          <h2 className="mt-5 font-display text-xl font-bold text-[#202124]">
            No matching projects found
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#5F6368]">
            Adjust the category, technology tag, or search term to explore all community
            projects.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="press-feedback mt-6 inline-flex items-center gap-2 rounded-full bg-[#34A853] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            <ResetIcon className="h-4 w-4" />
            <span>Reset filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
