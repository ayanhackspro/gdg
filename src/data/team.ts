import type { TeamMember } from "@/types";

/**
 * Verified chapter organizers for GDG on Campus – Amity University Patna.
 * Sourced from https://gdg.community.dev/gdg-on-campus-amity-university-patna-india/
 */
export const teamMembers: TeamMember[] = [
  {
    id: "ayan-hussain",
    name: "Ayan Hussain",
    role: "Organizer",
    group: "Organizers",
    bio: "BCA student at Amity University Patna. Works on server management, cloud ops, full-stack web apps, and clean UI/UX.",
    photo: "/images/team/ayan-hussain.jpg",
    photoAlt: "Ayan Hussain, Organizer at GDG on Campus Amity University Patna",
    accentColor: "blue",
    initials: "AH",
    focusAreas: ["Cloud Operations", "Full-Stack Web", "UI/UX"],
    socials: {
      linkedin: "https://www.linkedin.com/in/ayanhacks",
      website: "https://ayanhacks.in/",
    },
  },
  {
    id: "ishaan-singh",
    name: "Ishaan Singh",
    role: "Organizer",
    group: "Organizers",
    bio: "Helps run technical tracks, hackathons, and peer mentorship sessions at Amity University Patna.",
    photo: "/images/team/ishaan-singh.jpg",
    photoAlt: "Ishaan Singh, Organizer at GDG on Campus Amity University Patna",
    accentColor: "green",
    initials: "IS",
    focusAreas: ["Technical Tracks", "Community", "Mentorship"],
    socials: {},
  },
  {
    id: "samriddhi-singh",
    name: "Samriddhi Singh",
    role: "Organizer",
    group: "Organizers",
    bio: "Handles community outreach, beginner onboarding, and student-run learning sessions at Amity University Patna.",
    photoAlt: "Samriddhi Singh, Organizer at GDG on Campus Amity University Patna",
    accentColor: "red",
    initials: "SS",
    focusAreas: ["Community Outreach", "Onboarding", "Study Jams"],
    socials: {},
  },
  {
    id: "gautam-kumar-yadav",
    name: "Gautam Kumar Yadav",
    role: "Co-Organizer",
    group: "Organizers",
    bio: "CS student who built ResumeCraft. Currently exploring web dev, Azure, AI/LLMs, and cloud.",
    photo: "/images/team/gautam-kumar-yadav.jpg",
    photoAlt: "Gautam Kumar Yadav, Co-Organizer at GDG on Campus Amity University Patna",
    accentColor: "yellow",
    initials: "GY",
    focusAreas: ["Node.js", "Python & AI", "Cloud"],
    socials: {
      website: "https://resumecraft.co.in/",
    },
  },
  {
    id: "abhishek-kumar",
    name: "Abhishek Kumar",
    role: "Co-Organizer",
    group: "Organizers",
    bio: "BCA student working with Python, SQL, and the MERN stack. Built projects like GraamSevaa.",
    photo: "/images/team/abhishek-kumar.jpg",
    photoAlt: "Abhishek Kumar, Co-Organizer at GDG on Campus Amity University Patna",
    accentColor: "blue",
    initials: "AK",
    focusAreas: ["MERN Stack", "Python & SQL", "Web Dev"],
    socials: {
      linkedin: "https://www.linkedin.com/in/abhishek-kumar-b00480376",
      website: "https://test-api-hacks14.vercel.app",
    },
  },
  {
    id: "aman-kumar",
    name: "Aman Kumar",
    role: "Event Lead",
    group: "Organizers",
    bio: "B.Tech CSE (AI & ML) student building full-stack and AI apps like SafeScript AI and RecallAI. Leads event planning and hackathons.",
    photo: "/images/team/aman-kumar.jpg",
    photoAlt: "Aman Kumar, Event Lead at GDG on Campus Amity University Patna",
    accentColor: "green",
    initials: "AK",
    focusAreas: ["AI & ML", "Full-Stack", "Event Lead"],
    socials: {},
  },
];

export const organizers = teamMembers.filter((m) => m.group === "Organizers");
