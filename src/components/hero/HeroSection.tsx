import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  CompassIcon,
  UsersIcon,
} from "@/components/common/PremiumIcons";
import { HeroEntrance } from "@/components/common/MotionPrimitives";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#DADCE0] bg-white pt-6 pb-10 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
      {/* Subtle architectural dot-grid backdrop */}
      <div
        className="io-dot-grid pointer-events-none absolute top-0 right-0 h-56 w-full opacity-35 lg:h-full lg:w-1/2 lg:opacity-45"
        aria-hidden="true"
      />

      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <HeroEntrance delay={0}>
              <h1 className="animate-soft-rise font-display text-[2.55rem] leading-[1.04] font-extrabold tracking-tight text-[#202124] sm:text-6xl lg:text-[4.25rem]">
                <span className="sm:block">Build. </span>
                <span className="text-[#4285F4] sm:block">Learn. </span>
                <span className="inline-flex items-center gap-2.5 sm:gap-3">
                  <span>Connect.</span>
                  <span
                    className="inline-block h-3 w-3 rounded-full bg-[#34A853] sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                </span>
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.1}>
              <p className="animate-soft-rise-delay-1 mt-3.5 max-w-xl text-[15px] leading-relaxed text-[#5F6368] sm:mt-6 sm:text-lg lg:text-[1.15rem]">
                A student developer community at{" "}
                <strong className="font-semibold text-[#202124]">
                  Amity University Patna
                </strong>
                . We run workshops, build projects, and learn new tech together.
              </p>
            </HeroEntrance>

            {/* Mobile-optimized paired CTA row / Desktop flex CTAs */}
            <HeroEntrance delay={0.15}>
              <div className="animate-soft-rise-delay-2 mt-5 grid grid-cols-1 gap-2.5 min-[375px]:grid-cols-2 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                <Link
                  href="/events"
                  className="press-feedback inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#4285F4] px-4 py-3 text-[13px] font-semibold whitespace-nowrap text-white shadow-xs hover:bg-[#1967D2] hover:shadow-sm sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  <CompassIcon className="h-4 w-4 shrink-0" />
                  <span>Explore Events</span>
                </Link>

                <Link
                  href="/join"
                  className="press-feedback inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#DADCE0] bg-white px-4 py-3 text-[13px] font-semibold whitespace-nowrap text-[#202124] hover:bg-[#F8F9FA] sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  <UsersIcon className="h-4 w-4 shrink-0 text-[#34A853]" />
                  <span>Join Community</span>
                </Link>
              </div>
            </HeroEntrance>

            {/* Desktop chapter quick-strip (shown below visual on mobile instead) */}
            <HeroEntrance delay={0.2}>
              <div className="mt-10 hidden flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#DADCE0] pt-6 text-xs font-medium text-[#5F6368] lg:flex">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" aria-hidden="true" />
                  Peer-led Workshops
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EA4335]" aria-hidden="true" />
                  Campus Buildathons
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC04]" aria-hidden="true" />
                  Open Source Projects
                </span>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 font-semibold text-[#1967D2] hover:underline"
                >
                  <span>About the chapter</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </HeroEntrance>
          </div>

          {/* Right Google I/O Geometric + Photography Composition */}
          <div className="lg:col-span-6">
            <HeroEntrance delay={0.12}>
              <div className="animate-soft-rise-delay-1 relative mx-auto max-w-xl lg:max-w-none">
                {/* Geometric Google I/O accent shapes — cleanly contained on mobile */}
                <div
                  className="absolute -top-2.5 -left-2.5 z-0 h-16 w-16 rounded-2xl bg-[#FBBC04]/85 sm:-top-5 sm:-left-5 sm:h-24 sm:w-24 sm:rounded-3xl lg:-top-6 lg:-left-6 lg:h-28 lg:w-28"
                  aria-hidden="true"
                />
                <div
                  className="absolute -right-2 -bottom-2.5 z-0 h-20 w-20 rounded-full bg-[#4285F4]/15 sm:-right-5 sm:-bottom-5 sm:h-32 sm:w-32 lg:-right-6 lg:-bottom-6 lg:h-36 lg:w-36"
                  aria-hidden="true"
                />

                {/* Responsive Visual Mosaic */}
                <div className="relative z-10 grid grid-cols-12 gap-3 sm:gap-4">
                  {/* Primary Wide Community Photo */}
                  <div className="group relative col-span-12 aspect-[16/10] overflow-hidden rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] shadow-sm sm:rounded-[1.75rem]">
                    <Image
                      src="/images/gallery-hackathon.jpg"
                      alt="Students collaborating around laptops and sticky notes during a developer hackathon"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="card-hover-media object-cover"
                    />
                    <div className="absolute right-2.5 bottom-2.5 rounded-full border border-[#DADCE0] bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#202124] shadow-xs backdrop-blur-xs sm:right-3 sm:bottom-3 sm:px-3.5 sm:py-1.5 sm:text-xs">
                      <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#EA4335]" />
                      Build Sprints &amp; Hackathons
                    </div>
                  </div>

                  {/* Mobile-only compact Chapter Focus bar (avoids cramped 2-column sub-tiles on 360-390px) */}
                  <div className="col-span-12 flex items-center justify-between gap-3 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 sm:hidden">
                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center gap-1" aria-hidden="true">
                        <span className="h-3.5 w-3.5 rounded-full bg-[#4285F4]" />
                        <span className="h-3.5 w-3.5 rounded-tl-full rounded-tr-full bg-[#EA4335]" />
                        <span className="h-3.5 w-3.5 rounded-sm bg-[#FBBC04]" />
                        <span className="h-3.5 w-3.5 rounded-br-lg rounded-tl-lg bg-[#34A853]" />
                      </div>
                      <span className="font-display text-xs font-bold text-[#202124]">
                        Code, design and ship together.
                      </span>
                    </div>
                    <Link
                      href="/about"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#1967D2]"
                    >
                      <span>About</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {/* Secondary Bottom Left Photo (sm+) */}
                  <div className="group relative col-span-7 hidden aspect-[16/11] overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] shadow-xs sm:block">
                    <Image
                      src="/images/gallery-workshop.jpg"
                      alt="Mentor guiding peers through code on a laptop at a campus workshop"
                      fill
                      sizes="(max-width: 1024px) 60vw, 28vw"
                      className="card-hover-media object-cover"
                    />
                  </div>

                  {/* Expressive Google I/O Graphic Tile (sm+) */}
                  <div className="col-span-5 hidden flex-col justify-between rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-4 sm:flex sm:p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5F6368]">
                        Chapter Focus
                      </span>
                      <span className="h-3 w-3 rounded-full bg-[#34A853]" aria-hidden="true" />
                    </div>

                    <div className="my-3 flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-8 w-8 rounded-full bg-[#4285F4]" />
                      <span className="h-8 w-8 rounded-tl-full rounded-tr-full bg-[#EA4335]" />
                      <span className="h-8 w-8 rounded-lg bg-[#FBBC04]" />
                      <span className="h-8 w-8 rounded-br-2xl rounded-tl-2xl bg-[#34A853]" />
                    </div>

                    <p className="font-display text-sm leading-snug font-bold text-[#202124] sm:text-base">
                      Code, design and ship together.
                    </p>
                  </div>
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </div>
    </section>
  );
}
