import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  CalendarIcon,
} from "@/components/common/PremiumIcons";
import type { LearningResource } from "@/types";
import { AccentBadge } from "@/components/common/Badge";

interface ResourceCardProps {
  resource: LearningResource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <article className="card-hover-lift group flex flex-col overflow-hidden rounded-3xl border border-[#DADCE0] bg-white hover:border-[#202124]/25 hover:shadow-md">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-[#DADCE0]/70 bg-[#F8F9FA]">
        <Image
          src={resource.thumbnail}
          alt={resource.thumbnailAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="card-hover-media object-cover"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <AccentBadge accent={resource.accentColor}>{resource.category}</AccentBadge>
          {resource.level && (
            <span className="rounded-full border border-[#DADCE0] bg-white/95 px-2.5 py-0.5 text-[11px] font-medium text-[#202124]">
              {resource.level}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-lg font-bold tracking-tight text-[#202124]">
            {resource.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
            {resource.description}
          </p>

          {resource.relatedEventSlug && resource.relatedEventTitle && (
            <div className="mt-4">
              <Link
                href={`/events/${resource.relatedEventSlug}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5F6368] transition-colors hover:text-[#1967D2]"
              >
                <CalendarIcon className="h-3.5 w-3.5 shrink-0 text-[#4285F4]" />
                <span>Related: {resource.relatedEventTitle}</span>
              </Link>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#DADCE0]/70 pt-4">
          <a
            href={resource.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press-feedback inline-flex items-center gap-1.5 text-sm font-semibold text-[#1967D2] hover:text-[#202124]"
          >
            <span>Open resource</span>
            <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
