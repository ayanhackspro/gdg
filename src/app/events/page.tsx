import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalendarIcon,
} from "@/components/common/PremiumIcons";
import { getAllEvents } from "@/lib/content";
import { siteConfig } from "@/config/site";
import { EventsExplorer } from "@/components/events/EventsExplorer";
import { EventFormatsTabs } from "@/components/events/EventFormatsTabs";
import { SectionHeader } from "@/components/common/SectionHeader";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Workshops, hackathons, tech talks, and meetups from GDG on Campus at Amity University Patna.",
  alternates: { canonical: "/events" },
};

const ATTEND_STEPS = [
  {
    number: "01",
    title: "Watch for announcements",
    copy: "We post every confirmed date on our GDG chapter page, Instagram, and LinkedIn.",
    dot: "#4285F4",
  },
  {
    number: "02",
    title: "RSVP for free",
    copy: "Reserve your seat on gdg.community.dev so we can plan room size and setup.",
    dot: "#EA4335",
  },
  {
    number: "03",
    title: "Show up and build",
    copy: "Bring a laptop for workshops or hackathons. Questions are always welcome.",
    dot: "#34A853",
  },
];

export default function EventsPage() {
  const events = getAllEvents();

  return (
    <>
      {/* 1. Asymmetric Editorial Events Hero */}
      <section className="relative overflow-hidden border-b border-[#DADCE0] bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-22">
        <div
          className="io-dot-grid pointer-events-none absolute top-0 right-0 hidden h-full w-1/2 opacity-40 lg:block"
          aria-hidden="true"
        />

        <div className="container-editorial relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="animate-soft-rise inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1">
                <span className="h-2 w-2 rounded-full bg-[#EA4335]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
                  Events
                </span>
              </div>

              <h1 className="animate-soft-rise-delay-1 mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-[#202124] sm:text-5xl lg:text-[3.5rem]">
                Workshops, hackathons, and campus meetups.
              </h1>

              <p className="animate-soft-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[#5F6368] sm:text-lg">
                Practical sessions run by students at{" "}
                <strong className="font-semibold text-[#202124]">
                  Amity University Patna
                </strong>
                . All RSVPs and live event updates happen on our official GDG chapter
                page.
              </p>

              <div className="animate-soft-rise-delay-2 mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.links.officialGdgPlatform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#4285F4] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1967D2]"
                >
                  <span>Check GDG Chapter Page</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <Link
                  href="/join"
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F8F9FA]"
                >
                  <span>Join for alerts</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#DADCE0] pt-6 font-mono text-xs font-medium text-[#5F6368]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#34A853]" aria-hidden="true" />
                  Free for students
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#4285F4]" aria-hidden="true" />
                  On campus, Patna
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FBBC04]" aria-hidden="true" />
                  RSVP on GDG Portal
                </span>
              </div>
            </div>

            {/* Right Asymmetric Photo + Live Portal Card */}
            <div className="animate-soft-rise-delay-1 lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div
                  className="absolute -top-3 -left-3 z-0 h-20 w-20 rounded-3xl bg-[#EA4335]/20 sm:-top-5 sm:-left-5 sm:h-24 sm:w-24"
                  aria-hidden="true"
                />
                <div
                  className="absolute -right-3 -bottom-3 z-0 h-20 w-20 rounded-full bg-[#FBBC04]/30 sm:-right-5 sm:-bottom-5 sm:h-28 sm:w-28"
                  aria-hidden="true"
                />

                <div className="relative z-10 grid grid-cols-12 gap-3.5 sm:gap-4">
                  <div className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] shadow-sm">
                    <Image
                      src="/images/gallery-hackathon.jpg"
                      alt="Students collaborating around laptops and sticky notes during a hackathon"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                    <div className="absolute right-3 bottom-3 rounded-full border border-[#DADCE0] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#202124] backdrop-blur-xs">
                      <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#EA4335]" />
                      Build sprints &amp; labs
                    </div>
                  </div>

                  <div className="col-span-7 flex items-center gap-3 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4 sm:rounded-3xl sm:p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F0FE] text-[#1967D2]">
                      <CalendarIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5F6368]">
                        Schedule
                      </p>
                      <p className="truncate font-display text-sm font-bold text-[#202124] sm:text-base">
                        {events.length === 0
                          ? "Next date TBA"
                          : `${events.length} event${events.length === 1 ? "" : "s"}`}
                      </p>
                    </div>
                  </div>

                  <a
                    href={siteConfig.links.officialGdgPlatform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press-feedback col-span-5 flex flex-col justify-between rounded-2xl bg-[#202124] p-4 text-white hover:bg-[#4285F4] sm:rounded-3xl sm:p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-white/75">
                        RSVPs
                      </span>
                      <ArrowUpRightIcon className="h-4 w-4 text-white/80" />
                    </div>
                    <p className="mt-2 font-display text-sm font-bold sm:text-base">
                      GDG Portal
                    </p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Live Events Catalog / Empty State */}
      <section className="border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-22">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Chapter Schedule"
            accent="blue"
            title="Confirmed events and archive."
            description="Every confirmed session shows up here once announced."
          />

          <div className="mt-10">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-[#DADCE0] bg-white p-12 text-center text-sm text-[#5F6368]">
                  Loading events…
                </div>
              }
            >
              <EventsExplorer events={events} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* 3. Interactive Event Formats Switcher */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Session Formats"
            accent="yellow"
            title="What our events look like."
            description="Pick a format to see what happens during the session and what to bring."
          />

          <div className="mt-10">
            <EventFormatsTabs />
          </div>
        </div>
      </section>

      {/* 4. 3-Step How Attending Works */}
      <section className="border-t border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-22">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="How It Works"
            accent="green"
            title="How to attend a session."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ATTEND_STEPS.map((step) => (
              <div
                key={step.number}
                className="card-hover-lift rounded-2xl border border-[#DADCE0] bg-white p-7"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: step.dot }}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-semibold text-[#5F6368]">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[#202124]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                  {step.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <JoinCtaBanner />
    </>
  );
}
