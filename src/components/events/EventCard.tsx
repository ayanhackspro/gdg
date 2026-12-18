import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  ClockIcon,
  LocationPinIcon,
} from "@/components/common/PremiumIcons";
import type { CommunityEvent } from "@/types";
import { getGoogleColorStyles } from "@/lib/theme";
import { AccentBadge } from "@/components/common/Badge";

interface EventCardProps {
  event: CommunityEvent;
  layout?: "vertical" | "featured";
}

export function EventCard({ event, layout = "vertical" }: EventCardProps) {
  const colors = getGoogleColorStyles(event.accentColor);
  const isFeatured = layout === "featured";

  return (
    <article
      className={`card-hover-lift group flex flex-col overflow-hidden rounded-3xl border border-[#DADCE0] bg-white hover:border-[#202124]/25 hover:shadow-md ${
        isFeatured ? "lg:grid lg:grid-cols-12" : ""
      }`}
    >
      {/* Cover Image */}
      <Link
        href={`/events/${event.slug}`}
        className={`relative block overflow-hidden bg-[#F8F9FA] ${
          isFeatured
            ? "aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[300px]"
            : "aspect-[16/10]"
        }`}
      >
        <Image
          src={event.coverImage}
          alt={event.coverAlt}
          fill
          sizes={
            isFeatured
              ? "(max-width: 1024px) 100vw, 45vw"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          }
          className="card-hover-media object-cover"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <AccentBadge accent={event.accentColor}>{event.category}</AccentBadge>
        </div>
      </Link>

      {/* Event Content */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 ${
          isFeatured ? "lg:col-span-7 lg:p-8" : ""
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#5F6368]">
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon className="h-3.5 w-3.5 text-[#4285F4]" />
              {event.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="h-3.5 w-3.5 text-[#34A853]" />
              {event.time}
            </span>
          </div>

          <h3
            className={`mt-3 font-display font-bold tracking-tight text-[#202124] transition-colors group-hover:text-[#1967D2] ${
              isFeatured ? "text-2xl sm:text-[1.75rem]" : "text-xl"
            }`}
          >
            <Link href={`/events/${event.slug}`} className="focus:outline-none">
              {event.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#5F6368] sm:text-[15px]">
            {event.shortDescription}
          </p>

          <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#5F6368]">
            <LocationPinIcon className="h-3.5 w-3.5 shrink-0 text-[#EA4335]" />
            <span>{event.venue}</span>
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DADCE0]/70 pt-4">
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1967D2] transition-colors hover:text-[#202124]"
          >
            <span>Event details</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          {event.status === "upcoming" &&
            (event.registrationUrl ? (
              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`press-feedback inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white hover:opacity-90 ${colors.bgSolid}`}
              >
                <span>Register</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            ) : (
              <Link
                href={`/events/${event.slug}#registration`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-medium text-[#202124] transition-colors hover:bg-[#F1F3F4]"
              >
                <span>Registration info</span>
              </Link>
            ))}
        </div>
      </div>
    </article>
  );
}
