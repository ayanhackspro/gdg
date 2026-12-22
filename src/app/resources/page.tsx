import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  LearnPillarIcon,
} from "@/components/common/PremiumIcons";
import { resourcesData } from "@/data/resources";
import { siteConfig } from "@/config/site";
import { ResourcesExplorer } from "@/components/resources/ResourcesExplorer";
import { LearningPathsTabs } from "@/components/resources/LearningPathsTabs";
import { SectionHeader } from "@/components/common/SectionHeader";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Official Google developer docs, guides, and learning links for students at Amity University Patna.",
  alternates: { canonical: "/resources" },
};

const STUDY_TIPS = [
  {
    number: "01",
    title: "Start with the official docs",
    copy: "Docs stay current when frameworks update. Bookmark them before jumping into long videos.",
    dot: "#4285F4",
  },
  {
    number: "02",
    title: "Build one small thing",
    copy: "Turn every guide you read into a tiny working repo — even a single page counts.",
    dot: "#FBBC04",
  },
  {
    number: "03",
    title: "Ask when you get stuck",
    copy: "Bring the error message or repo link to our next meetup. Debugging together saves hours.",
    dot: "#34A853",
  },
];

export default function ResourcesPage() {
  const categoryCount = new Set(resourcesData.map((r) => r.category)).size;

  return (
    <>
      {/* 1. Asymmetric Editorial Resources Hero */}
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
                <span className="h-2 w-2 rounded-full bg-[#FBBC04]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
                  Learning Library
                </span>
              </div>

              <h1 className="animate-soft-rise-delay-1 mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-[#202124] sm:text-5xl lg:text-[3.5rem]">
                Docs, guides, and places to start.
              </h1>

              <p className="animate-soft-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[#5F6368] sm:text-lg">
                Handpicked official Google developer docs and learning links worth
                bookmarking — no filler tutorials, no sign-up walls.
              </p>

              <div className="animate-soft-rise-delay-2 mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#library"
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#202124] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#4285F4]"
                >
                  <span>Browse library</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <Link
                  href="/roadmaps"
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F8F9FA]"
                >
                  <span>Full roadmap guides</span>
                  <ArrowRightIcon className="h-4 w-4 text-[#5F6368]" />
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#DADCE0] pt-6 font-mono text-xs font-medium text-[#5F6368]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FBBC04]" aria-hidden="true" />
                  {resourcesData.length} official guides
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#4285F4]" aria-hidden="true" />
                  {categoryCount} categories
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#34A853]" aria-hidden="true" />
                  Free &amp; public
                </span>
              </div>
            </div>

            {/* Right Asymmetric Photo + Official Docs Card */}
            <div className="animate-soft-rise-delay-1 lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div
                  className="absolute -top-3 -left-3 z-0 h-20 w-20 rounded-3xl bg-[#FBBC04]/30 sm:-top-5 sm:-left-5 sm:h-24 sm:w-24"
                  aria-hidden="true"
                />
                <div
                  className="absolute -right-3 -bottom-3 z-0 h-20 w-20 rounded-full bg-[#EA4335]/15 sm:-right-5 sm:-bottom-5 sm:h-28 sm:w-28"
                  aria-hidden="true"
                />

                <div className="relative z-10 grid grid-cols-12 gap-3.5 sm:gap-4">
                  <div className="group relative col-span-12 aspect-[16/10] overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] shadow-sm">
                    <Image
                      src="/images/gallery-meetup.jpg"
                      alt="Students discussing web development docs and projects together"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="card-hover-media object-cover"
                    />
                    <div className="absolute right-3 bottom-3 rounded-full border border-[#DADCE0] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#202124] backdrop-blur-xs">
                      <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#FBBC04]" />
                      Official Google docs &amp; labs
                    </div>
                  </div>

                  <div className="col-span-7 flex items-center gap-3 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4 sm:rounded-3xl sm:p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF7E0] text-[#B06000]">
                      <LearnPillarIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5F6368]">
                        Library
                      </p>
                      <p className="truncate font-display text-sm font-bold text-[#202124] sm:text-base">
                        {resourcesData.length} verified links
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
                        Updates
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

      {/* 2. Filterable Resource Directory */}
      <section
        id="library"
        className="scroll-mt-20 border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-22"
      >
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Resource Library"
            accent="yellow"
            title="Filter by topic or search."
            description="Every link opens directly on the official documentation site."
          />

          <div className="mt-10">
            <ResourcesExplorer resources={resourcesData} />
          </div>
        </div>
      </section>

      {/* 3. Interactive Starter Learning Paths */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Starter Roadmaps"
            accent="blue"
            title="Not sure where to start?"
            description="Pick a track to follow a simple three-step reading order."
          />

          <div className="mt-10">
            <LearningPathsTabs />
          </div>
        </div>
      </section>

      {/* 4. 3 Practical Study Tips */}
      <section className="border-t border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-22">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Study Notes"
            accent="green"
            title="How to get more out of these docs."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {STUDY_TIPS.map((tip) => (
              <div
                key={tip.number}
                className="card-hover-lift rounded-2xl border border-[#DADCE0] bg-white p-7"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: tip.dot }}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-semibold text-[#5F6368]">
                    {tip.number}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[#202124]">
                  {tip.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                  {tip.copy}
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
