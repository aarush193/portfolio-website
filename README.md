# Aarush Solomon — Developer Portfolio

Personal software engineering portfolio built with **SvelteKit**, **Svelte 5 Runes**, **TypeScript**, and **Tailwind CSS v4**. Designed around the **Monochrome Plus (Signal Vermilion)** dark theme and **Editorial Swiss** light theme, with static prerendering for Vercel.

## Features

- **Hero & Topographic Parallax:** Two-speed scroll contour backdrop, clipboard email copy button, and Faridabad location telemetry (`Hero.svelte`).
- **Work Showcase & UI Miniatures:** Sticky left browser preview stage paired with a scrolling project list on desktop and inline cards on mobile, rendering theme-aware miniature interfaces for every project (`WorkSection.svelte`, `ProjectMiniature.svelte`).
- **Project Case Studies (`/projects/[slug]`):** Dedicated routes with a sticky reading-progress rail, architectural breakdowns, and interactive route/escrow sandboxes (`ProjectSimulator.svelte`).
- **Experience & Skills Explorer:** Switchable internship timeline (**CloudplayXP** & **Radixcube Solutions**) with hover-synced bullet illumination, one-click plain-text highlight copying, education/leadership credentials, and an interactive technology telemetry panel (`ExperienceSection.svelte`, `CapabilitiesSection.svelte`).
- **Command Palette (`⌘K` / `Ctrl+K`):** Keyboard-first jump navigation across sections, project case studies, theme toggling, and email copying (`CommandPalette.svelte`).
- **Adaptive Motion & Input Handling:** Scroll-driven motion (`scrollMotion.ts`), 3D perspective tilt (`tilt.ts`), and unified pointer/scroll spotlight tracking (`spotlight.ts`) with automatic touch-device support and `prefers-reduced-motion` fallbacks.
- **SEO & Metadata:** Prerendered routes, canonical URLs, JSON-LD `Person` / `WebSite` / `SoftwareApplication` schemas, `og-image.png`, `sitemap.xml`, and `robots.txt`.

## Featured Projects

| Project | Year | Focus | Stack |
| :--- | :--- | :--- | :--- |
| **TripPlanner AI** | 2026 | Multimodal screenshot landmark extraction + Haversine & 2-Opt route optimization | Next.js 16, React 19, TypeScript, Gemini 3.7 Vision, Supabase |
| **SkillSwap** | 2026 | Peer-to-peer time-bank platform with atomic PostgreSQL RPC escrow locks | Next.js 16, React, TypeScript, Supabase, PostgreSQL, PL/pgSQL |
| **Express Gym Platform** | 2025 | Multi-page server-routed fitness site with validated contact handling | Node.js, Express.js, HTML5, CSS3, JavaScript |
| **Todo List App** | 2025 | Task manager with nested subtasks, live filters, and LocalStorage persistence | JavaScript, HTML5, CSS3, LocalStorage |
| **Notes App** | 2025 | Hook-driven React notes workspace with instant keyword filtering | React, JavaScript, CSS3, LocalStorage |

## Tech Stack

- **Framework:** SvelteKit 3 + Svelte 5 (Runes) + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + semantic CSS custom properties
- **Icons:** `@lucide/svelte`
- **Deployment:** Vercel (`@sveltejs/adapter-vercel`)

## Project Structure

```text
src/
├── app.css                            # Theme tokens, grid patterns & motion rules
├── app.html                           # Font preconnects & theme bootstrap
├── lib/
│   ├── seo.ts                         # OpenGraph defaults & JSON-LD builder
│   ├── actions/
│   │   ├── scrollMotion.ts            # rAF-lerped scroll progress CSS variables
│   │   ├── spotlight.ts               # Pointer & scroll-synced card glow tracker
│   │   └── tilt.ts                    # 3D perspective hover tilt action
│   ├── components/
│   │   ├── Navbar.svelte              # Sticky scroll-spy nav, theme toggle & drawer
│   │   ├── CommandPalette.svelte      # Global ⌘K quick-jump & action palette
│   │   ├── Hero.svelte                # Topographic Hero & contact actions
│   │   ├── WorkSection.svelte         # Sticky stage + scrolling project list
│   │   ├── ProjectMiniature.svelte    # Theme-aware UI previews for all 5 builds
│   │   ├── ProjectSimulator.svelte    # Interactive route & escrow sandboxes
│   │   ├── ExperienceSection.svelte   # Internships, stack map & credentials
│   │   ├── CapabilitiesSection.svelte # Domain switcher & skill telemetry HUD
│   │   ├── ContactSection.svelte      # Inquiry presets & mailto composer
│   │   ├── Footer.svelte              # Social links & scroll-to-top
│   │   └── SocialIcon.svelte          # GitHub & LinkedIn SVG marks
│   ├── data/
│   │   ├── site.ts                    # Profile metadata & navigation links
│   │   ├── projects.ts                # Project entries & case-study writeups
│   │   └── experience.ts              # Internships, education, achievements & skills
│   └── stores/
│       ├── theme.svelte.ts            # Persistent dark/light theme store
│       └── command.svelte.ts          # Command palette & toast state
└── routes/
    ├── +layout.svelte                 # App shell, ambient glow & View Transitions
    ├── +layout.ts                     # Prerender configuration
    ├── +page.svelte                   # Landing page & structured data
    ├── +error.svelte                  # Error / 404 fallback page
    ├── projects/[slug]/               # Individual project case-study pages
    ├── sitemap.xml/                   # Static XML sitemap endpoint
    └── robots.txt/                    # Robots directives endpoint
```

## Local Development

```bash
npm install
npm run dev
```

## Type-Checking & Production Build

```bash
npm run check
npm run build
npm run preview
```
