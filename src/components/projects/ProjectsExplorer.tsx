"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  EmptyStateIcon,
  ProjectStackIcon,
  ResetIcon,
  SearchIcon,
} from "@/components/common/PremiumIcons";
import { InstagramIcon, LinkedInIcon } from "@/components/common/BrandIcons";
import { siteConfig } from "@/config/site";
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
  const prefersReducedMotion = useReducedMotion();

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
      <div className="empty-state-enter flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#DADCE0] bg-white p-8 sm:p-10 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F4EA] text-[#137333]">
            <ProjectStackIcon className="h-6 w-6" />
          </div>
          <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#202124]">
            No projects published yet.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#5F6368] sm:text-base">
            We only list verified student repos and live demos. Built something at
            Amity University Patna? Share the link with an organiser and we&apos;ll add
            it here.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Link
            href="/join"
            className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#34A853] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            <span>Join to build</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>

          <a
            href={siteConfig.links.officialGdgPlatform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-5 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F1F3F4]"
          >
            <span>GDG Portal</span>
            <ArrowUpRightIcon className="h-4 w-4 text-[#5F6368]" />
          </a>

          {siteConfig.links.instagram.isConfigured &&
            siteConfig.links.instagram.url && (
              <a
                href={siteConfig.links.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="press-feedback inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#DADCE0] bg-[#F8F9FA] text-[#EA4335] hover:bg-[#F1F3F4]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            )}

          {siteConfig.links.linkedin.isConfigured &&
            siteConfig.links.linkedin.url && (
              <a
                href={siteConfig.links.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on LinkedIn"
                className="press-feedback inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#DADCE0] bg-[#F8F9FA] text-[#4285F4] hover:bg-[#F1F3F4]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            )}
        </div>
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
      <div className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = categoryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryFilter(category)}
                  className={`press-feedback relative rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm ${
                    active ? "text-white" : "text-[#5F6368] hover:text-[#202124]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-category-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.12 }
                          : { type: "spring", duration: 0.28, bounce: 0.12 }
                      }
                      className="absolute inset-0 rounded-xl bg-[#202124]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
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
              className="h-11 w-full rounded-full border border-[#DADCE0] bg-[#F8F9FA] pr-4 pl-10 text-sm text-[#202124] placeholder:text-[#5F6368] focus:border-[#4285F4] focus:bg-white focus:outline-none"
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
                className={`press-feedback rounded-md px-2.5 py-1 font-mono text-xs ${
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
        <div className="empty-state-enter flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#DADCE0] bg-white px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8F9FA] text-[#5F6368]">
            <EmptyStateIcon className="h-6 w-6" />
          </div>
          <h3 className="mt-5 font-display text-xl font-bold text-[#202124]">
            No matching projects found
          </h3>
          <p className="mt-2 max-w-md text-sm text-[#5F6368]">
            Adjust the category, technology tag, or search term to browse all projects.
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
