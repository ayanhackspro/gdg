import React from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@/components/common/PremiumIcons";
import { siteConfig } from "@/config/site";

export function JoinCtaBanner() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container-editorial">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#DADCE0] bg-[#F8F9FA] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          {/* Expressive Google I/O geometric accents */}
          <div
            className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[#4285F4]/12"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 right-28 h-40 w-40 rounded-3xl rotate-12 bg-[#FBBC04]/18"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-10 right-16 hidden h-10 w-10 rounded-full border-4 border-[#EA4335]/40 sm:block"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-10 left-12 hidden h-3 w-16 rounded-full bg-[#34A853]/40 lg:block"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-3.5 py-1 font-mono text-xs font-medium text-[#5F6368]">
              <span className="h-2 w-2 rounded-full bg-[#34A853]" aria-hidden="true" />
              Open to all students at Amity University Patna
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Your next big idea starts here.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#5F6368] sm:text-lg">
              Whether you&apos;re just starting with technology or already building
              something exciting, there&apos;s a place for you here.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/join"
                className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#4285F4] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1967D2] hover:shadow-sm"
              >
                <span>Join the Community</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <a
                href={siteConfig.links.officialGdgPlatform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="press-feedback inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-6 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F1F3F4]"
              >
                <span>Follow Us</span>
                <ArrowUpRightIcon className="h-4 w-4 text-[#5F6368]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
