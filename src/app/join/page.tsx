import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GlobeIcon,
  HackathonIcon,
  MeetupIcon,
  SparkStarIcon,
  WorkshopIcon,
} from "@/components/common/PremiumIcons";
import { InstagramIcon, LinkedInIcon } from "@/components/common/BrandIcons";
import { siteConfig } from "@/config/site";
import { organizers } from "@/data/team";
import { getGoogleColorStyles } from "@/lib/theme";
import { JoinStepsTabs } from "@/components/join/JoinStepsTabs";
import { JoinFaqList } from "@/components/join/JoinFaqList";
import { SectionHeader } from "@/components/common/SectionHeader";

export const metadata: Metadata = {
  title: "Join Community",
  description:
    "Join GDG on Campus at Amity University Patna free on the official GDG chapter page.",
  alternates: { canonical: "/join" },
};

const BENEFITS = [
  {
    title: "Hands-on learning",
    copy: "Workshops and study jams where you actually code instead of just taking notes.",
    softBg: "bg-[#E8F0FE]",
    textColor: "text-[#1967D2]",
    Icon: WorkshopIcon,
  },
  {
    title: "Find teammates",
    copy: "Meet students from CSE, IT, BCA, MCA, and design for hackathons and side projects.",
    softBg: "bg-[#FCE8E6]",
    textColor: "text-[#C5221F]",
    Icon: HackathonIcon,
  },
  {
    title: "Honest feedback",
    copy: "Get practical code reviews and help when you get stuck from seniors and peers.",
    softBg: "bg-[#FEF7E0]",
    textColor: "text-[#B06000]",
    Icon: MeetupIcon,
  },
  {
    title: "Session updates",
    copy: "Hear first when new workshops, tech talks, and build sprints open up.",
    softBg: "bg-[#E6F4EA]",
    textColor: "text-[#137333]",
    Icon: SparkStarIcon,
  },
];

export default function JoinPage() {
  const { links } = siteConfig;

  return (
    <>
      {/* 1. Asymmetric Conversion-Focused Hero */}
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
                  Join Us
                </span>
              </div>

              <h1 className="animate-soft-rise-delay-1 mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-[#202124] sm:text-5xl lg:text-[3.5rem]">
                Join GDG on Campus at Amity Patna.
              </h1>

              <p className="animate-soft-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[#5F6368] sm:text-lg">
                Just writing your first lines of code or already shipping apps? You&apos;re
                welcome here. Sign up free on our official GDG chapter page.
              </p>

              <div className="animate-soft-rise-delay-2 mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={links.joinCommunityForm.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#4285F4] px-7 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1967D2]"
                >
                  <GlobeIcon className="h-4 w-4" />
                  <span>Join on GDG Portal</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <Link
                  href="/events"
                  className="press-feedback inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F8F9FA]"
                >
                  <span>Check events</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#DADCE0] pt-6 font-mono text-xs font-medium text-[#5F6368]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#34A853]" aria-hidden="true" />
                  Free to join
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#4285F4]" aria-hidden="true" />
                  No interviews
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FBBC04]" aria-hidden="true" />
                  All departments welcome
                </span>
              </div>
            </div>

            {/* Right Live Portal & Channels Card */}
            <div className="animate-soft-rise-delay-1 lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div
                  className="absolute -top-3 -right-3 z-0 h-20 w-20 rounded-full bg-[#34A853]/18 sm:-top-5 sm:-right-5 sm:h-28 sm:w-28"
                  aria-hidden="true"
                />
                <div
                  className="absolute -bottom-3 -left-3 z-0 h-16 w-16 rounded-2xl bg-[#4285F4]/15 sm:-bottom-5 sm:-left-5 sm:h-24 sm:w-24 sm:rounded-3xl"
                  aria-hidden="true"
                />

                <div
                  id="channels"
                  className="relative z-10 rounded-[2rem] border border-[#DADCE0] bg-[#F8F9FA] p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
                      Official Chapter Channels
                    </span>
                    <div className="flex -space-x-2" aria-hidden="true">
                      {organizers.slice(0, 4).map((member) => {
                        const colors = getGoogleColorStyles(member.accentColor);
                        return member.photo ? (
                          <div
                            key={member.id}
                            className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-[#F8F9FA] bg-white"
                          >
                            <Image
                              src={member.photo}
                              alt=""
                              fill
                              sizes="32px"
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div
                            key={member.id}
                            className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F8F9FA] ${colors.bgSoft}`}
                          >
                            <span className={`font-display text-[10px] font-bold ${colors.text}`}>
                              {member.initials}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <a
                      href={links.officialGdgPlatform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press-feedback group flex items-center justify-between rounded-2xl border border-[#DADCE0] bg-white p-4 hover:border-[#4285F4]/50 hover:shadow-xs"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F0FE] text-[#1967D2]">
                          <GlobeIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-display text-sm font-bold text-[#202124]">
                            GDG Community Portal
                          </p>
                          <p className="font-mono text-[11px] text-[#5F6368]">
                            Become a member &amp; RSVP to events
                          </p>
                        </div>
                      </div>
                      <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#5F6368] group-hover:text-[#1967D2]" />
                    </a>

                    {links.instagram.isConfigured && links.instagram.url && (
                      <a
                        href={links.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="press-feedback group flex items-center justify-between rounded-2xl border border-[#DADCE0] bg-white p-4 hover:border-[#EA4335]/50 hover:shadow-xs"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCE8E6] text-[#C5221F]">
                            <InstagramIcon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-display text-sm font-bold text-[#202124]">
                              Instagram
                            </p>
                            <p className="font-mono text-[11px] text-[#5F6368]">
                              {links.instagram.handle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#5F6368] group-hover:text-[#C5221F]" />
                      </a>
                    )}

                    {links.linkedin.isConfigured && links.linkedin.url && (
                      <a
                        href={links.linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="press-feedback group flex items-center justify-between rounded-2xl border border-[#DADCE0] bg-white p-4 hover:border-[#4285F4]/50 hover:shadow-xs"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F0FE] text-[#1967D2]">
                            <LinkedInIcon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-display text-sm font-bold text-[#202124]">
                              LinkedIn
                            </p>
                            <p className="font-mono text-[11px] text-[#5F6368]">
                              GDG on Campus – Amity University Patna
                            </p>
                          </div>
                        </div>
                        <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#5F6368] group-hover:text-[#1967D2]" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Getting Started Path Tabs */}
      <section className="border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Where to Start"
            accent="green"
            title="Pick what fits you right now."
            description="Different starting points depending on whether you're brand new or already building."
          />

          <div className="mt-10">
            <JoinStepsTabs />
          </div>
        </div>
      </section>

      {/* 3. Why Join — Clean Minimal Cards */}
      <section className="py-16 sm:py-22">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="What You Get"
            accent="yellow"
            title="Reasons to show up."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.Icon;
              return (
                <div
                  key={benefit.title}
                  className="card-hover-lift rounded-2xl border border-[#DADCE0] bg-white p-6"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${benefit.softBg} ${benefit.textColor}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#202124]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                    {benefit.copy}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive FAQ & Guidelines Accordion */}
      <section className="border-t border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Quick Answers"
            accent="blue"
            title="Before you join."
            description="Common questions from first-timers and basic ground rules."
          />

          <div className="mt-10">
            <JoinFaqList />
          </div>
        </div>
      </section>

      {/* 5. High-Contrast Closing Strip */}
      <section className="py-14 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-[#202124] px-7 py-10 text-white sm:flex-row sm:items-center sm:px-12 sm:py-12">
            <div>
              <div className="mb-3 flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#EA4335]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC04]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34A853]" />
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Ready to join the chapter?
              </h2>
              <p className="mt-1.5 text-sm text-white/75 sm:text-base">
                Free signup on gdg.community.dev takes under a minute.
              </p>
            </div>

            <a
              href={links.joinCommunityForm.url}
              target="_blank"
              rel="noopener noreferrer"
              className="press-feedback inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#4285F4] px-7 py-3 text-sm font-semibold text-white hover:bg-[#1967D2]"
            >
              <span>Join on GDG Portal</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
