import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/PremiumIcons";
import { organizers } from "@/data/team";
import { SectionHeader } from "@/components/common/SectionHeader";
import { TeamExplorer } from "@/components/team/TeamExplorer";

export function OrganizersSection() {
  return (
    <section className="border-t border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-24">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Organizers"
          accent="blue"
          title="Meet the organisers."
          description="The students running workshops, events, and day-to-day community work at Amity University Patna."
          action={
            <Link
              href="/team"
              className="press-feedback inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 py-2.5 text-sm font-semibold text-[#202124] hover:bg-[#F1F3F4]"
            >
              <span>Full team page</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }
        />

        <div className="mt-10">
          <TeamExplorer members={organizers} />
        </div>
      </div>
    </section>
  );
}
