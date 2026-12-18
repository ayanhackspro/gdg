import React from "react";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, CalendarIcon } from "@/components/common/PremiumIcons";
import { siteConfig } from "@/config/site";
import { getPastEvents, getUpcomingEvents } from "@/lib/content";
import { SectionHeader } from "@/components/common/SectionHeader";
import { EventCard } from "@/components/events/EventCard";
import { Reveal } from "@/components/common/MotionPrimitives";

export function EventsPreviewSection() {
  const upcoming = getUpcomingEvents();
  const past = getPastEvents().slice(0, 2);
  const hasEvents = upcoming.length > 0 || past.length > 0;

  const leadUpcoming = upcoming[0];
  const secondaryUpcoming = upcoming.slice(1, 3);

  return (
    <section className="border-t border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-24">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Events"
          accent="blue"
          title="Workshops, buildathons, and campus sessions."
          description="Follow our official GDG chapter portal for confirmed dates, RSVPs, and upcoming hands-on sessions at Amity University Patna."
          action={
            <Link
              href="/events"
              className="press-feedback inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1967D2]"
            >
              <span>View all events</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }
        />

        {!hasEvents ? (
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#DADCE0] bg-white p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-[#1967D2]">
                <CalendarIcon className="h-4 w-4" />
                <span>Live Chapter Schedule</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#202124]">
                No upcoming events posted here yet.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5F6368] sm:text-base">
                Join our official Google Developer Groups chapter page to get notified
                as soon as new workshops, hackathons, and meetups are announced.
              </p>
            </div>
            <a
              href={siteConfig.links.officialGdgPlatform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="press-feedback inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-[#4285F4] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1967D2]"
            >
              <span>Check GDG Chapter Page</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <>
            {upcoming.length > 0 && (
              <div className="mt-12">
                <div className="mb-5 flex items-center gap-2.5">
                  <CalendarIcon className="h-4 w-4 text-[#4285F4]" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#202124]">
                    Upcoming Events
                  </h3>
                </div>

                {leadUpcoming && (
                  <Reveal>
                    <EventCard event={leadUpcoming} layout="featured" />
                  </Reveal>
                )}

                {secondaryUpcoming.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {secondaryUpcoming.map((event, idx) => (
                      <Reveal key={event.slug} delay={idx * 0.08}>
                        <EventCard event={event} />
                      </Reveal>
                    ))}
                  </div>
                )}
              </div>
            )}

            {past.length > 0 && (
              <div className="mt-14">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#5F6368]" aria-hidden="true" />
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                      Past Events Archive
                    </h3>
                  </div>
                  <Link
                    href="/events?status=past"
                    className="text-xs font-semibold text-[#1967D2] hover:underline"
                  >
                    Explore archive →
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {past.map((event, idx) => (
                    <Reveal key={event.slug} delay={idx * 0.08}>
                      <EventCard event={event} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
