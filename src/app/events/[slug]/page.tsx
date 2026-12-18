import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  ClockIcon,
  InfoIcon,
  LocationPinIcon,
} from "@/components/common/PremiumIcons";
import {
  getAllEvents,
  getEventBySlug,
  getOrganizersByIds,
  getResourcesByIds,
} from "@/lib/content";
import { getGoogleColorStyles } from "@/lib/theme";
import { AccentBadge } from "@/components/common/Badge";
import { TeamCard } from "@/components/team/TeamCard";
import { ResourceCard } from "@/components/resources/ResourceCard";

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const events = getAllEvents();
  if (events.length === 0) {
    return [{ slug: "__no-events__" }];
  }
  return events.map((event) => ({
    slug: event.slug,
  }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) {
    return { title: "Event Not Found" };
  }
  return {
    title: event.title,
    description: event.shortDescription,
    alternates: { canonical: `/events/${event.slug}` },
    openGraph: {
      title: event.title,
      description: event.shortDescription,
      images: [{ url: event.coverImage, alt: event.coverAlt }],
    },
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const colors = getGoogleColorStyles(event.accentColor);
  const eventOrganizers = getOrganizersByIds(event.organizerIds);
  const relatedResources = getResourcesByIds(event.relatedResourceIds);

  return (
    <>
      {/* Top Breadcrumb & Title Header */}
      <section className="border-b border-[#DADCE0] bg-[#F8F9FA] py-10 sm:py-16">
        <div className="container-editorial">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5F6368] transition-colors hover:text-[#202124]"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Back to all events</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <AccentBadge accent={event.accentColor}>{event.category}</AccentBadge>
                <span className="rounded-full border border-[#DADCE0] bg-white px-3 py-1 font-mono text-xs text-[#5F6368]">
                  AY {event.academicYear}
                </span>
                <span className="rounded-full border border-[#DADCE0] bg-white px-3 py-1 font-mono text-xs capitalize text-[#202124]">
                  {event.status}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#202124] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                {event.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#5F6368] sm:text-lg">
                {event.fullDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {event.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#DADCE0] bg-white px-3 py-1 font-mono text-xs text-[#202124]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Event Logistics & Registration Card */}
            <aside
              id="registration"
              className="rounded-3xl border border-[#DADCE0] bg-white p-6 shadow-xs sm:p-7 lg:col-span-5"
            >
              <h2 className="font-display text-lg font-bold text-[#202124]">
                Event Details
              </h2>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4285F4]" />
                  <div>
                    <dt className="font-mono text-xs uppercase text-[#5F6368]">Date</dt>
                    <dd className="font-medium text-[#202124]">{event.date}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#34A853]" />
                  <div>
                    <dt className="font-mono text-xs uppercase text-[#5F6368]">Time</dt>
                    <dd className="font-medium text-[#202124]">{event.time}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <LocationPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#EA4335]" />
                  <div>
                    <dt className="font-mono text-xs uppercase text-[#5F6368]">Venue</dt>
                    <dd className="font-medium text-[#202124]">{event.venue}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-[#DADCE0] pt-5">
                {event.registrationUrl ? (
                  <a
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`press-feedback flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white hover:opacity-90 ${colors.bgSolid}`}
                  >
                    <span>{event.registrationLabel || "Register for Event"}</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-start gap-2.5 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-3.5 text-xs leading-relaxed text-[#5F6368]">
                      <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4285F4]" />
                      <span>
                        {event.status === "upcoming"
                          ? `${
                              event.registrationLabel || "Registration link pending"
                            }. Organizers can set registrationUrl in src/data/events.ts.`
                          : "This archived event has concluded. Explore related resources and session notes below."}
                      </span>
                    </div>
                    <Link
                      href="/join"
                      className="press-feedback flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#4285F4] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1967D2]"
                    >
                      <span>Join Community for Event Alerts</span>
                    </Link>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Cover Photograph */}
      <section className="py-10 sm:py-14">
        <div className="container-editorial">
          <div className="relative aspect-[21/9] overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8F9FA]">
            <Image
              src={event.coverImage}
              alt={event.coverAlt}
              fill
              priority
              sizes="(max-width: 1240px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Event Schedule */}
      {event.schedule.length > 0 && (
        <section className="py-10 sm:py-14">
          <div className="container-editorial">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
              Event Schedule
            </h2>
            <div className="mt-8 space-y-4">
              {event.schedule.map((item, idx) => (
                <div
                  key={`${item.time}-${idx}`}
                  className="flex flex-col gap-3 rounded-2xl border border-[#DADCE0] bg-white p-5 sm:flex-row sm:items-start sm:gap-8 sm:p-6"
                >
                  <div className="shrink-0 sm:w-28">
                    <span className="inline-block rounded-full bg-[#E8F0FE] px-3 py-1 font-mono text-xs font-semibold text-[#1967D2]">
                      {item.time}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#202124]">
                      {item.title}
                    </h3>
                    {item.speaker && (
                      <p className="mt-0.5 text-xs font-semibold text-[#137333]">
                        {item.speaker}
                      </p>
                    )}
                    {item.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5F6368]">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Organizers */}
      {eventOrganizers.length > 0 && (
        <section className="border-t border-[#DADCE0] bg-[#F8F9FA] py-14 sm:py-20">
          <div className="container-editorial">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
              Event Organizers
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {eventOrganizers.map((org) => (
                <TeamCard key={org.id} member={org} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Photographs */}
      {event.galleryImages.length > 0 && (
        <section className="border-t border-[#DADCE0] py-14 sm:py-20">
          <div className="container-editorial">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
              Related Photographs
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {event.galleryImages.map((img, index) => (
                <figure
                  key={`${img.src}-${index}`}
                  className="overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8F9FA]"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  {img.caption && (
                    <figcaption className="border-t border-[#DADCE0] bg-white px-5 py-3 text-xs text-[#5F6368]">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Resources */}
      {relatedResources.length > 0 && (
        <section className="border-t border-[#DADCE0] bg-[#F8F9FA] py-14 sm:py-20">
          <div className="container-editorial">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
              Related Resources
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedResources.map((res) => (
                <ResourceCard key={res.id} resource={res} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
