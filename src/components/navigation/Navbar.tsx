"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  GlobeIcon,
  MenuIcon,
} from "@/components/common/PremiumIcons";
import { InstagramIcon, LinkedInIcon } from "@/components/common/BrandIcons";
import { siteConfig } from "@/config/site";
import { GoogleMark } from "@/components/common/GoogleMark";

const MOBILE_ROUTE_DOTS: Record<string, string> = {
  "/": "#4285F4",
  "/about": "#EA4335",
  "/events": "#FBBC04",
  "/projects": "#34A853",
  "/resources": "#4285F4",
  "/team": "#EA4335",
};

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Avoid duplicating /join right above the primary "Join Community" CTA in the mobile menu
  const mobileLinks = siteConfig.navLinks.filter((link) => link.href !== "/join");
  const { links } = siteConfig;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#DADCE0] bg-white/95 backdrop-blur-md">
      <div className="container-editorial flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        {/* Brand Identity */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3 rounded-lg py-1 focus-visible:outline-none"
          aria-label="GDG on Campus Amity University Patna Home"
        >
          <GoogleMark
            size={34}
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-display text-sm font-bold tracking-tight text-[#202124] sm:text-base">
              {siteConfig.shortName}
            </span>
            <span className="block truncate text-xs font-medium text-[#5F6368]">
              {siteConfig.campusName}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#E8F0FE] text-[#1967D2]"
                    : "text-[#5F6368] hover:bg-[#F8F9FA] hover:text-[#202124]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/join"
            className="press-feedback hidden whitespace-nowrap rounded-full bg-[#4285F4] px-5 py-2.5 text-sm font-medium text-white shadow-xs hover:bg-[#1967D2] hover:shadow-sm sm:inline-flex sm:items-center sm:gap-1.5"
          >
            <span>Join Community</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setOpenPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="press-feedback inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DADCE0] bg-white text-[#202124] hover:bg-[#F8F9FA] lg:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Tap-outside backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.12 : 0.18 }}
              onClick={() => setOpenPath(null)}
              aria-hidden="true"
              className="fixed inset-x-0 top-16 bottom-0 z-30 bg-[#202124]/25 backdrop-blur-[2px] sm:top-[72px] lg:hidden"
            />

            {/* Floating Sheet Panel (transform + opacity only) */}
            <motion.div
              id="mobile-navigation-drawer"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.12, ease: "easeOut" }
                  : { duration: 0.22, ease: [0.23, 1, 0.32, 1] }
              }
              className="absolute inset-x-0 top-full z-40 rounded-b-3xl border-b border-[#DADCE0] bg-white shadow-[0_24px_48px_-16px_rgba(32,33,36,0.18)] lg:hidden"
            >
              <nav
                aria-label="Mobile Navigation"
                className="container-editorial py-5"
              >
                {/* Clean editorial route list */}
                <ul className="divide-y divide-[#DADCE0]/60">
                  {mobileLinks.map((link, index) => {
                    const active = isActive(link.href);
                    const dotColor = MOBILE_ROUTE_DOTS[link.href] || "#4285F4";
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setOpenPath(null)}
                          className={`press-feedback group flex min-h-[52px] items-center justify-between px-1.5 py-2.5 transition-colors ${
                            active
                              ? "text-[#1967D2]"
                              : "text-[#202124] hover:text-[#1967D2]"
                          }`}
                        >
                          <span className="flex items-center gap-3.5">
                            <span
                              className="h-2 w-2 rounded-full transition-opacity"
                              style={{
                                backgroundColor: dotColor,
                                opacity: active ? 1 : 0.35,
                              }}
                              aria-hidden="true"
                            />
                            <span className="font-display text-[17px] font-semibold tracking-tight">
                              {link.label}
                            </span>
                            <span className="font-mono text-[11px] font-medium text-[#5F6368]/70">
                              0{index + 1}
                            </span>
                          </span>

                          <ArrowRightIcon
                            className={`h-4 w-4 transition-transform ${
                              active
                                ? "translate-x-0.5 text-[#1967D2]"
                                : "text-[#5F6368]/60 group-hover:translate-x-0.5 group-hover:text-[#1967D2]"
                            }`}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Primary Join CTA */}
                <div className="mt-5">
                  <Link
                    href="/join"
                    onClick={() => setOpenPath(null)}
                    className="press-feedback flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#4285F4] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1967D2]"
                  >
                    <span>Join Community</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </Link>
                </div>

                {/* Official Chapter Channels */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 pt-2">
                  <a
                    href={links.officialGdgPlatform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press-feedback inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-medium text-[#202124] hover:bg-[#F1F3F4]"
                  >
                    <GlobeIcon className="h-3.5 w-3.5 text-[#4285F4]" />
                    <span>GDG Portal</span>
                  </a>

                  {links.instagram.isConfigured && links.instagram.url && (
                    <a
                      href={links.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press-feedback inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-medium text-[#202124] hover:bg-[#F1F3F4]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5 text-[#EA4335]" />
                      <span>Instagram</span>
                    </a>
                  )}

                  {links.linkedin.isConfigured && links.linkedin.url && (
                    <a
                      href={links.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press-feedback inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-medium text-[#202124] hover:bg-[#F1F3F4]"
                    >
                      <LinkedInIcon className="h-3.5 w-3.5 text-[#4285F4]" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
