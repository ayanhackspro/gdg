import React from "react";
import type { GoogleColorToken } from "@/types";
import { getGoogleColorStyles } from "@/lib/theme";

interface AccentBadgeProps {
  children: React.ReactNode;
  accent?: GoogleColorToken;
  variant?: "soft" | "outline";
  className?: string;
}

export function AccentBadge({
  children,
  accent = "blue",
  variant = "soft",
  className = "",
}: AccentBadgeProps) {
  const styles = getGoogleColorStyles(accent);
  const variantClasses =
    variant === "soft"
      ? `${styles.bgSoft} ${styles.text} border ${styles.border}`
      : "bg-white text-[#5F6368] border border-[#DADCE0]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${variantClasses} ${className}`}
    >
      {children}
    </span>
  );
}
