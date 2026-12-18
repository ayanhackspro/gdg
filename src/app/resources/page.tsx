import type { Metadata } from "next";
import { resourcesData } from "@/data/resources";
import { PageHeader } from "@/components/common/PageHeader";
import { ResourcesExplorer } from "@/components/resources/ResourcesExplorer";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Curated developer documentation, learning roadmaps, workshop slides, and Google technology guides for Amity University Patna students.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Learning Library"
        accent="yellow"
        title="Roadmaps, documentation, and workshop decks."
        description="Curated official guides across Google technologies, modern web engineering, mobile UI, and cloud computing."
      />

      <section className="py-14 sm:py-20">
        <div className="container-editorial">
          <ResourcesExplorer resources={resourcesData} />
        </div>
      </section>

      <JoinCtaBanner />
    </>
  );
}
