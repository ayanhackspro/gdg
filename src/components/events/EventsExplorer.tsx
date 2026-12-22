"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  EmptyStateIcon,
  ResetIcon,
  SearchIcon,
} from "@/components/common/PremiumIcons";
import { InstagramIcon, LinkedInIcon } from "@/components/common/BrandIcons";
import { siteConfig } from "@/config/site";
import type { CommunityEvent, EventCategory, EventStatus } from "@/types";
import { EventCard } from "@/components/events/EventCard";

const CATEGORIES: ("All" | EventCategory)[] = [
  "All",
  "Workshops",
  "Hackathons",
  "Tech Talks",
  "Meetups",
  "Community Sessions",
];

interface EventsExplorerProps {
  events: CommunityEvent[];
}

export function EventsExplorer({ events }: EventsExplorerProps) {
  const searchParams = useSearchParams();
  const initialStatus = searchParams.get("status");
  const prefersReducedMotion = useReducedMotion();

  const [statusFilter, setStatusFilter] = useState<"all" | EventStatus>(
    initialStatus === "past" || initialStatus === "upcoming"
      ? initialStatus
      : "all"
  );
  const [categoryFilter, setCategoryFilter] = useState<"All" | EventCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return events.filter((event) => {
      if (statusFilter !== "all" && event.status !== statusFilter) return false;
      if (categoryFilter !== "All" && event.category !== categoryFilter) return false;
      if (!query) return true;

      return (
        event.title.toLowerCase().includes(query) ||
        event.shortDescription.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query) ||
        event.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [events, statusFilter, categoryFilter, searchQuery]);

  if (events.length === 0) {
    return (
      <div className="empty-state-enter flex flex-col items-center justify-center rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] px-6 py-16 text-center sm:py-20">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#4285F4] shadow-2xs">
          <CalendarIcon className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-bold text-[#202124]">
          No events published yet
        </h2>
        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#5F6368] sm:text-base">
          Confirmed workshops, hackathons, and meetups will show up here. Check our GDG
          chapter page for live updates and RSVPs.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={siteConfig.links.officialGdgPlatform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#4285F4] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1967D2]"
          >
            <span>Open GDG Chapter Portal</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>

          {siteConfig.links.instagram.isConfigured &&
            siteConfig.links.instagram.url && (
              <a
                href={siteConfig.links.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F1F3F4]"
              >
                <InstagramIcon className="h-4 w-4 text-[#EA4335]" />
                <span>Instagram</span>
              </a>
            )}

          {siteConfig.links.linkedin.isConfigured &&
            siteConfig.links.linkedin.url && (
              <a
                href={siteConfig.links.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F1F3F4]"
              >
                <LinkedInIcon className="h-4 w-4 text-[#4285F4]" />
                <span>LinkedIn</span>
              </a>
            )}
        </div>
      </div>
    );
  }

  const upcomingEvents = filteredEvents.filter((e) => e.status === "upcoming");
  const pastEvents = filteredEvents.filter((e) => e.status === "past");

  const resetFilters = () => {
    setStatusFilter("all");
    setCategoryFilter("All");
    setSearchQuery("");
  };

  return (
    <div className="space-y-10">
      {/* Filter & Search Bar */}
      <div className="rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Status Tabs */}
          <div
            role="tablist"
            aria-label="Filter events by schedule status"
            className="inline-flex w-full flex-wrap gap-1.5 rounded-2xl border border-[#DADCE0] bg-white p-1.5 lg:w-auto"
          >
            {(
              [
                { value: "all", label: "All Events" },
                { value: "upcoming", label: "Upcoming" },
                { value: "past", label: "Past Archive" },
              ] as const
            ).map((tab) => {
              const active = statusFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setStatusFilter(tab.value)}
                  className={`press-feedback relative flex-1 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors lg:flex-none ${
                    active
                      ? "text-white"
                      : "text-[#5F6368] hover:text-[#202124]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="events-status-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.12 }
                          : { type: "spring", duration: 0.28, bounce: 0.12 }
                      }
                      className="absolute inset-0 rounded-xl bg-[#202124]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="events-search" className="sr-only">
              Search events
            </label>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#5F6368]" />
            <input
              id="events-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, topic, or tag..."
              className="h-11 w-full rounded-full border border-[#DADCE0] bg-white pr-4 pl-10 text-sm text-[#202124] placeholder:text-[#5F6368] focus:border-[#4285F4] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div
          className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#DADCE0] pt-4"
          aria-label="Filter events by category"
        >
          {CATEGORIES.map((category) => {
            const active = categoryFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setCategoryFilter(category)}
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#E8F0FE] text-[#1967D2] ring-1 ring-[#4285F4]/40"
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
      {filteredEvents.length === 0 ? (
        <div className="empty-state-enter flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#DADCE0] bg-[#F8F9FA] px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#5F6368] shadow-2xs">
            <EmptyStateIcon className="h-6 w-6" />
          </div>
          <h2 className="mt-5 font-display text-xl font-bold text-[#202124]">
            No matching events found
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#5F6368]">
            Try clearing your search query or switching back to all categories to view
            upcoming and past community events.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="press-feedback mt-6 inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1967D2]"
          >
            <ResetIcon className="h-4 w-4" />
            <span>Reset filters</span>
          </button>
        </div>
      ) : (
        <div className="space-y-14">
          {upcomingEvents.length > 0 && (
            <section aria-labelledby="upcoming-events-heading">
              <div className="mb-6 flex items-center justify-between gap-4">
                <h2
                  id="upcoming-events-heading"
                  className="font-display text-2xl font-bold tracking-tight text-[#202124]"
                >
                  Upcoming Events ({upcomingEvents.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.slug} event={event} />
                ))}
              </div>
            </section>
          )}

          {pastEvents.length > 0 && (
            <section aria-labelledby="past-events-heading">
              <div className="mb-6 flex items-center justify-between gap-4">
                <h2
                  id="past-events-heading"
                  className="font-display text-2xl font-bold tracking-tight text-[#202124]"
                >
                  Past Events Archive ({pastEvents.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {pastEvents.map((event) => (
                  <EventCard key={event.slug} event={event} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
