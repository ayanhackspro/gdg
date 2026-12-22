/**
 * Centralized site configuration for GDG on Campus – Amity University Patna.
 */

export const siteConfig = {
  name: "GDG on Campus — Amity University Patna",
  shortName: "GDG on Campus",
  campusName: "Amity University Patna",
  location: "Patna, Bihar, India",
  tagline: "Build. Learn. Connect.",
  description:
    "GDG on Campus at Amity University Patna. A student-run developer community for workshops, hackathons, projects, and learning together.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://gdgocaup.vercel.app").replace(
    /\/+$/,
    ""
  ),
  academicYear: "2026–27",

  links: {
    officialGdgPlatform: {
      url: "https://gdg.community.dev/gdg-on-campus-amity-university-patna-india/",
      label: "Official GDG Community Portal",
      isChapterSpecificConfigured: true,
    },
    joinCommunityForm: {
      url: "https://gdg.community.dev/gdg-on-campus-amity-university-patna-india/",
      label: "Official GDG on Campus Chapter Portal",
      isConfigured: true,
    },
    instagram: {
      url: "https://www.instagram.com/gdgoc.amitypatna/",
      handle: "@gdgoc.amitypatna",
      isConfigured: true,
    },
    linkedin: {
      url: "https://www.linkedin.com/company/gdg-on-campus-amity-university-patna/",
      handle: "GDG on Campus – Amity University Patna",
      isConfigured: true,
    },
    github: {
      url: "",
      handle: "",
      isConfigured: false,
    },
  },

  navLinks: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/events", label: "Events" },
    { href: "/projects", label: "Projects" },
    { href: "/roadmaps", label: "Roadmaps" },
    { href: "/resources", label: "Resources" },
    { href: "/team", label: "Team" },
  ],

  disclaimer:
    "GDG on Campus – Amity University Patna is a student-run developer community at Amity University Patna. It's part of the Google Developer Groups on Campus program, not a corporate website of or operated by Google LLC.",
} as const;
