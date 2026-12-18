# GDG on Campus — Amity University Patna

Official community website for **Google Developer Group (GDG) on Campus – Amity University Patna**. Built with Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion.

> Independent, student-run developer community at Amity University Patna. Part of the Google Developer Groups on Campus program — not a corporate website of or operated by Google LLC.

## Pages

- `/` — Home (Hero, Community Philosophy, What We Do, Events Preview, Community Highlights lightbox gallery, Organizers, Join CTA)
- `/about` — Mission, vision, values, and chapter overview
- `/events` & `/events/[slug]` — Event discovery with filtering/search and full detail template
- `/projects` — Student project showcase with category and tech-stack filtering
- `/resources` — Curated official Google developer documentation and learning guides
- `/team` — Chapter organizers (sourced from the official GDG chapter page)
- `/join` — Membership guide, benefits, guidelines, and direct GDG portal CTA

## Tech Stack

- **Framework:** Next.js 16 (App Router, Cache Components, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`Plus Jakarta Sans`, `Inter`, `Montserrat`)
- **Motion:** Framer Motion + CSS `@starting-style` transitions (`prefers-reduced-motion` aware)
- **Icons:** Custom dual-tone SVG icon system (`src/components/common/PremiumIcons.tsx`)

## Project Structure

```text
src/
  app/              # App Router pages, sitemap.ts, robots.ts, not-found.tsx
  components/       # Navigation, layout, hero, home sections, cards, icons
  config/site.ts    # Chapter name, official GDG portal, LinkedIn, Instagram
  data/             # Centralized editable content (team, events, projects, resources, gallery)
  lib/              # Color tokens and content query helpers
  types/            # Shared TypeScript interfaces
public/images/      # Local community photography, SVG previews, and organizer portraits
```

## Updating Content

Organizers can update content without modifying UI components:

- **Links & Socials:** `src/config/site.ts`
- **Organizers:** `src/data/team.ts` (portraits live in `public/images/team/`)
- **Events:** `src/data/events.ts`
- **Projects:** `src/data/projects.ts`
- **Resources:** `src/data/resources.ts`
- **Gallery Highlights:** `src/data/gallery.ts`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build & Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
npm start
```

## Environment Variables

Copy `.env.example` to `.env.local` when deploying with a custom domain:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```
