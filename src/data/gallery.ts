import type { GalleryHighlight } from "@/types";

/**
 * Community highlight gallery items.
 */
export const galleryHighlights: GalleryHighlight[] = [
  {
    id: "hl-workshop",
    title: "Hands-on Engineering Workshops",
    category: "Workshops",
    caption: "Small-group code labs focused on building working software together.",
    image: "/images/gallery-workshop.jpg",
    imageAlt: "Students coding together during a hands-on workshop",
    accentColor: "blue",
  },
  {
    id: "hl-hackathon",
    title: "Campus Buildathons & Sprints",
    category: "Hackathons",
    caption: "Rapid ideation, whiteboarding, and shipping prototypes in one focused day.",
    image: "/images/gallery-hackathon.jpg",
    imageAlt: "Student hackathon team brainstorming around sticky notes",
    accentColor: "red",
  },
  {
    id: "hl-techtalk",
    title: "Technical Talks & Architecture Deep Dives",
    category: "Tech Talks",
    caption: "Peer speakers and alumni unpacking real production concepts.",
    image: "/images/gallery-techtalk.svg",
    imageAlt: "Speaker presenting technical concepts to campus audience",
    accentColor: "yellow",
  },
  {
    id: "hl-meetup",
    title: "Peer Meetups & Project Critiques",
    category: "Meetups",
    caption: "Open conversations, portfolio feedback, and welcoming newcomers.",
    image: "/images/gallery-meetup.jpg",
    imageAlt: "Students discussing code in a bright campus lounge",
    accentColor: "green",
  },
];
