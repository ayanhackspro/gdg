import { eventsData } from "@/data/events";
import { projectsData } from "@/data/projects";
import { resourcesData } from "@/data/resources";
import { teamMembers } from "@/data/team";
import type {
  CommunityEvent,
  CommunityProject,
  LearningResource,
  TeamMember,
} from "@/types";

export function getAllEvents(): CommunityEvent[] {
  return eventsData;
}

export function getUpcomingEvents(): CommunityEvent[] {
  return eventsData.filter((event) => event.status === "upcoming");
}

export function getPastEvents(): CommunityEvent[] {
  return eventsData.filter((event) => event.status === "past");
}

export function getEventBySlug(slug: string): CommunityEvent | undefined {
  return eventsData.find((event) => event.slug === slug);
}

export function getOrganizersByIds(ids: string[]): TeamMember[] {
  return ids
    .map((id) => teamMembers.find((member) => member.id === id))
    .filter((member): member is TeamMember => Boolean(member));
}

export function getResourcesByIds(ids: string[]): LearningResource[] {
  return ids
    .map((id) => resourcesData.find((res) => res.id === id))
    .filter((res): res is LearningResource => Boolean(res));
}

export function getFeaturedProjects(): CommunityProject[] {
  return projectsData.filter((project) => project.featured);
}
