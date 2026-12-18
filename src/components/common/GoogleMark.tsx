import React from "react";

interface GoogleMarkProps {
  className?: string;
  size?: number;
}

/**
 * Clean geometric GDG bracket mark inspired by Google Developer Groups branding.
 */
export function GoogleMark({ className = "", size = 36 }: GoogleMarkProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.62)}
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left chevron: Red (top) & Blue (bottom) */}
      <rect
        x="4"
        y="17.5"
        width="20"
        height="7"
        rx="3.5"
        transform="rotate(-35 4 17.5)"
        fill="#EA4335"
      />
      <rect
        x="8"
        y="16.5"
        width="20"
        height="7"
        rx="3.5"
        transform="rotate(35 8 16.5)"
        fill="#4285F4"
      />

      {/* Right chevron: Green (top) & Yellow (bottom) */}
      <rect
        x="40"
        y="5.5"
        width="20"
        height="7"
        rx="3.5"
        transform="rotate(35 40 5.5)"
        fill="#34A853"
      />
      <rect
        x="36"
        y="28.5"
        width="20"
        height="7"
        rx="3.5"
        transform="rotate(-35 36 28.5)"
        fill="#FBBC04"
      />
    </svg>
  );
}

/**
 * Four-dot Google accent divider / marker.
 */
export function FourColorDots({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`} aria-hidden="true">
      <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
      <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
      <span className="h-2 w-2 rounded-full bg-[#FBBC04]" />
      <span className="h-2 w-2 rounded-full bg-[#34A853]" />
    </span>
  );
}
