import type { LearningResource } from "@/types";

/**
 * Official developer learning resources for GDG on Campus – Amity University Patna.
 */
export const resourcesData: LearningResource[] = [
  {
    id: "res-gemini-quickstart",
    title: "Gemini API Developer Documentation",
    description:
      "Official Google AI docs for structured outputs, function calling, multimodal prompts, and quickstarts.",
    category: "Google Technologies",
    thumbnail: "/images/project-dev-notes.svg",
    thumbnailAlt: "Developer documentation interface preview",
    externalUrl: "https://ai.google.dev/gemini-api/docs",
    accentColor: "blue",
    level: "Beginner",
  },
  {
    id: "res-flutter-docs",
    title: "Flutter & Material 3 Official Docs",
    description:
      "Widgets, layouts, and Material Design 3 theming straight from the Flutter docs.",
    category: "Documentation",
    thumbnail: "/images/project-campus-pulse.svg",
    thumbnailAlt: "Flutter Material 3 cross-platform app layout",
    externalUrl: "https://docs.flutter.dev/ui/design/material",
    accentColor: "green",
    level: "All Levels",
  },
  {
    id: "res-firebase-starter",
    title: "Firebase Build & Hosting Guides",
    description:
      "Auth, Firestore setup, and fast hosting guides that work well for hackathon projects.",
    category: "Google Technologies",
    thumbnail: "/images/project-civic-sense.svg",
    thumbnailAlt: "Cloud dashboard and mapping interface",
    externalUrl: "https://firebase.google.com/docs",
    accentColor: "yellow",
    level: "Beginner",
  },
  {
    id: "res-web-roadmap",
    title: "Web.dev Modern Web Fundamentals",
    description:
      "Guides on Core Web Vitals, HTML, responsive CSS, accessibility, and page performance.",
    category: "Learning Roadmaps",
    thumbnail: "/images/gallery-meetup.jpg",
    thumbnailAlt: "Students learning modern web engineering",
    externalUrl: "https://web.dev/learn",
    accentColor: "blue",
    level: "All Levels",
  },
  {
    id: "res-cloud-docs",
    title: "Google Cloud Skills Boost & Labs",
    description:
      "Hands-on cloud labs covering containers, Cloud Run, networking basics, and serverless apps.",
    category: "Tutorials",
    thumbnail: "/images/gallery-techtalk.svg",
    thumbnailAlt: "Technical talk presentation on cloud architecture",
    externalUrl: "https://www.cloudskillsboost.google/",
    accentColor: "red",
    level: "Intermediate",
  },
  {
    id: "res-design-systems",
    title: "Material Design 3 Guidelines & Tokens",
    description:
      "Colour roles, type scale, spacing, and contrast guidelines from the official Material 3 docs.",
    category: "Developer Tools",
    thumbnail: "/images/project-campus-pulse.svg",
    thumbnailAlt: "Material Design 3 interface showcase",
    externalUrl: "https://m3.material.io/",
    accentColor: "green",
    level: "All Levels",
  },
];
