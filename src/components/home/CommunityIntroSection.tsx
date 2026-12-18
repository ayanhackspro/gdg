import React from "react";
import {
  BuildPillarIcon,
  ConnectPillarIcon,
  LearnPillarIcon,
} from "@/components/common/PremiumIcons";
import { Reveal } from "@/components/common/MotionPrimitives";

const PILLARS = [
  {
    number: "01",
    title: "Learn",
    description: "Discover technologies and improve your skills.",
    colorHex: "#4285F4",
    textColor: "text-[#1967D2]",
    Icon: LearnPillarIcon,
  },
  {
    number: "02",
    title: "Build",
    description: "Turn ideas into working projects.",
    colorHex: "#EA4335",
    textColor: "text-[#C5221F]",
    Icon: BuildPillarIcon,
  },
  {
    number: "03",
    title: "Connect",
    description: "Meet developers, mentors, and fellow learners.",
    colorHex: "#34A853",
    textColor: "text-[#137333]",
    Icon: ConnectPillarIcon,
  },
];

export function CommunityIntroSection() {
  return (
    <section className="border-b border-[#DADCE0] bg-[#F8F9FA] py-16 sm:py-22">
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
                Community Philosophy
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                More than just a tech club.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <p className="text-base leading-relaxed text-[#5F6368] sm:text-lg">
                GDG on Campus brings students together to explore technology, share
                knowledge, experiment with ideas, and create real-world solutions.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Minimal Three Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.Icon;
            return (
              <Reveal key={pillar.title} delay={index * 0.06}>
                <div className="card-hover-lift flex h-full flex-col justify-between rounded-2xl border border-[#DADCE0]/90 bg-white p-7 hover:border-[#202124]/20 hover:shadow-[0_10px_30px_-10px_rgba(32,33,36,0.08)]">
                  <div className="flex items-center justify-between">
                    <div className={`inline-flex items-center gap-2.5 ${pillar.textColor}`}>
                      <Icon className="h-5 w-5" />
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: pillar.colorHex }}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="font-mono text-xs text-[#5F6368]">
                      {pillar.number}
                    </span>
                  </div>

                  <div className="mt-7">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#202124]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5F6368] sm:text-[15px]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
