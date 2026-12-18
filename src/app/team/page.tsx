import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/PremiumIcons";
import { teamMembers } from "@/data/team";
import type { TeamGroup } from "@/types";
import { PageHeader } from "@/components/common/PageHeader";
import { TeamCard } from "@/components/team/TeamCard";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";
import { Reveal } from "@/components/common/MotionPrimitives";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the student organizers, core team leads, volunteers, and community contributors behind GDG on Campus – Amity University Patna.",
  alternates: { canonical: "/team" },
};

const TEAM_SECTIONS: {
  group: TeamGroup;
  description: string;
  accentHex: string;
}[] = [
  {
    group: "Organizers",
    description:
      "Chapter organizers guiding community direction, workshops, and campus developer partnerships.",
    accentHex: "#4285F4",
  },
  {
    group: "Core Team",
    description:
      "Track leads shaping technical workshops, AI/ML study jams, mobile clinics, and design craft.",
    accentHex: "#EA4335",
  },
  {
    group: "Volunteers",
    description:
      "Campus volunteers coordinating logistics, check-ins, and beginner onboarding during events.",
    accentHex: "#FBBC04",
  },
  {
    group: "Community Contributors",
    description:
      "Peer mentors, repository maintainers, and student speakers helping fellow learners grow.",
    accentHex: "#34A853",
  },
];

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Chapter People"
        accent="blue"
        title="The students building the community."
        description="Meet the student organizers keeping GDG on Campus – Amity University Patna collaborative, welcoming, and active."
      >
        <Link
          href="/join"
          className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 py-2.5 text-sm font-semibold text-[#202124] transition-colors hover:bg-[#F1F3F4]"
        >
          <span>Want to volunteer or contribute?</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </PageHeader>

      <div className="divide-y divide-[#DADCE0]">
        {TEAM_SECTIONS.map((section) => {
          const members = teamMembers.filter((m) => m.group === section.group);
          if (members.length === 0) return null;

          return (
            <section
              key={section.group}
              className="py-14 sm:py-20"
              aria-labelledby={`team-group-${section.group.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className="container-editorial">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: section.accentHex }}
                      aria-hidden="true"
                    />
                    <h2
                      id={`team-group-${section.group.toLowerCase().replace(/\s+/g, "-")}`}
                      className="font-display text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl"
                    >
                      {section.group}
                    </h2>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5F6368] sm:text-base">
                    {section.description}
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {members.map((member, idx) => (
                    <Reveal key={member.id} delay={idx * 0.06}>
                      <TeamCard member={member} />
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <JoinCtaBanner />
    </>
  );
}
