import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/PremiumIcons";
import { projectsData } from "@/data/projects";
import { PageHeader } from "@/components/common/PageHeader";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore student-built software projects, open-source tools, and prototypes from GDG on Campus – Amity University Patna.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Student Project Showcase"
        accent="green"
        title="From ideas to working software."
        description="A showcase for software projects and open-source tools built by students across Amity University Patna."
      >
        <Link
          href="/join"
          className="inline-flex items-center gap-2 rounded-full bg-[#34A853] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <span>Build with a project team</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </PageHeader>

      <section className="py-14 sm:py-20">
        <div className="container-editorial">
          <ProjectsExplorer projects={projectsData} />
        </div>
      </section>

      <JoinCtaBanner />
    </>
  );
}
