import React from "react";
import Image from "next/image";
import { GlobeIcon } from "@/components/common/PremiumIcons";
import { GitHubIcon, LinkedInIcon } from "@/components/common/BrandIcons";
import type { TeamMember } from "@/types";
import { getGoogleColorStyles } from "@/lib/theme";

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  const colors = getGoogleColorStyles(member.accentColor);
  const hasSocials = Boolean(
    member.socials.linkedin || member.socials.github || member.socials.website
  );

  return (
    <article className="card-hover-lift group flex h-full flex-col justify-between rounded-2xl border border-[#DADCE0]/90 bg-white p-7 hover:border-[#202124]/20 hover:shadow-[0_10px_30px_-10px_rgba(32,33,36,0.08)]">
      <div>
        {/* Minimal Identity Header */}
        <div className="flex items-center gap-4">
          {member.photo ? (
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#DADCE0] bg-[#F8F9FA]">
              <Image
                src={member.photo}
                alt={member.photoAlt || member.name}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
          ) : (
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border ${colors.border} ${colors.bgSoft}`}
              aria-hidden="true"
            >
              <span className={`font-display text-base font-semibold tracking-tight ${colors.text}`}>
                {member.initials}
              </span>
            </div>
          )}

          <div className="min-w-0">
            <h3 className="truncate font-display text-lg font-bold tracking-tight text-[#202124]">
              {member.name}
            </h3>
            <p className="mt-0.5 inline-flex items-center gap-2 text-xs font-medium text-[#5F6368]">
              <span className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} aria-hidden="true" />
              <span className="truncate">{member.role}</span>
            </p>
          </div>
        </div>

        {/* Concise Editorial Bio */}
        <p className="mt-5 text-sm leading-relaxed text-[#5F6368]">
          {member.bio}
        </p>
      </div>

      {/* Subtle Typographic Footer */}
      {(member.focusAreas?.length || hasSocials) && (
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#DADCE0]/60 pt-4">
          {member.focusAreas && member.focusAreas.length > 0 ? (
            <p className="truncate text-xs font-medium text-[#5F6368]">
              {member.focusAreas.join(" · ")}
            </p>
          ) : (
            <span />
          )}

          {hasSocials && (
            <div className="flex shrink-0 items-center gap-1.5">
              {member.socials.linkedin && (
                <a
                  href={member.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5F6368] transition-colors hover:bg-[#F8F9FA] hover:text-[#1967D2]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {member.socials.github && (
                <a
                  href={member.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on GitHub`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5F6368] transition-colors hover:bg-[#F8F9FA] hover:text-[#202124]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {member.socials.website && (
                <a
                  href={member.socials.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} personal website`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5F6368] transition-colors hover:bg-[#F8F9FA] hover:text-[#137333]"
                >
                  <GlobeIcon className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
