import { ImageResponse } from "next/og";
import { BrandOgCanvas } from "@/lib/og-canvas";

export const alt =
  "GDG on Campus — Amity University Patna | Build. Learn. Connect.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<BrandOgCanvas />, {
    ...size,
  });
}
