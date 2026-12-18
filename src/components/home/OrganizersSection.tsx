import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/PremiumIcons";
import { organizers } from "@/data/team";
import { SectionHeader } from "@/components/common/SectionHeader";
import { TeamCard } from "@/components/team/TeamCard";
import { Reveal } from "@/components/common/MotionPrimitives";

export function OrganizersSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Organizers"
          accent="blue"
          title="Meet the student organizers."
          description="Building an open, welcoming engineering culture at Amity University Patna."
          action={
            <Link
              href="/team"
              className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 py-2.5 text-sm font-semibold text-[#202124] transition-colors hover:bg-[#F8F9FA]"
            >
              <span>Full team roster</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {organizers.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.08}>
              <TeamCard member={member} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
