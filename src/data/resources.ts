import type { LearningResource } from "@/types";

/**
 * Curated official developer learning resources for GDG on Campus – Amity University Patna.
 */
export const resourcesData: LearningResource[] = [
  {
    id: "res-gemini-quickstart",
    title: "Gemini API Developer Documentation",
    description:
      "Official Google AI developer guides covering structured JSON outputs, function calling, multimodal inputs, and SDK quickstarts.",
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
      "Comprehensive widgets, layout fundamentals, and adaptive Material Design 3 theming guides directly from the Flutter team.",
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
      "Authentication, Firestore data modeling, and rapid hackathon deployment guides tailored for student web and mobile teams.",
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
      "Curated tutorials on Core Web Vitals, semantic HTML, responsive CSS, accessibility, and browser performance engineering.",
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
      "Structured hands-on cloud labs covering containers, Cloud Run, networking basics, and serverless architectures.",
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
      "Color roles, type scale, elevation, motion tokens, and accessible contrast practices from Google's official Material 3 specification.",
    category: "Developer Tools",
    thumbnail: "/images/project-campus-pulse.svg",
    thumbnailAlt: "Material Design 3 interface showcase",
    externalUrl: "https://m3.material.io/",
    accentColor: "green",
    level: "All Levels",
  },
];
