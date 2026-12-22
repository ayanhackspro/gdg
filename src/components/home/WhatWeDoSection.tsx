import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  HackathonIcon,
  LearningCircuitIcon,
  MeetupIcon,
  ProjectStackIcon,
  TechTalkIcon,
  WorkshopIcon,
} from "@/components/common/PremiumIcons";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Reveal } from "@/components/common/MotionPrimitives";

export function WhatWeDoSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="What We Do"
          accent="red"
          title="Less slides, more building."
          description="We keep sessions practical. Bring a laptop, ask questions, and learn by actually building with people on campus."
          action={
            <Link
              href="/about"
              className="press-feedback inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 py-2.5 text-sm font-semibold text-[#202124] hover:bg-[#F8F9FA]"
            >
              <span>How the chapter works</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }
        />

        {/* Editorial Asymmetric Mosaic — varied layout, not 6 identical cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1. Technical Workshops — Wide Featured Photo Split (7 cols) */}
          <Reveal className="lg:col-span-7">
            <div className="card-hover-lift group grid h-full grid-cols-1 overflow-hidden rounded-3xl border border-[#DADCE0] bg-white hover:border-[#202124]/25 hover:shadow-md sm:grid-cols-12">
              <div className="flex flex-col justify-between p-7 sm:col-span-7">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F0FE] text-[#1967D2]">
                    <WorkshopIcon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#202124]">
                    Technical Workshops
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5F6368] sm:text-base">
                    Hands-on sessions on Web, Flutter, Cloud, and AI. We build step by
                    step together instead of just going through slides.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#F8F9FA] px-3 py-1 font-mono text-xs text-[#202124]">
                    Code-alongs
                  </span>
                  <span className="rounded-full bg-[#F8F9FA] px-3 py-1 font-mono text-xs text-[#202124]">
                    Mentor help
                  </span>
                </div>
              </div>
              <div className="relative min-h-[220px] border-t border-[#DADCE0] bg-[#F8F9FA] sm:col-span-5 sm:border-t-0 sm:border-l">
                <Image
                  src="/images/gallery-workshop.jpg"
                  alt="Hands-on technical workshop at university computer lab"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="card-hover-media object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* 2. Hackathons — Bold Tinted Surface (5 cols) */}
          <Reveal delay={0.06} className="lg:col-span-5">
            <div className="card-hover-lift flex h-full flex-col justify-between rounded-3xl border border-[#EA4335]/25 bg-[#FCE8E6]/55 p-7 hover:border-[#EA4335]/40">
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#C5221F] shadow-2xs">
                    <HackathonIcon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#C5221F]">
                    Team Sprints
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#202124]">
                  Hackathons
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#202124]/80 sm:text-base">
                  Focused buildathons where student teams take an idea from a rough sketch
                  to a working demo.
                </p>
              </div>
              <div className="mt-6 border-t border-[#EA4335]/15 pt-4 text-xs font-medium text-[#C5221F]">
                Brainstorming · Quick reviews · Live demos
              </div>
            </div>
          </Reveal>

          {/* 3. Developer Meetups (4 cols) */}
          <Reveal delay={0.09} className="lg:col-span-4">
            <div className="card-hover-lift flex h-full flex-col justify-between rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-7 hover:border-[#202124]/20 hover:shadow-sm">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6F4EA] text-[#137333]">
                  <MeetupIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#202124]">
                  Developer Meetups
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                  Chill meetups to debug side projects, talk tech, and help first-years
                  get comfortable with the community.
                </p>
              </div>
              <span className="mt-5 inline-block font-mono text-xs text-[#137333]">
                Open Q&amp;A and debugging
              </span>
            </div>
          </Reveal>

          {/* 4. Tech Talks (4 cols) */}
          <Reveal delay={0.12} className="lg:col-span-4">
            <div className="card-hover-lift flex h-full flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-7 hover:border-[#202124]/20 hover:shadow-sm">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FEF7E0] text-[#B06000]">
                  <TechTalkIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#202124]">
                  Tech Talks
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                  Short talks by seniors, alumni, and developers sharing what worked, what
                  broke, and how real apps are built.
                </p>
              </div>
              <span className="mt-5 inline-block font-mono text-xs text-[#B06000]">
                Real project stories
              </span>
            </div>
          </Reveal>

          {/* 5. Project Building (4 cols) */}
          <Reveal delay={0.15} className="lg:col-span-4">
            <div className="card-hover-lift flex h-full flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-7 hover:border-[#202124]/20 hover:shadow-sm">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F0FE] text-[#1967D2]">
                  <ProjectStackIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#202124]">
                  Project Building
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                  Small teams turning campus ideas into real GitHub repos with proper PRs,
                  reviews, and clean docs.
                </p>
              </div>
              <Link
                href="/projects"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1967D2] hover:underline"
              >
                <span>See projects</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          {/* 6. Learning Sessions — Horizontal Full-Width Banner (12 cols) */}
          <Reveal delay={0.18} className="lg:col-span-12">
            <div className="card-hover-lift flex flex-col justify-between gap-6 rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-7 hover:border-[#202124]/20 hover:shadow-sm sm:flex-row sm:items-center lg:px-9">
              <div className="flex items-start gap-4 sm:items-center">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#202124] shadow-2xs">
                  <LearningCircuitIcon className="h-5 w-5 text-[#4285F4]" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#202124]">
                    Learning Sessions &amp; Study Jams
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#5F6368]">
                    Multi-week study tracks built around official Google developer docs
                    and shared notes.
                  </p>
                </div>
              </div>
              <Link
                href="/resources"
                className="press-feedback inline-flex shrink-0 items-center gap-2 rounded-full bg-[#202124] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4285F4]"
              >
                <span>Browse resources</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
