import type { GoogleColorToken } from "@/types";

export interface GoogleColorStyles {
  hex: string;
  bgSoft: string;
  bgSolid: string;
  text: string;
  border: string;
  dot: string;
  ring: string;
}

export const GOOGLE_COLOR_MAP: Record<GoogleColorToken, GoogleColorStyles> = {
  blue: {
    hex: "#4285F4",
    bgSoft: "bg-[#E8F0FE]",
    bgSolid: "bg-[#4285F4]",
    text: "text-[#1967D2]",
    border: "border-[#4285F4]/30",
    dot: "bg-[#4285F4]",
    ring: "ring-[#4285F4]/25",
  },
  red: {
    hex: "#EA4335",
    bgSoft: "bg-[#FCE8E6]",
    bgSolid: "bg-[#EA4335]",
    text: "text-[#C5221F]",
    border: "border-[#EA4335]/30",
    dot: "bg-[#EA4335]",
    ring: "ring-[#EA4335]/25",
  },
  yellow: {
    hex: "#FBBC04",
    bgSoft: "bg-[#FEF7E0]",
    bgSolid: "bg-[#FBBC04]",
    text: "text-[#B06000]",
    border: "border-[#FBBC04]/45",
    dot: "bg-[#FBBC04]",
    ring: "ring-[#FBBC04]/30",
  },
  green: {
    hex: "#34A853",
    bgSoft: "bg-[#E6F4EA]",
    bgSolid: "bg-[#34A853]",
    text: "text-[#137333]",
    border: "border-[#34A853]/30",
    dot: "bg-[#34A853]",
    ring: "ring-[#34A853]/25",
  },
};

export function getGoogleColorStyles(token: GoogleColorToken): GoogleColorStyles {
  return GOOGLE_COLOR_MAP[token];
}
