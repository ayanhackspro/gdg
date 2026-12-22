import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ProjectStackIcon,
} from "@/components/common/PremiumIcons";
import { GoogleMark } from "@/components/common/GoogleMark";
import {
  getAllRoadmaps,
  getRelatedRoadmaps,
  getRoadmapBySlug,
} from "@/lib/content";
import { getGoogleColorStyles } from "@/lib/theme";
import { siteConfig } from "@/config/site";
import { RoadmapChecklist } from "@/components/roadmaps/RoadmapChecklist";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";

interface RoadmapDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllRoadmaps().map((roadmap) => ({
    slug: roadmap.slug,
  }));
}

export async function generateMetadata({
  params,
}: RoadmapDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const roadmap = getRoadmapBySlug(slug);
  if (!roadmap) {
    return { title: "Roadmap Not Found" };
  }

  return {
    title: `${roadmap.title} Roadmap`,
    description: roadmap.tagline,
    alternates: { canonical: `/roadmaps/${roadmap.slug}` },
    openGraph: {
      title: `${roadmap.title} — GDG on Campus Roadmap`,
      description: roadmap.tagline,
      url: `${siteConfig.url}/roadmaps/${roadmap.slug}`,
      type: "article",
    },
  };
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export default async function RoadmapDetailPage({
  params,
}: RoadmapDetailPageProps) {
  const { slug } = await params;
  const roadmap = getRoadmapBySlug(slug);

  if (!roadmap) {
    notFound();
  }

  const colors = getGoogleColorStyles(roadmap.accentColor);
  const related = getRelatedRoadmaps(roadmap.relatedSlugs);
  const totalSteps = roadmap.phases.reduce(
    (acc, phase) => acc + phase.learnItems.length,
    0
  );

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `${roadmap.title} Roadmap — GDG on Campus Amity University Patna`,
    description: roadmap.overview,
    url: `${siteConfig.url}/roadmaps/${roadmap.slug}`,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/gdg-mark.svg`,
      },
    },
    proficiencyLevel: roadmap.level,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd),
        }}
      />

      {/* Print-only GDG on Campus Letterhead */}
      <div className="print-only hidden border-b border-[#DADCE0] px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <GoogleMark size={32} />
            <div>
              <p className="font-display text-sm font-bold text-[#202124]">
                {siteConfig.name}
              </p>
              <p className="font-mono text-[10px] text-[#5F6368]">
                Chapter Roadmap Guide · AY {siteConfig.academicYear}
              </p>
            </div>
          </div>
          <span className="font-mono text-[10px] text-[#5F6368]">
            {siteConfig.url}/roadmaps/{roadmap.slug}
          </span>
        </div>
      </div>

      {/* Four-color GDG top hairline */}
      <div className="grid h-1.5 w-full grid-cols-4" aria-hidden="true">
        <div className="bg-[#4285F4]" />
        <div className="bg-[#EA4335]" />
        <div className="bg-[#FBBC04]" />
        <div className="bg-[#34A853]" />
      </div>

      {/* 1. Branded Editorial Hero + Connected Phase Rail */}
      <section className="relative overflow-hidden border-b border-[#DADCE0] bg-white pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div
          className="io-dot-grid print-hide pointer-events-none absolute top-0 right-0 hidden h-full w-1/2 opacity-40 lg:block"
          aria-hidden="true"
        />

        <div className="container-editorial relative z-10">
          <div className="print-hide flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/roadmaps"
              className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-4 py-1.5 text-xs font-semibold text-[#202124] transition-colors hover:bg-white"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              <span>All roadmaps</span>
            </Link>

            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-[#5F6368]">
              <GoogleMark size={22} />
              <span>GDG on Campus · Amity University Patna</span>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Main Title */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3.5 py-1 font-mono text-xs font-semibold ${colors.bgSoft} ${colors.text}`}
                >
                  {roadmap.category}
                </span>
                <span className="rounded-full border border-[#DADCE0] bg-white px-3 py-1 font-mono text-xs text-[#202124]">
                  {roadmap.level}
                </span>
                <span className="rounded-full border border-[#DADCE0] bg-white px-3 py-1 font-mono text-xs text-[#5F6368]">
                  {roadmap.readTime}
                </span>
              </div>

              <h1 className="animate-soft-rise mt-5 font-display text-4xl leading-[1.04] font-extrabold tracking-tight text-[#202124] sm:text-5xl lg:text-[3.5rem]">
                {roadmap.title}
              </h1>

              <p className="animate-soft-rise-delay-1 mt-4 max-w-2xl text-base leading-relaxed text-[#5F6368] sm:text-lg">
                {roadmap.overview}
              </p>

              <div className="print-hide animate-soft-rise-delay-2 mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#roadmap-phases"
                  className={`press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white hover:opacity-90 ${colors.bgSolid}`}
                >
                  <span>Start Phase 01</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
                  href={`/roadmaps/${roadmap.slug}.pdf`}
                  download={`GDG-AUP-${roadmap.slug}-roadmap.pdf`}
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F8F9FA]"
                >
                  <span>Download PDF</span>
                </a>
                <a
                  href="#starter-project"
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-transparent px-4 py-3 text-sm font-semibold text-[#5F6368] hover:text-[#202124]"
                >
                  <span>Final project</span>
                </a>
              </div>
            </div>

            {/* Right Dark Contrast Snapshot Card */}
            <aside className="overflow-hidden rounded-3xl border border-[#202124] bg-[#202124] text-white lg:col-span-5">
              <div className="flex items-center justify-between border-b border-white/12 px-6 py-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/70">
                  Track Snapshot
                </span>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: colors.hex }}
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-2 border-b border-white/12">
                <div className="border-r border-white/12 px-6 py-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                    Phases
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-white">
                    {roadmap.phases.length}
                  </p>
                </div>
                <div className="px-6 py-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                    Checkable steps
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-white">
                    {totalSteps}
                  </p>
                </div>
              </div>

              <dl className="space-y-4 p-6 text-sm">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                    Who it&apos;s for
                  </dt>
                  <dd className="mt-1 leading-relaxed text-white/85">
                    {roadmap.whoIsThisFor}
                  </dd>
                </div>
                <div className="border-t border-white/12 pt-4">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                    End goal
                  </dt>
                  <dd className="mt-1 leading-relaxed font-medium text-white">
                    {roadmap.endGoal}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          {/* Connected Subway-Map Phase Rail */}
          <div className="print-hide relative mt-10 rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-4 sm:p-5">
            <div
              className="pointer-events-none absolute top-[44px] right-10 left-10 hidden h-[2px] lg:block"
              style={{
                background: `linear-gradient(90deg, ${colors.hex}35, ${colors.hex}, ${colors.hex}35)`,
              }}
              aria-hidden="true"
            />
            <div
              className={`grid grid-cols-1 gap-2.5 sm:grid-cols-2 ${
                roadmap.phases.length === 5
                  ? "lg:grid-cols-5"
                  : "lg:grid-cols-4"
              }`}
            >
              {roadmap.phases.map((phase) => (
                <a
                  key={phase.number}
                  href={`#phase-${phase.number}`}
                  className="card-hover-lift group relative flex items-start gap-3 rounded-2xl border border-[#DADCE0] bg-white p-3.5 hover:border-[#202124]/25 lg:flex-col lg:gap-2.5"
                >
                  <div className="flex items-center justify-between lg:w-full">
                    <span
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white"
                      style={{ backgroundColor: colors.hex }}
                    >
                      {phase.number}
                    </span>
                    <span className="hidden font-mono text-[10px] text-[#5F6368] lg:inline">
                      {phase.timeframe}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm leading-snug font-bold text-[#202124] group-hover:text-[#1967D2]">
                      {phase.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[#5F6368] lg:hidden">
                      {phase.timeframe}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Rules Strip */}
      <section className="border-b border-[#DADCE0] bg-[#F8F9FA] py-12 sm:py-14">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
              4 Rules Before You Start
            </p>
            <span
              className="h-1.5 w-12 rounded-full"
              style={{ backgroundColor: colors.hex }}
              aria-hidden="true"
            />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {roadmap.corePrinciples.map((principle, idx) => (
              <div
                key={principle}
                className="print-card card-hover-lift rounded-2xl border border-[#DADCE0] bg-white p-5"
              >
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-bold ${colors.bgSoft} ${colors.text}`}
                >
                  0{idx + 1}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[#202124]">
                  {principle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Sticky TOC Sidebar + Connected Vertical Phase Spine */}
      <section id="roadmap-phases" className="scroll-mt-20 py-14 sm:py-20">
        <div className="container-editorial">
          <div className="mb-9 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
              Interactive Step-by-Step Guide
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
              Follow the phases in order.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5F6368] sm:text-base">
              Tick steps off as you actually build them. Click any phase number
              on desktop to mark the whole phase done.
            </p>
          </div>

          <RoadmapChecklist
            slug={roadmap.slug}
            title={roadmap.title}
            accentColor={roadmap.accentColor}
            phases={roadmap.phases}
          />
        </div>
      </section>

      {/* 4. Dark Starter Project Brief + Mistakes to Skip */}
      <section
        id="starter-project"
        className="scroll-mt-20 border-t border-b border-[#DADCE0] bg-[#F8F9FA] py-14 sm:py-20"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Dark Starter Project Card */}
            <div className="print-card flex flex-col justify-between rounded-[2rem] border border-[#202124] bg-[#202124] p-7 text-white sm:p-9 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                      style={{ backgroundColor: colors.hex }}
                    >
                      <ProjectStackIcon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white/70">
                      Final Build Checkpoint
                    </span>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-white/80">
                    {roadmap.starterProject.deliverables.length} deliverables
                  </span>
                </div>

                <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {roadmap.starterProject.title}
                </h2>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                  {roadmap.starterProject.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/12 pt-6 text-sm leading-relaxed text-white/90">
                  {roadmap.starterProject.deliverables.map((item, idx) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold text-white"
                        style={{ backgroundColor: colors.hex }}
                      >
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="print-hide mt-7 flex flex-wrap items-center gap-3 border-t border-white/12 pt-6">
                <Link
                  href="/projects"
                  className="press-feedback inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#202124] hover:bg-[#E8F0FE] sm:text-sm"
                >
                  <span>See Student Projects</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/join"
                  className="press-feedback inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-white hover:bg-white/10 sm:text-sm"
                >
                  <span>Find teammates</span>
                </Link>
              </div>
            </div>

            {/* Mistakes to skip */}
            <div className="print-card rounded-[2rem] border border-[#EA4335]/30 bg-white p-7 sm:p-9 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE8E6] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C5221F]">
                <span
                  className="h-2 w-2 rounded-full bg-[#EA4335]"
                  aria-hidden="true"
                />
                Skip These Mistakes
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#202124]">
                What slows most people down.
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#202124]">
                {roadmap.commonMistakes.map((mistake) => (
                  <li
                    key={mistake}
                    className="flex items-start gap-3 rounded-2xl border border-[#DADCE0]/70 bg-[#F8F9FA] p-3.5"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#EA4335]"
                      aria-hidden="true"
                    />
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Official Documentation Links */}
      <section className="py-14 sm:py-20">
        <div className="container-editorial">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                Official Documentation
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
                Bookmark these links.
              </h2>
            </div>
            <Link
              href="/resources"
              className="print-hide text-sm font-semibold text-[#1967D2] hover:underline"
            >
              See full resource library →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {roadmap.resources.map((res) => {
              const host = getHostname(res.url);
              return (
                <a
                  key={res.url}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-hover-lift group flex items-center justify-between gap-4 rounded-2xl border border-[#DADCE0] bg-white p-5 hover:border-[#202124]/25"
                >
                  <div className="min-w-0">
                    {host && (
                      <span className="inline-block rounded-md bg-[#F8F9FA] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#5F6368]">
                        {host}
                      </span>
                    )}
                    <p className="mt-2 font-display text-base font-bold text-[#202124] group-hover:text-[#1967D2]">
                      {res.label}
                    </p>
                    <p className="mt-1 text-sm text-[#5F6368]">{res.note}</p>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#5F6368] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1967D2]" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Related Roadmaps */}
      {related.length > 0 && (
        <section className="print-hide border-t border-[#DADCE0] bg-[#F8F9FA] py-14 sm:py-20">
          <div className="container-editorial">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                  Next Up
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#202124]">
                  Pair this with another track.
                </h2>
              </div>
              <Link
                href="/roadmaps"
                className="text-sm font-semibold text-[#1967D2] hover:underline"
              >
                All roadmaps →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((item) => {
                const itemColors = getGoogleColorStyles(item.accentColor);
                return (
                  <Link
                    key={item.slug}
                    href={`/roadmaps/${item.slug}`}
                    className="card-hover-lift group flex flex-col overflow-hidden rounded-3xl border border-[#DADCE0] bg-white hover:border-[#202124]/25"
                  >
                    <div
                      className="h-1.5 w-full shrink-0"
                      style={{ backgroundColor: itemColors.hex }}
                      aria-hidden="true"
                    />
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <span
                          className={`inline-block rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${itemColors.bgSoft} ${itemColors.text}`}
                        >
                          {item.category}
                        </span>
                        <h3 className="mt-4 font-display text-lg font-bold text-[#202124] group-hover:text-[#1967D2]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5F6368]">
                          {item.tagline}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1967D2]">
                        <span>Open guide</span>
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Print-only footer note */}
      <div className="print-only hidden border-t border-[#DADCE0] px-6 py-4 text-[10px] text-[#5F6368]">
        {siteConfig.disclaimer}
      </div>

      <div className="print-hide">
        <JoinCtaBanner />
      </div>
    </>
  );
}
