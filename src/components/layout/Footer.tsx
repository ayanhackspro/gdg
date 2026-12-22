import React from "react";
import Link from "next/link";
import { ArrowUpRightIcon, GlobeIcon } from "@/components/common/PremiumIcons";
import { InstagramIcon, LinkedInIcon } from "@/components/common/BrandIcons";
import { siteConfig } from "@/config/site";
import { FourColorDots, GoogleMark } from "@/components/common/GoogleMark";

export function Footer() {
  const { links } = siteConfig;

  return (
    <footer className="border-t border-[#DADCE0] bg-[#F8F9FA] text-[#202124]">
      {/* Four-color architectural hairline */}
      <div className="grid h-1 w-full grid-cols-4" aria-hidden="true">
        <div className="bg-[#4285F4]" />
        <div className="bg-[#EA4335]" />
        <div className="bg-[#FBBC04]" />
        <div className="bg-[#34A853]" />
      </div>

      <div className="container-editorial py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Chapter Identity */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <GoogleMark size={38} />
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-[#202124]">
                  {siteConfig.shortName}
                </p>
                <p className="text-sm font-medium text-[#5F6368]">
                  {siteConfig.campusName}
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5F6368]">
              Student-run developer community at {siteConfig.campusName}, {siteConfig.location}.
              Workshops, study jams, hackathons, and learning together.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <FourColorDots />
              <span className="font-mono text-xs text-[#5F6368]">
                Academic Year {siteConfig.academicYear}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[#202124] transition-colors hover:text-[#1967D2]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[#202124] transition-colors hover:text-[#1967D2]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="text-[#202124] transition-colors hover:text-[#1967D2]"
                >
                  Team
                </Link>
              </li>
              <li>
                <Link
                  href="/join"
                  className="text-[#202124] transition-colors hover:text-[#1967D2]"
                >
                  Join Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/events"
                  className="text-[#202124] transition-colors hover:text-[#1967D2]"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-[#202124] transition-colors hover:text-[#1967D2]"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="text-[#202124] transition-colors hover:text-[#1967D2]"
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/roadmaps"
                  className="text-[#202124] transition-colors hover:text-[#1967D2]"
                >
                  Roadmaps
                </Link>
              </li>
            </ul>
          </div>

          {/* Community Channels */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#5F6368]">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={links.officialGdgPlatform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#202124] transition-colors hover:text-[#1967D2]"
                >
                  <GlobeIcon className="h-4 w-4 text-[#4285F4]" />
                  <span>Official GDG Community</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#5F6368]" />
                </a>
              </li>

              {links.instagram.isConfigured && links.instagram.url && (
                <li>
                  <a
                    href={links.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#202124] transition-colors hover:text-[#C5221F]"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#EA4335]" />
                    <span>Instagram</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#5F6368]" />
                  </a>
                </li>
              )}

              {links.linkedin.isConfigured && links.linkedin.url && (
                <li>
                  <a
                    href={links.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#202124] transition-colors hover:text-[#1967D2]"
                  >
                    <LinkedInIcon className="h-4 w-4 text-[#4285F4]" />
                    <span>LinkedIn</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#5F6368]" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Chapter Independence Note */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#DADCE0] pt-7 text-xs text-[#5F6368] md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-relaxed">{siteConfig.disclaimer}</p>
          <p className="shrink-0 font-medium text-[#202124]">
            © 2026 {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
