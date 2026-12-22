import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/PremiumIcons";
import { getAllRoadmaps } from "@/lib/content";
import { RoadmapHeroMap } from "@/components/roadmaps/RoadmapHeroMap";
import { RoadmapsExplorer } from "@/components/roadmaps/RoadmapsExplorer";
import { RoadmapFinder } from "@/components/roadmaps/RoadmapFinder";
import { SectionHeader } from "@/components/common/SectionHeader";
import { JoinCtaBanner } from "@/components/common/JoinCtaBanner";

export const metadata: Metadata = {
  title: "Roadmaps",
  description:
    "Interactive GDG on Campus roadmap guides for Professional Vibe Coding, DevOps, SEO, Full-Stack Web, Flutter, and Applied AI.",
  alternates: { canonical: "/roadmaps" },
};

const TRACK_COMBOS = [
  {
    label: "AI Systems & Agents",
    summary: "Go from sharp prompts to reusable skills, MCP servers, and bounded agents.",
    dot: "#4285F4",
    steps: [
      { slug: "context-engineering", label: "Context Engineering" },
      { slug: "agent-skills", label: "Agent Skills" },
      { slug: "mcp", label: "MCP" },
    ],
  },
  {
    label: "Solo Builder",
    summary: "Go from idea to a fast, discoverable live product.",
    dot: "#34A853",
    steps: [
      { slug: "full-stack-web", label: "Full-Stack Web" },
      { slug: "professional-vibe-coding", label: "Vibe Coding" },
      { slug: "seo", label: "SEO" },
    ],
  },
  {
    label: "Cloud & Infra",
    summary: "Build an app, containerize it, automate CI/CD, and run agents safely.",
    dot: "#EA4335",
    steps: [
      { slug: "devops", label: "DevOps" },
      { slug: "ai-agents", label: "AI Agents" },
      { slug: "mcp", label: "MCP" },
    ],
  },
];

export default function RoadmapsPage() {
  const roadmaps = getAllRoadmaps();
  const totalPhases = roadmaps.reduce((acc, r) => acc + r.phases.length, 0);
  const totalSteps = roadmaps.reduce(
    (acc, r) => acc + r.phases.reduce((s, p) => s + p.learnItems.length, 0),
    0
  );

  return (
    <>
      {/* 1. Distinctive Centered Google I/O Hero + Interactive Node-Flow Preview */}
      <section className="relative overflow-hidden border-b border-[#DADCE0] bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-22">
        <div
          className="io-dot-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]"
          aria-hidden="true"
        />

        {/* Subtle Google geometric framing shapes */}
        <div
          className="pointer-events-none absolute top-14 left-6 hidden h-12 w-12 rounded-2xl rotate-12 bg-[#FBBC04]/75 md:block lg:left-16 lg:h-16 lg:w-16"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-20 right-6 hidden h-12 w-12 rounded-full border-[5px] border-[#4285F4]/35 md:block lg:right-20 lg:h-16 lg:w-16"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-52 right-10 hidden h-5 w-14 rounded-full bg-[#34A853]/45 lg:block"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-48 left-12 hidden h-6 w-6 rounded-full bg-[#EA4335]/70 lg:block"
          aria-hidden="true"
        />

        <div className="container-editorial relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="animate-soft-rise font-display text-[2.45rem] leading-[1.04] font-extrabold tracking-tight text-[#202124] sm:text-6xl lg:text-[4.1rem]">
              Pick a track.{" "}
              <span className="text-[#4285F4]">Ship real work.</span>
            </h1>

            <p className="animate-soft-rise-delay-1 mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5F6368] sm:text-lg">
              Step-by-step guides for Vibe Coding, MCP, Agent Skills, AI Agents,
              Context Engineering, DevOps, SEO, Web, and Flutter. Track progress
              in your browser or download any guide as PDF.
            </p>

            <div className="animate-soft-rise-delay-2 mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#guides"
                className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#4285F4] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1967D2]"
              >
                <span>Browse all tracks</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href="#finder"
                className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F8F9FA]"
              >
                <span>Help me pick</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 font-mono text-xs text-[#5F6368]">
              <span>{roadmaps.length} roadmaps</span>
              <span className="text-[#DADCE0]" aria-hidden="true">
                •
              </span>
              <span>{totalPhases} phases</span>
              <span className="text-[#DADCE0]" aria-hidden="true">
                •
              </span>
              <span>{totalSteps} checkable steps</span>
            </div>
          </div>

          {/* Interactive Subway-Map Flow Preview */}
          <RoadmapHeroMap roadmaps={roadmaps} />
        </div>
      </section>

      {/* 2. Asymmetric Bento Roadmaps Catalog */}
      <section
        id="guides"
        className="scroll-mt-20 border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-22"
      >
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Full Library"
            accent="blue"
            title="All chapter roadmaps."
            description="Every guide has clear phases, real tools, mistakes to avoid, and one starter project."
          />

          <div className="mt-10">
            <RoadmapsExplorer roadmaps={roadmaps} />
          </div>
        </div>
      </section>

      {/* 3. High-Contrast Dark Editorial Band — Suggested Track Combos */}
      <section className="bg-[#202124] py-16 text-white sm:py-22">
        <div className="container-editorial">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#8AB4F8]">
              Study Paths
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Three practical combos.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/70">
              Skills click faster together. Pick a combo to see which three guides
              pair best depending on what you want to build.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {TRACK_COMBOS.map((combo) => (
              <div
                key={combo.label}
                className="flex flex-col justify-between rounded-3xl border border-white/12 bg-white/[0.04] p-7"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: combo.dot }}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-xl font-bold text-white">
                      {combo.label}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                    {combo.summary}
                  </p>
                </div>

                <div className="mt-6 space-y-2">
                  {combo.steps.map((step, i) => (
                    <Link
                      key={step.slug}
                      href={`/roadmaps/${step.slug}`}
                      className="press-feedback group flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white hover:border-white/30 hover:bg-white/[0.08]"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-white/50">
                          0{i + 1}
                        </span>
                        <span>{step.label}</span>
                      </span>
                      <ArrowRightIcon className="h-3.5 w-3.5 text-white/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive 2-Step Track Finder */}
      <section
        id="finder"
        className="scroll-mt-20 border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-22"
      >
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Quick Match"
            accent="green"
            title="Not sure where to start?"
            description="Answer two quick questions to get a starting guide and what to pair next."
          />

          <div className="mt-10">
            <RoadmapFinder roadmaps={roadmaps} />
          </div>
        </div>
      </section>

      <JoinCtaBanner />
    </>
  );
}
