import React from "react";
import Image from "next/image";
import {
  ArrowUpRightIcon,
  CodeBracketIcon,
  UsersIcon,
} from "@/components/common/PremiumIcons";
import type { CommunityProject } from "@/types";
import { AccentBadge } from "@/components/common/Badge";
import { getGoogleColorStyles } from "@/lib/theme";

interface ProjectCardProps {
  project: CommunityProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const colors = getGoogleColorStyles(project.accentColor);

  return (
    <article className="card-hover-lift group flex flex-col overflow-hidden rounded-3xl border border-[#DADCE0] bg-white hover:border-[#202124]/25 hover:shadow-md">
      {/* Visual Preview */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-[#DADCE0]/70 bg-[#F8F9FA]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="card-hover-media object-cover"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <AccentBadge accent={project.accentColor}>{project.category}</AccentBadge>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-xl font-bold tracking-tight text-[#202124]">
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#5F6368]">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#5F6368]">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#DADCE0] bg-[#F8F9FA] px-2.5 py-1 font-mono text-xs text-[#202124]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Contributors */}
          <div className="mt-4 flex items-start gap-2 text-xs text-[#5F6368]">
            <UsersIcon className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${colors.text}`} />
            <span>
              {project.contributors
                .map((c) => `${c.name} (${c.role})`)
                .join(" · ")}
            </span>
          </div>
        </div>

        {/* Links / Actions */}
        {(project.githubUrl || project.liveDemoUrl) && (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#DADCE0]/70 pt-4">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press-feedback inline-flex items-center gap-1.5 rounded-full border border-[#DADCE0] bg-white px-4 py-2 text-xs font-semibold text-[#202124] hover:bg-[#F8F9FA]"
              >
                <CodeBracketIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`press-feedback inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white hover:opacity-90 ${colors.bgSolid}`}
              >
                <span>Live Demo</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        )}
      </div>
    </article>
  );
}
