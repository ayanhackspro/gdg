import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getAllEvents } from "@/lib/content";
import { PageHeader } from "@/components/common/PageHeader";
import { EventsExplorer } from "@/components/events/EventsExplorer";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Discover upcoming and past workshops, hackathons, tech talks, meetups, and community sessions at GDG on Campus – Amity University Patna.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  const events = getAllEvents();

  return (
    <>
      <PageHeader
        eyebrow="Events Discovery"
        accent="red"
        title="Workshops, hackathons, and developer meetups."
        description="Browse upcoming sessions and archived programs from GDG on Campus – Amity University Patna."
      />

      <section className="py-14 sm:py-20">
        <div className="container-editorial">
          <Suspense
            fallback={
              <div className="rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-12 text-center text-sm text-[#5F6368]">
                Loading events catalog…
              </div>
            }
          >
            <EventsExplorer events={events} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
