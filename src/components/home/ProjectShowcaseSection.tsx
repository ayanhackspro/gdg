import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/PremiumIcons";
import { getFeaturedProjects } from "@/lib/content";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/common/MotionPrimitives";

export function ProjectShowcaseSection() {
  const featured = getFeaturedProjects();

  if (featured.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-24">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Project Showcase"
          accent="green"
          title="From ideas to impact."
          description="Student-built tools, experiments, and open prototypes created through the community."
          action={
            <Link
              href="/projects"
              className="press-feedback inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 py-2.5 text-sm font-semibold text-[#202124] hover:bg-[#F1F3F4]"
            >
              <span>Explore all projects</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
