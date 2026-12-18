import type { Metadata } from "next";
import { HeroSection } from "@/components/hero/HeroSection";
import { CommunityIntroSection } from "@/components/home/CommunityIntroSection";
import { WhatWeDoSection } from "@/components/home/WhatWeDoSection";
import { EventsPreviewSection } from "@/components/home/EventsPreviewSection";
import { CommunityHighlightsSection } from "@/components/home/CommunityHighlightsSection";
import { ProjectShowcaseSection } from "@/components/home/ProjectShowcaseSection";
import { OrganizersSection } from "@/components/home/OrganizersSection";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";

export const metadata: Metadata = {
  title: "GDG on Campus — Amity University Patna | Build. Learn. Connect.",
  description:
    "Official community hub for Google Developer Group (GDG) on Campus at Amity University Patna. Discover workshops, hackathons, student projects, and learning resources.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CommunityIntroSection />
      <WhatWeDoSection />
      <EventsPreviewSection />
      <CommunityHighlightsSection />
      <ProjectShowcaseSection />
      <OrganizersSection />
      <JoinCtaBanner />
    </>
  );
}
