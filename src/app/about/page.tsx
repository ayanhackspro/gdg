import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  LearningCircuitIcon,
  MeetupIcon,
  UsersIcon,
  WorkshopIcon,
} from "@/components/common/PremiumIcons";
import { AboutChapterTabs } from "@/components/about/AboutChapterTabs";
import { AboutValuesList } from "@/components/about/AboutValuesList";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";
import { SectionHeader } from "@/components/common/SectionHeader";
import { organizers } from "@/data/team";
import { siteConfig } from "@/config/site";
import { getGoogleColorStyles } from "@/lib/theme";

export const metadata: Metadata = {
  title: "About",
  description:
    "GDG on Campus at Amity University Patna. What the chapter is, how we run sessions, and what to expect when you join.",
  alternates: { canonical: "/about" },
};

const QUICK_FACTS = [
  { label: "Student-run", dot: "#4285F4" },
  { label: "Free to join", dot: "#34A853" },
  { label: "Open to all batches", dot: "#FBBC04" },
  { label: "Amity University Patna", dot: "#EA4335" },
];

export default function AboutPage() {
  return (
    <>
      {/* 1. Asymmetric Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#DADCE0] bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24">
        <div
          className="io-dot-grid pointer-events-none absolute top-0 right-0 hidden h-full w-1/2 opacity-40 lg:block"
          aria-hidden="true"
        />

        <div className="container-editorial relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="animate-soft-rise inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1">
                <span className="h-2 w-2 rounded-full bg-[#4285F4]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
                  About the Chapter
                </span>
              </div>

              <h1 className="animate-soft-rise-delay-1 mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-[#202124] sm:text-5xl lg:text-[3.5rem]">
                A student-run place to learn by building.
              </h1>

              <p className="animate-soft-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[#5F6368] sm:text-lg">
                GDG on Campus at{" "}
                <strong className="font-semibold text-[#202124]">
                  Amity University Patna
                </strong>{" "}
                is a university community program backed by Google Developers. Coders,
                designers, and beginners from every department show up here to learn
                outside the classroom.
              </p>

              <div className="animate-soft-rise-delay-2 mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/events"
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#4285F4] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1967D2]"
                >
                  <span>Browse events</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/join"
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F8F9FA]"
                >
                  <UsersIcon className="h-4 w-4 text-[#34A853]" />
                  <span>Join the chapter</span>
                </Link>
              </div>

              {/* Real facts only — zero invented metrics */}
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[#DADCE0] pt-6">
                {QUICK_FACTS.map((fact) => (
                  <span
                    key={fact.label}
                    className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#5F6368]"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: fact.dot }}
                      aria-hidden="true"
                    />
                    {fact.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Asymmetric Photo + Geometric Composition */}
            <div className="animate-soft-rise-delay-1 lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div
                  className="absolute -top-3 -right-3 z-0 h-20 w-20 rounded-full bg-[#4285F4]/15 sm:-top-5 sm:-right-5 sm:h-28 sm:w-28"
                  aria-hidden="true"
                />
                <div
                  className="absolute -bottom-3 -left-3 z-0 h-16 w-16 rounded-2xl bg-[#34A853]/20 sm:-bottom-5 sm:-left-5 sm:h-24 sm:w-24 sm:rounded-3xl"
                  aria-hidden="true"
                />

                <div className="relative z-10 grid grid-cols-12 gap-3.5 sm:gap-4">
                  <div className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] shadow-sm">
                    <Image
                      src="/images/gallery-meetup.jpg"
                      alt="Students talking and collaborating with laptops during a campus meetup"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                    <div className="absolute bottom-3 left-3 rounded-full border border-[#DADCE0] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#202124] backdrop-blur-xs">
                      <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#34A853]" />
                      Peer-to-peer learning
                    </div>
                  </div>

                  <div className="col-span-6 flex items-center justify-between gap-3 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4 sm:rounded-3xl sm:p-5">
                    <div>
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5F6368]">
                        Focus
                      </p>
                      <p className="mt-1 font-display text-sm font-bold text-[#202124] sm:text-base">
                        Web · Mobile · Cloud · AI
                      </p>
                    </div>
                  </div>

                  <div className="col-span-6 flex items-center justify-between gap-3 rounded-2xl border border-[#DADCE0] bg-[#202124] p-4 text-white sm:rounded-3xl sm:p-5">
                    <div>
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-white/65">
                        Organisers
                      </p>
                      <p className="mt-1 font-display text-sm font-bold sm:text-base">
                        {organizers.length} student leads
                      </p>
                    </div>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#EA4335]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC04]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#34A853]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Mission / Vision / Format Tabs */}
      <section className="border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Why We Exist"
            accent="blue"
            title="Mission, vision, and how we run."
            description="Switch tabs to see what we aim for and what a normal chapter session looks like."
          />
          <div className="mt-10">
            <AboutChapterTabs />
          </div>
        </div>
      </section>

      {/* 3. Asymmetric "What to Expect" Bento */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Why Join"
            accent="red"
            title="What you can expect here."
            description="Learning alone gets stuck fast. Being around other builders helps you see how people debug, scope ideas, and finish projects."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Wide Featured Card */}
            <div className="card-hover-lift rounded-3xl border border-[#DADCE0] bg-white p-7 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F0FE] text-[#1967D2]">
                  <WorkshopIcon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-medium text-[#5F6368]">
                  Session flow
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#202124]">
                Code-first workshops
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#5F6368] sm:text-base">
                We open editors, debug together, and explain how things actually work
                instead of just reading slides.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded-full bg-[#E8F0FE] px-3 py-1 font-medium text-[#1967D2]">
                  01 Setup
                </span>
                <span className="text-[#5F6368]" aria-hidden="true">
                  →
                </span>
                <span className="rounded-full bg-[#FEF7E0] px-3 py-1 font-medium text-[#B06000]">
                  02 Build live
                </span>
                <span className="text-[#5F6368]" aria-hidden="true">
                  →
                </span>
                <span className="rounded-full bg-[#E6F4EA] px-3 py-1 font-medium text-[#137333]">
                  03 Debug &amp; share
                </span>
              </div>
            </div>

            {/* Tinted Green Card */}
            <div className="card-hover-lift flex flex-col justify-between rounded-3xl border border-[#34A853]/25 bg-[#E6F4EA]/60 p-7 sm:p-8 lg:col-span-5">
              <div>
                <span className="inline-block h-2.5 w-8 rounded-full bg-[#34A853]" aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#202124]">
                  Beginner friendly
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#202124]/80 sm:text-base">
                  First week with HTML or fifth hackathon, you can ask questions without
                  feeling out of place.
                </p>
              </div>
              <p className="mt-6 font-mono text-xs font-medium text-[#137333]">
                No experience needed to join
              </p>
            </div>

            {/* White Student Collaboration Card */}
            <div className="card-hover-lift flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-7 sm:p-8 lg:col-span-5">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FEF7E0] text-[#B06000]">
                  <MeetupIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#202124]">
                  Work with other students
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                  Meet designers, backend devs, and mobile builders across batches at
                  Amity University Patna.
                </p>
              </div>
            </div>

            {/* Subtle Surface Shared Resources Banner */}
            <div className="card-hover-lift flex flex-col justify-between gap-6 rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-7 sm:flex-row sm:items-center sm:p-8 lg:col-span-7">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#C5221F] shadow-2xs">
                  <LearningCircuitIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#202124]">
                  Practical roadmaps
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5F6368]">
                  Step-by-step guides and downloadable PDFs stay in one place so every
                  new batch can pick them up easily.
                </p>
              </div>
              <Link
                href="/roadmaps"
                className="press-feedback inline-flex shrink-0 items-center gap-2 rounded-full bg-[#202124] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4285F4]"
              >
                <span>Open roadmaps</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Community Values Accordion */}
      <section className="border-t border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Ground Rules"
            accent="green"
            title="How we work together."
            description="Tap any point below to see what it actually looks like during a session."
          />
          <div className="mt-10">
            <AboutValuesList />
          </div>
        </div>
      </section>

      {/* 5. Organisers Strip & Transparency Note */}
      <section className="border-t border-[#DADCE0] py-14 sm:py-20">
        <div className="container-editorial space-y-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#DADCE0] bg-white p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              {/* Overlapping real organiser portraits */}
              <div className="flex -space-x-3" aria-hidden="true">
                {organizers.map((member) => {
                  const colors = getGoogleColorStyles(member.accentColor);
                  return member.photo ? (
                    <div
                      key={member.id}
                      className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-[#F8F9FA] shadow-xs"
                    >
                      <Image
                        src={member.photo}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      key={member.id}
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 border-white ${colors.bgSoft} shadow-xs`}
                    >
                      <span className={`font-display text-xs font-bold ${colors.text}`}>
                        {member.initials}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div>
                <h2 className="font-display text-xl font-bold tracking-tight text-[#202124]">
                  Run by {organizers.length} student organisers
                </h2>
                <p className="mt-1 text-sm text-[#5F6368]">
                  Meet the students handling workshops, outreach, and events on campus.
                </p>
              </div>
            </div>

            <Link
              href="/team"
              className="press-feedback inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-5 py-2.5 text-sm font-semibold text-[#202124] hover:bg-[#F1F3F4]"
            >
              <span>Meet the team</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] px-6 py-4 text-xs leading-relaxed text-[#5F6368] sm:flex-row sm:items-center">
            <p className="max-w-3xl">
              <strong className="font-semibold text-[#202124]">Note:</strong>{" "}
              {siteConfig.disclaimer}
            </p>
            <a
              href={siteConfig.links.officialGdgPlatform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#1967D2] hover:underline"
            >
              <span>Official GDG page</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <JoinCtaBanner />
    </>
  );
}
