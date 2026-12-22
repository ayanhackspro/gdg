import type { GalleryHighlight } from "@/types";

/**
 * Community highlight gallery items.
 */
export const galleryHighlights: GalleryHighlight[] = [
  {
    id: "hl-workshop",
    title: "Hands-on Engineering Workshops",
    category: "Workshops",
    caption: "Small-group labs where we build working software together.",
    image: "/images/gallery-workshop.jpg",
    imageAlt: "Students coding together during a hands-on workshop",
    accentColor: "blue",
  },
  {
    id: "hl-hackathon",
    title: "Campus Buildathons & Sprints",
    category: "Hackathons",
    caption: "Brainstorming, whiteboarding, and shipping a working demo in a day.",
    image: "/images/gallery-hackathon.jpg",
    imageAlt: "Student hackathon team brainstorming around sticky notes",
    accentColor: "red",
  },
  {
    id: "hl-techtalk",
    title: "Technical Talks & Architecture Deep Dives",
    category: "Tech Talks",
    caption: "Talks from seniors and alumni on how real apps get built.",
    image: "/images/gallery-techtalk.svg",
    imageAlt: "Speaker presenting technical concepts to campus audience",
    accentColor: "yellow",
  },
  {
    id: "hl-meetup",
    title: "Peer Meetups & Project Critiques",
    category: "Meetups",
    caption: "Open chats, project feedback, and helping newcomers get started.",
    image: "/images/gallery-meetup.jpg",
    imageAlt: "Students discussing code in a bright campus lounge",
    accentColor: "green",
  },
];
