import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  CompassIcon,
  GlobeIcon,
  ShieldCheckIcon,
  SparkStarIcon,
  UsersIcon,
} from "@/components/common/PremiumIcons";
import { InstagramIcon, LinkedInIcon } from "@/components/common/BrandIcons";
import { siteConfig } from "@/config/site";
import { PageHeader } from "@/components/common/PageHeader";
import { Reveal } from "@/components/common/MotionPrimitives";

export const metadata: Metadata = {
  title: "Join Community",
  description:
    "Join GDG on Campus at Amity University Patna. Learn how beginners and builders participate in workshops, projects, and community events.",
  alternates: { canonical: "/join" },
};

const BENEFITS = [
  {
    title: "Structured hands-on learning",
    copy: "Follow practical workshops and study jams designed to reinforce real coding habits.",
    dot: "#4285F4",
  },
  {
    title: "Find project teammates",
    copy: "Connect with peers across CSE, IT, BCA, MCA, and design to collaborate on buildathons and portfolios.",
    dot: "#EA4335",
  },
  {
    title: "Open feedback & mentorship",
    copy: "Get friendly code reviews, architecture tips, and guidance from senior student builders.",
    dot: "#FBBC04",
  },
  {
    title: "Early updates on campus sessions",
    copy: "Stay notified when new workshops, tech talks, and open-source sprints open for RSVP.",
    dot: "#34A853",
  },
];

const BEGINNER_PATH = [
  "You do not need prior hackathon wins or deep framework experience to join.",
  "Bring curiosity and a willingness to try things—our introductory workshops walk through setup step by step.",
  "Start by attending one meetup or workshop, introduce yourself to an organizer, and ask what small project or study track fits your current semester.",
];

const GUIDELINES = [
  "Be welcoming, patient, and constructive toward beginners and experienced developers alike.",
  "Give credit openly when sharing code, designs, or ideas built with peers.",
  "Keep technical discussions curious and focused on learning rather than gatekeeping.",
  "Respect campus spaces, lab equipment, and event schedules during every session.",
];

export default function JoinPage() {
  const { links } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow="Join Us"
        accent="green"
        title="Join GDG on Campus at Amity University Patna."
        description="Whether you are writing your first lines of code or shipping full-stack apps, you are welcome here. Explore how membership works and connect through our official community channels."
      />

      {/* Primary Membership Action & External Link Configuration */}
      <section className="py-14 sm:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Main Membership Card */}
            <div className="rounded-3xl border border-[#DADCE0] bg-white p-7 shadow-xs sm:p-10 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E6F4EA] px-3.5 py-1 text-xs font-semibold text-[#137333]">
                <UsersIcon className="h-3.5 w-3.5" />
                <span>Open Student Community</span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
                How to become a member
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#5F6368]">
                Chapter membership is free and open to students of{" "}
                <strong className="font-semibold text-[#202124]">
                  {siteConfig.campusName}
                </strong>
                . Registration happens through our official external GDG chapter portal
                or campus onboarding form—never behind paywalls or closed interviews.
              </p>

              {/* External Registration Link Handling (Honest, no fake membership forms) */}
              <div className="mt-7 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#202124]">
                  {links.joinCommunityForm.label}
                </h3>

                {links.joinCommunityForm.isConfigured && links.joinCommunityForm.url ? (
                  <div className="mt-3 space-y-4">
                    <p className="text-sm leading-relaxed text-[#5F6368]">
                      Join our official chapter on the Google Developer Groups platform
                      to become a member and receive notifications for upcoming campus
                      events and workshops.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={links.joinCommunityForm.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#4285F4] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1967D2]"
                      >
                        <GlobeIcon className="h-4 w-4" />
                        <span>Join on GDG Chapter Portal</span>
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                      <Link
                        href="/events"
                        className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F1F3F4]"
                      >
                        <span>Explore Upcoming Events</span>
                        <ArrowRightIcon className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="mt-2 space-y-4">
                    <p className="text-sm leading-relaxed text-[#5F6368]">
                      The direct campus invitation link is currently stored as a
                      centralized placeholder. Organizers can activate the chapter signup
                      button immediately by updating{" "}
                      <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#202124]">
                        links.joinCommunityForm
                      </code>{" "}
                      in{" "}
                      <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#202124]">
                        src/config/site.ts
                      </code>
                      .
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={links.officialGdgPlatform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#4285F4] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1967D2]"
                      >
                        <GlobeIcon className="h-4 w-4" />
                        <span>Visit Official GDG Portal</span>
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                      <Link
                        href="/events"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 py-2.5 text-sm font-semibold text-[#202124] transition-colors hover:bg-[#F1F3F4]"
                      >
                        <span>Explore Upcoming Events</span>
                        <ArrowRightIcon className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* How to Participate Steps */}
              <div className="mt-8">
                <h3 className="font-display text-lg font-bold text-[#202124]">
                  3 ways to start participating
                </h3>
                <ol className="mt-4 space-y-3 text-sm text-[#5F6368]">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8F0FE] font-mono text-xs font-bold text-[#1967D2]">
                      1
                    </span>
                    <span>
                      <strong className="text-[#202124]">Show up to a session:</strong>{" "}
                      Check the Events page and RSVP for the next workshop or meetup.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FCE8E6] font-mono text-xs font-bold text-[#C5221F]">
                      2
                    </span>
                    <span>
                      <strong className="text-[#202124]">Pick a learning track:</strong>{" "}
                      Use our curated Resources library to practice Web, Flutter, Cloud,
                      or AI fundamentals with peers.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E6F4EA] font-mono text-xs font-bold text-[#137333]">
                      3
                    </span>
                    <span>
                      <strong className="text-[#202124]">Build or volunteer:</strong>{" "}
                      Join a hackathon squad, propose a lightning talk, or reach out to an
                      organizer on campus.
                    </span>
                  </li>
                </ol>
              </div>
            </div>

            {/* Right Column: Benefits & Channels */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal>
                <div className="rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-7">
                  <div className="flex items-center gap-2.5">
                    <SparkStarIcon className="h-5 w-5 text-[#FBBC04]" />
                    <h2 className="font-display text-xl font-bold text-[#202124]">
                      Benefits of joining
                    </h2>
                  </div>

                  <div className="mt-5 space-y-4">
                    {BENEFITS.map((benefit) => (
                      <div
                        key={benefit.title}
                        className="rounded-2xl border border-[#DADCE0] bg-white p-4"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: benefit.dot }}
                            aria-hidden="true"
                          />
                          <h3 className="font-display text-sm font-bold text-[#202124]">
                            {benefit.title}
                          </h3>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#5F6368]">
                          {benefit.copy}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Official Channels */}
              <Reveal delay={0.08}>
                <div
                  id="channels"
                  className="rounded-3xl border border-[#DADCE0] bg-white p-7"
                >
                  <div className="flex items-center gap-2.5">
                    <CompassIcon className="h-5 w-5 text-[#4285F4]" />
                    <h2 className="font-display text-xl font-bold text-[#202124]">
                      Community Channels
                    </h2>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#5F6368]">
                    Follow our official chapter pages for announcements, event RSVPs, and updates.
                  </p>

                  <div className="mt-5 space-y-3 text-sm">
                    <a
                      href={links.officialGdgPlatform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press-feedback flex items-center justify-between rounded-2xl border border-[#DADCE0] px-4 py-3 font-medium text-[#202124] hover:bg-[#F8F9FA]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <GlobeIcon className="h-4 w-4 text-[#4285F4]" />
                        <span>GDG Community Platform</span>
                      </span>
                      <ArrowUpRightIcon className="h-4 w-4 text-[#5F6368]" />
                    </a>

                    {links.instagram.isConfigured && links.instagram.url && (
                      <a
                        href={links.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="press-feedback flex items-center justify-between rounded-2xl border border-[#DADCE0] px-4 py-3 font-medium text-[#202124] hover:bg-[#F8F9FA]"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <InstagramIcon className="h-4 w-4 text-[#EA4335]" />
                          <span>Instagram</span>
                        </span>
                        <ArrowUpRightIcon className="h-4 w-4 text-[#5F6368]" />
                      </a>
                    )}

                    {links.linkedin.isConfigured && links.linkedin.url && (
                      <a
                        href={links.linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="press-feedback flex items-center justify-between rounded-2xl border border-[#DADCE0] px-4 py-3 font-medium text-[#202124] hover:bg-[#F8F9FA]"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <LinkedInIcon className="h-4 w-4 text-[#4285F4]" />
                          <span>LinkedIn</span>
                        </span>
                        <ArrowUpRightIcon className="h-4 w-4 text-[#5F6368]" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* What Beginners Can Expect & Community Guidelines */}
      <section className="border-t border-[#DADCE0] bg-[#F8F9FA] py-14 sm:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-[#DADCE0] bg-white p-8">
                <h2 className="font-display text-2xl font-bold text-[#202124]">
                  What beginners can expect
                </h2>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#5F6368]">
                  {BEGINNER_PATH.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#34A853]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-[#DADCE0] bg-white p-8">
                <div className="flex items-center gap-2.5">
                  <ShieldCheckIcon className="h-5 w-5 text-[#4285F4]" />
                  <h2 className="font-display text-2xl font-bold text-[#202124]">
                    Community Guidelines
                  </h2>
                </div>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#5F6368]">
                  {GUIDELINES.map((rule) => (
                    <li key={rule} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4285F4]"
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
