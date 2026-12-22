import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ProjectStackIcon,
} from "@/components/common/PremiumIcons";
import { projectsData } from "@/data/projects";
import { siteConfig } from "@/config/site";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { ProjectTracksTabs } from "@/components/projects/ProjectTracksTabs";
import { SectionHeader } from "@/components/common/SectionHeader";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore student-built software projects, open-source tools, and prototypes from GDG on Campus – Amity University Patna.",
  alternates: { canonical: "/projects" },
};

const LISTING_STEPS = [
  {
    number: "01",
    title: "Build something real",
    copy: "Start at a hackathon, meetup, or on your own. Small working apps beat unfinished plans.",
    dot: "#4285F4",
  },
  {
    number: "02",
    title: "Share the link",
    copy: "Send your GitHub repo or live demo to an organiser after a session or via LinkedIn.",
    dot: "#FBBC04",
  },
  {
    number: "03",
    title: "Get listed here",
    copy: "We add verified builds with credits, stack tags, and direct links so other students can try them.",
    dot: "#34A853",
  },
];

export default function ProjectsPage() {
  return (
    <>
      {/* 1. Asymmetric Editorial Projects Hero */}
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
                <span className="h-2 w-2 rounded-full bg-[#34A853]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
                  Student Projects
                </span>
              </div>

              <h1 className="animate-soft-rise-delay-1 mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-[#202124] sm:text-5xl lg:text-[3.5rem]">
                From ideas to working software.
              </h1>

              <p className="animate-soft-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[#5F6368] sm:text-lg">
                Apps, open-source tools, and weekend prototypes built by students at{" "}
                <strong className="font-semibold text-[#202124]">
                  Amity University Patna
                </strong>
                . Less talk, more things people can actually open and use.
              </p>

              <div className="animate-soft-rise-delay-2 mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/join"
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#34A853] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:opacity-90"
                >
                  <span>Build with a team</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/resources"
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F8F9FA]"
                >
                  <span>Browse resources</span>
                  <ArrowRightIcon className="h-4 w-4 text-[#5F6368]" />
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#DADCE0] pt-6 font-mono text-xs font-medium text-[#5F6368]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#34A853]" aria-hidden="true" />
                  Verified student builds
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#4285F4]" aria-hidden="true" />
                  Repos &amp; live demos
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FBBC04]" aria-hidden="true" />
                  Built on campus
                </span>
              </div>
            </div>

            {/* Right Asymmetric Photo + Showcase Status Card */}
            <div className="animate-soft-rise-delay-1 lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div
                  className="absolute -top-3 -left-3 z-0 h-20 w-20 rounded-3xl bg-[#34A853]/20 sm:-top-5 sm:-left-5 sm:h-24 sm:w-24"
                  aria-hidden="true"
                />
                <div
                  className="absolute -right-3 -bottom-3 z-0 h-20 w-20 rounded-full bg-[#4285F4]/20 sm:-right-5 sm:-bottom-5 sm:h-28 sm:w-28"
                  aria-hidden="true"
                />

                <div className="relative z-10 grid grid-cols-12 gap-3.5 sm:gap-4">
                  <div className="group relative col-span-12 aspect-[16/10] overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] shadow-sm">
                    <Image
                      src="/images/gallery-workshop.jpg"
                      alt="Students working together on code during a hands-on workshop"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="card-hover-media object-cover"
                    />
                    <div className="absolute right-3 bottom-3 rounded-full border border-[#DADCE0] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#202124] backdrop-blur-xs">
                      <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#34A853]" />
                      Peer reviews &amp; build sessions
                    </div>
                  </div>

                  <div className="col-span-7 flex items-center gap-3 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4 sm:rounded-3xl sm:p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EA] text-[#137333]">
                      <ProjectStackIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5F6368]">
                        Showcase
                      </p>
                      <p className="truncate font-display text-sm font-bold text-[#202124] sm:text-base">
                        {projectsData.length === 0
                          ? "First builds coming"
                          : `${projectsData.length} project${projectsData.length === 1 ? "" : "s"}`}
                      </p>
                    </div>
                  </div>

                  <a
                    href={siteConfig.links.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press-feedback col-span-5 flex flex-col justify-between rounded-2xl bg-[#202124] p-4 text-white hover:bg-[#34A853] sm:rounded-3xl sm:p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-white/75">
                        Share
                      </span>
                      <ArrowUpRightIcon className="h-4 w-4 text-white/80" />
                    </div>
                    <p className="mt-2 font-display text-sm font-bold sm:text-base">
                      Submit a repo
                    </p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Live Project Directory / Empty State */}
      <section className="border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-22">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Project Directory"
            accent="green"
            title="Shipped by students."
            description="Every entry links straight to a real repo or working demo."
          />

          <div className="mt-10">
            <ProjectsExplorer projects={projectsData} />
          </div>
        </div>
      </section>

      {/* 3. Interactive Build Tracks Switcher */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Build Tracks"
            accent="blue"
            title="What students build here."
            description="Pick a track to see the usual stack and realistic weekend project ideas."
          />

          <div className="mt-10">
            <ProjectTracksTabs />
          </div>
        </div>
      </section>

      {/* 4. 3-Step How to Get Listed */}
      <section className="border-t border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-22">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Get Featured"
            accent="yellow"
            title="How to get your project listed."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {LISTING_STEPS.map((step) => (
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
