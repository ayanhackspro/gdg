import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MeetupIcon,
  TechTalkIcon,
  WorkshopIcon,
} from "@/components/common/PremiumIcons";
import { organizers } from "@/data/team";
import { siteConfig } from "@/config/site";
import { getGoogleColorStyles } from "@/lib/theme";
import { TeamExplorer } from "@/components/team/TeamExplorer";
import { SectionHeader } from "@/components/common/SectionHeader";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the student organisers running GDG on Campus at Amity University Patna.",
  alternates: { canonical: "/team" },
};

const WAYS_TO_HELP = [
  {
    title: "Give a short talk",
    description:
      "Built something useful or learned a tough lesson? Share it in a 15-minute talk.",
    accent: "#FBBC04",
    softBg: "bg-[#FEF7E0]",
    textColor: "text-[#B06000]",
    Icon: TechTalkIcon,
  },
  {
    title: "Help run a workshop",
    description:
      "Walk around during labs, help fix setup issues, or keep sessions running on time.",
    accent: "#4285F4",
    softBg: "bg-[#E8F0FE]",
    textColor: "text-[#1967D2]",
    Icon: WorkshopIcon,
  },
  {
    title: "Build with a team",
    description:
      "Team up for hackathons, start a campus repo, or help review beginner PRs.",
    accent: "#34A853",
    softBg: "bg-[#E6F4EA]",
    textColor: "text-[#137333]",
    Icon: MeetupIcon,
  },
];

export default function TeamPage() {
  const roleCount = new Set(organizers.map((m) => m.role)).size;

  return (
    <>
      {/* 1. Asymmetric Editorial Team Hero */}
      <section className="relative overflow-hidden border-b border-[#DADCE0] bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-22">
        <div
          className="io-dot-grid pointer-events-none absolute top-0 right-0 hidden h-full w-1/2 opacity-40 lg:block"
          aria-hidden="true"
        />

        <div className="container-editorial relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="animate-soft-rise inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1">
                <span className="h-2 w-2 rounded-full bg-[#4285F4]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
                  Chapter Team
                </span>
              </div>

              <h1 className="animate-soft-rise-delay-1 mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-[#202124] sm:text-5xl lg:text-[3.5rem]">
                The students running the chapter.
              </h1>

              <p className="animate-soft-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[#5F6368] sm:text-lg">
                Everything at GDG on Campus – Amity University Patna is organised by
                students who want more practical tech workshops and real project work on
                campus.
              </p>

              <div className="animate-soft-rise-delay-2 mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/join"
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#4285F4] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1967D2]"
                >
                  <span>Want to help out?</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>

                <a
                  href={siteConfig.links.officialGdgPlatform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F8F9FA]"
                >
                  <span>Official GDG page</span>
                  <ArrowUpRightIcon className="h-4 w-4 text-[#5F6368]" />
                </a>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#DADCE0] pt-6 font-mono text-xs font-medium text-[#5F6368]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#4285F4]" aria-hidden="true" />
                  {organizers.length} organisers
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#34A853]" aria-hidden="true" />
                  {roleCount} roles
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FBBC04]" aria-hidden="true" />
                  Amity University Patna
                </span>
              </div>
            </div>

            {/* Right Portrait Mosaic (real organiser photos only) */}
            <div className="animate-soft-rise-delay-1 lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  className="absolute -top-3 -right-3 z-0 h-20 w-20 rounded-full bg-[#FBBC04]/30 sm:-top-5 sm:-right-5 sm:h-24 sm:w-24"
                  aria-hidden="true"
                />
                <div
                  className="absolute -bottom-3 -left-3 z-0 h-16 w-16 rounded-2xl bg-[#4285F4]/15 sm:-bottom-4 sm:-left-4 sm:h-20 sm:w-20"
                  aria-hidden="true"
                />

                <div className="relative z-10 rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
                      Organising Team
                    </span>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
                      <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
                      <span className="h-2 w-2 rounded-full bg-[#FBBC04]" />
                      <span className="h-2 w-2 rounded-full bg-[#34A853]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {organizers.map((member) => {
                      const colors = getGoogleColorStyles(member.accentColor);
                      return (
                        <div
                          key={member.id}
                          className="card-hover-lift flex flex-col items-center rounded-2xl border border-[#DADCE0]/80 bg-white p-3 text-center"
                        >
                          {member.photo ? (
                            <div className="relative h-14 w-14 overflow-hidden rounded-full border border-[#DADCE0] bg-[#F8F9FA]">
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
                              className={`flex h-14 w-14 items-center justify-center rounded-full border ${colors.border} ${colors.bgSoft}`}
                              aria-hidden="true"
                            >
                              <span
                                className={`font-display text-sm font-bold ${colors.text}`}
                              >
                                {member.initials}
                              </span>
                            </div>
                          )}
                          <p className="mt-2 w-full truncate text-xs font-semibold text-[#202124]">
                            {member.name.split(" ")[0]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Filterable Organisers Grid */}
      <section className="border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Organisers"
            accent="blue"
            title="People behind the sessions."
            description="Filter by role to see who handles workshops, outreach, and events."
          />

          <div className="mt-10">
            <TeamExplorer members={organizers} />
          </div>
        </div>
      </section>

      {/* 3. Practical Ways to Contribute (zero empty slots) */}
      <section className="py-16 sm:py-22">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Get Involved"
            accent="green"
            title="Ways you can help out."
            description="You don't need a title to contribute. Show up, share what you know, or help run the next session."
            action={
              <Link
                href="/join"
                className="press-feedback inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 py-2.5 text-sm font-semibold text-[#202124] hover:bg-[#F8F9FA]"
              >
                <span>Join the community</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {WAYS_TO_HELP.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.title}
                  className="card-hover-lift flex h-full flex-col justify-between rounded-2xl border border-[#DADCE0] bg-white p-7"
                >
                  <div>
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${item.softBg} ${item.textColor}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#202124]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#DADCE0]/60 pt-4">
                    <span
                      className="inline-block h-1.5 w-8 rounded-full"
                      style={{ backgroundColor: item.accent }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <JoinCtaBanner />
    </>
  );
}
