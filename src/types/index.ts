export type GoogleColorToken = "blue" | "red" | "yellow" | "green";

export type EventCategory =
  | "Workshops"
  | "Hackathons"
  | "Tech Talks"
  | "Meetups"
  | "Community Sessions";

export type EventStatus = "upcoming" | "past";

export interface EventScheduleItem {
  time: string;
  title: string;
  speaker?: string;
  description?: string;
}

export interface CommunityEvent {
  slug: string;
  title: string;
  category: EventCategory;
  status: EventStatus;
  academicYear: string;
  date: string;
  time: string;
  venue: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  coverAlt: string;
  registrationUrl: string;
  registrationLabel?: string;
  isSample?: boolean;
  accentColor: GoogleColorToken;
  tags: string[];
  schedule: EventScheduleItem[];
  organizerIds: string[];
  galleryImages: {
    src: string;
    alt: string;
    caption?: string;
  }[];
  relatedResourceIds: string[];
}

export type ProjectCategory =
  | "Web & Cloud"
  | "Mobile & Flutter"
  | "AI & ML"
  | "Campus & Civic";

export interface ProjectContributor {
  name: string;
  role: string;
  githubUrl?: string;
}

export interface CommunityProject {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  techStack: string[];
  contributors: ProjectContributor[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  accentColor: GoogleColorToken;
  isSample?: boolean;
  featured?: boolean;
}

export type ResourceCategory =
  | "Workshop Presentations"
  | "Learning Roadmaps"
  | "Tutorials"
  | "Documentation"
  | "Recorded Sessions"
  | "Developer Tools"
  | "Google Technologies";

export interface LearningResource {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  thumbnail: string;
  thumbnailAlt: string;
  externalUrl: string;
  relatedEventSlug?: string;
  relatedEventTitle?: string;
  accentColor: GoogleColorToken;
  level?: "Beginner" | "Intermediate" | "All Levels";
  isSample?: boolean;
}

export type TeamGroup =
  | "Organizers"
  | "Core Team"
  | "Volunteers"
  | "Community Contributors";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: TeamGroup;
  bio: string;
  photo?: string;
  photoAlt?: string;
  accentColor: GoogleColorToken;
  initials: string;
  focusAreas?: string[];
  socials: {
    linkedin?: string;
    github?: string;
    website?: string;
  };
  isEditablePlaceholder?: boolean;
}

export interface GalleryHighlight {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  accentColor: GoogleColorToken;
  isSample?: boolean;
}

export type RoadmapLevel = "Beginner" | "Beginner to Intermediate" | "All Levels";

export interface RoadmapResourceLink {
  label: string;
  url: string;
  note: string;
}

export interface RoadmapPhase {
  number: string;
  title: string;
  timeframe: string;
  summary: string;
  learnItems: {
    id: string;
    label: string;
    detail: string;
  }[];
  tools: string[];
  checkpoint: string;
}

export interface RoadmapGuide {
  slug: string;
  title: string;
  shortTitle: string;
  category:
    | "AI & Coding"
    | "Agents & MCP"
    | "Cloud & Ops"
    | "Growth & Search"
    | "Web"
    | "Mobile";
  level: RoadmapLevel;
  accentColor: GoogleColorToken;
  readTime: string;
  tagline: string;
  overview: string;
  whoIsThisFor: string;
  endGoal: string;
  corePrinciples: string[];
  phases: RoadmapPhase[];
  commonMistakes: string[];
  starterProject: {
    title: string;
    summary: string;
    deliverables: string[];
  };
  resources: RoadmapResourceLink[];
  relatedSlugs: string[];
}
