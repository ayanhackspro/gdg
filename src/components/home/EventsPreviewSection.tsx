import React from "react";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, CalendarIcon } from "@/components/common/PremiumIcons";
import { InstagramIcon, LinkedInIcon } from "@/components/common/BrandIcons";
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
          title="Workshops, hackathons, and campus meetups."
          description="Check our official GDG page for confirmed dates, RSVPs, and upcoming sessions at Amity University Patna."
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
                No upcoming events posted yet.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5F6368] sm:text-base">
                Join our GDG chapter page to get alerts whenever we announce the next
                workshop, hackathon, or meetup.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <a
                href={siteConfig.links.officialGdgPlatform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="press-feedback inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-[#4285F4] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1967D2]"
              >
                <span>Check GDG Chapter Page</span>
                <ArrowUpRightIcon className="h-4 w-4" />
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
