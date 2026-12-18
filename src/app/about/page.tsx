import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  CompassIcon,
  IdeaBulbIcon,
  MentorshipIcon,
  ProjectStackIcon,
  ShieldCheckIcon,
  SparkStarIcon,
} from "@/components/common/PremiumIcons";
import { PageHeader } from "@/components/common/PageHeader";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";
import { Reveal } from "@/components/common/MotionPrimitives";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Google Developer Group (GDG) on Campus at Amity University Patna—our mission, vision, values, and how students learn and build together.",
  alternates: { canonical: "/about" },
};

const EXPECTATIONS = [
  {
    title: "Code-first workshops",
    description:
      "Sessions prioritize opening an editor, debugging together, and understanding why tools work—never just reading slides.",
    accent: "#4285F4",
  },
  {
    title: "Zero-gatekeeping beginner support",
    description:
      "Whether it is your first week writing HTML or your fifth hackathon, questions are encouraged at every level.",
    accent: "#34A853",
  },
  {
    title: "Real student collaboration",
    description:
      "Work alongside designers, backend learners, and mobile developers across batches at Amity University Patna.",
    accent: "#FBBC04",
  },
  {
    title: "Open technical resources",
    description:
      "Roadmaps, reference links, and workshop takeaways stay organized in one shared resource hub for future semesters.",
    accent: "#EA4335",
  },
];

const VALUES = [
  {
    icon: IdeaBulbIcon,
    title: "Curiosity over credentials",
    copy: "We care about what you want to learn and build next, not what badges you already hold.",
    bg: "bg-[#FEF7E0]",
    color: "text-[#B06000]",
  },
  {
    icon: MentorshipIcon,
    title: "Generous peer mentorship",
    copy: "Senior builders help unblock newcomers through pair debugging, code reviews, and open Q&A.",
    bg: "bg-[#E8F0FE]",
    color: "text-[#1967D2]",
  },
  {
    icon: ProjectStackIcon,
    title: "Learning in public",
    copy: "Sharing unfinished prototypes, architecture trade-offs, and honest post-mortems makes everyone stronger.",
    bg: "bg-[#E6F4EA]",
    color: "text-[#137333]",
  },
  {
    icon: ShieldCheckIcon,
    title: "Respectful & inclusive spaces",
    copy: "Every workshop, meetup, and chat channel is committed to welcoming participation across all backgrounds.",
    bg: "bg-[#FCE8E6]",
    color: "text-[#C5221F]",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the Chapter"
        accent="blue"
        title="A student-led space to learn engineering by building."
        description="Google Developer Group (GDG) on Campus at Amity University Patna connects students who want to bridge classroom theory with hands-on software development."
      />

      {/* What is GDG on Campus */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#1967D2]">
                  What is GDG on Campus?
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
                  Bridging academic fundamentals with practical craft.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#5F6368]">
                  GDG on Campus is a university-based community program supported by
                  Google Developers for students interested in modern software
                  engineering, product thinking, and peer-to-peer learning.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#5F6368]">
                  At Amity University Patna, our chapter is independently organized by
                  students for students—bringing together coders, designers, and curious
                  beginners across departments to experiment with web, mobile, cloud, and
                  AI technologies.
                </p>

                <div className="mt-6 rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4 text-xs leading-relaxed text-[#5F6368]">
                  <strong className="font-semibold text-[#202124]">Chapter Note:</strong>{" "}
                  {siteConfig.disclaimer}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] shadow-xs">
                  <Image
                    src="/images/gallery-meetup.jpg"
                    alt="Students collaborating in a sunlit campus meetup"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-t border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-[#DADCE0] bg-white p-8 sm:p-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F0FE] text-[#1967D2]">
                  <CompassIcon className="h-6 w-6" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
                  Our Mission
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#5F6368]">
                  To make practical software engineering approachable on campus—helping
                  students move from watching tutorials to writing real code, working in
                  teams, and solving meaningful local problems.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-[#DADCE0] bg-white p-8 sm:p-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F4EA] text-[#137333]">
                  <SparkStarIcon className="h-6 w-6" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
                  Our Vision
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#5F6368]">
                  To cultivate a self-sustaining developer culture at Amity University
                  Patna where every cohort leaves behind stronger documentation, better
                  open-source habits, and mentors for the next batch.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What members can expect & Why join */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#C5221F]">
                Why Join?
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
                What members can expect.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5F6368]">
                Learning alone in a dorm room hits walls fast. Inside a focused peer
                community, you learn faster by seeing how others debug, scope projects,
                and reason through trade-offs.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1967D2]"
                >
                  <span>Browse Events</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/join"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-3 text-sm font-semibold text-[#202124] transition-colors hover:bg-[#F8F9FA]"
                >
                  <span>How to join</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {EXPECTATIONS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full rounded-3xl border border-[#DADCE0] bg-white p-6">
                    <span
                      className="inline-block h-2.5 w-8 rounded-full"
                      style={{ backgroundColor: item.accent }}
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 font-display text-lg font-bold text-[#202124]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community Values & Learning and Collaboration */}
      <section className="border-t border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#137333]">
              Community Values
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
              How we learn and collaborate.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5F6368]">
              Great technical communities are defined by psychological safety as much as
              technical rigor. These principles guide every session we run.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.06}>
                  <div className="h-full rounded-3xl border border-[#DADCE0] bg-white p-6">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${val.bg} ${val.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#202124]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                      {val.copy}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <JoinCtaBanner />
    </>
  );
}
