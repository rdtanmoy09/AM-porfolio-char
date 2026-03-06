# Portfolio Website — Project Plan

## Character: Alex Mercer

**Role:** Full-Stack Web Developer  
**Tagline:** "I build the web, one pixel at a time."  
**Personality:** Sharp, precise, passionate about clean code and bold design.  
**Stack:** HTML · CSS · JavaScript · TypeScript · React · Next.js · Tailwind CSS

---

## Aesthetic Direction: "Dark Terminal Futurism"

A bold, dark-mode portfolio with terminal/code-inspired aesthetics combined with futuristic neon accents. Think:

- **Black backgrounds** with a subtle grid overlay (like graph paper)
- **Neon green** (#00FF94) as the primary accent — classic terminal green reimagined
- **Electric blue** (#00C3FF) as secondary accent
- **Typography:** `JetBrains Mono` for code/terminal elements + `Syne` for headings (sharp, geometric)
- **Motion:** Typewriter effects, glitch effects on hover, staggered fade-ins, cursor blink
- **Memorable element:** An interactive terminal on the homepage that responds to typed commands

---

## 5 Pages

| #   | Page     | Route       | Purpose                                      |
| --- | -------- | ----------- | -------------------------------------------- |
| 1   | Home     | `/`         | Hero + animated intro + interactive terminal |
| 2   | About    | `/about`    | Bio, personality, timeline of growth         |
| 3   | Skills   | `/skills`   | Visual skill bars, tech stack icons, stats   |
| 4   | Projects | `/projects` | Project cards with hover reveals             |
| 5   | Contact  | `/contact`  | Contact form + social links                  |

---

## Folder Structure (Next.js 15 App Router)

```
portfolio/
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── layout.tsx            ← Root layout with metadata, fonts, global providers
│   │   ├── page.tsx              ← Home page (Server Component)
│   │   ├── about/
│   │   │   └── page.tsx          ← About page with own SEO metadata
│   │   ├── skills/
│   │   │   └── page.tsx          ← Skills page with own SEO metadata
│   │   ├── projects/
│   │   │   └── page.tsx          ← Projects page with own SEO metadata
│   │   └── contact/
│   │       └── page.tsx          ← Contact page with own SEO metadata
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx        ← Sticky nav with active link detection
│   │   │   └── Footer.tsx        ← Footer with social links
│   │   ├── ui/
│   │   │   ├── Preloader.tsx     ← Boot-screen style preloader (2.5s)
│   │   │   ├── GlitchText.tsx    ← CSS glitch effect component
│   │   │   ├── TypeWriter.tsx    ← Animated typewriter text
│   │   │   ├── Terminal.tsx      ← Interactive terminal with commands
│   │   │   ├── CursorGlow.tsx    ← Custom cursor with glow trail
│   │   │   └── GridBackground.tsx ← Animated grid SVG background
│   │   └── sections/
│   │       ├── Hero.tsx          ← Home hero with typewriter + CTA
│   │       ├── AboutHero.tsx     ← About page hero + bio
│   │       ├── Timeline.tsx      ← Career/learning timeline
│   │       ├── SkillBars.tsx     ← Animated skill progress bars
│   │       ├── TechStack.tsx     ← Tech icons in neon card grid
│   │       ├── ProjectGrid.tsx   ← Project cards (hover reveal)
│   │       └── ContactForm.tsx   ← Validated contact form
│   ├── data/
│   │   ├── skills.ts             ← Skill list with proficiency %
│   │   ├── projects.ts           ← Project data objects
│   │   └── timeline.ts           ← Career timeline data
│   ├── hooks/
│   │   ├── useTypewriter.ts      ← Custom hook for typewriter effect
│   │   └── useScrollReveal.ts    ← Intersection Observer hook
│   └── styles/
│       └── globals.css           ← CSS variables, keyframes, base styles
├── tailwind.config.ts            ← Extended theme (colors, fonts, animations)
├── next.config.ts                ← Next.js config (image domains, headers)
└── package.json
```

---

## Key Naming Conventions

### Components

- **PascalCase** for all React components: `Preloader`, `GlitchText`, `TypeWriter`
- **camelCase** for props: `isLoading`, `textContent`, `delayMs`
- **SCREAMING_SNAKE_CASE** for constants: `TERMINAL_COMMANDS`, `NAV_LINKS`

### Hooks

- All custom hooks prefixed with `use`: `useTypewriter`, `useScrollReveal`
- Return objects (not arrays) for multi-value hooks: `{ text, isDone }`

### CSS / Tailwind

- CSS variables prefixed with `--color-`, `--font-`, `--anim-`
- Tailwind config extends with semantic names: `accent`, `surface`, `muted`

### Functions

- **Event handlers** prefixed with `handle`: `handleSubmit`, `handleKeyDown`
- **Boolean state** prefixed with `is`/`has`: `isLoaded`, `hasError`
- **Animation callbacks**: descriptive verbs: `fadeInStagger`, `slideUpReveal`

---

## SEO Strategy

### Per-Page Metadata (Next.js Metadata API)

```typescript
export const metadata: Metadata = {
  title: 'Home | Alex Mercer — Web Developer',
  description: '...120-160 chars, unique per page...',
  openGraph: { title, description, images, url },
  twitter: { card: 'summary_large_image', ... },
  canonical: 'https://alexmercer.dev',
}
```

### Structural SEO

- Semantic HTML: `<main>`, `<section aria-label="...">`, `<article>`, `<nav aria-label="main">`
- All images have meaningful `alt` text
- Heading hierarchy: one `<h1>` per page, proper `h2`→`h3` cascade
- JSON-LD structured data (Person schema) on homepage

### Performance SEO

- Server Components by default (only `"use client"` for animations)
- `next/font` for zero-layout-shift font loading
- `next/image` for optimized images
- Route-level code splitting (automatic in App Router)

---

## Pre-loader Design (Preloader.tsx)

```
┌─────────────────────────────────┐
│                                 │
│           [ AM ]                │  ← Logo with neon stroke draw animation
│                                 │
│   Booting system...             │  ← Typewriter text sequence
│   Loading portfolio...          │
│   Initializing...               │
│                                 │
│   [████████████░░░░░░]  67%     │  ← Progress bar
│                                 │
└─────────────────────────────────┘
```

- Full-screen #050505 overlay
- SVG stroke animation on `AM` monogram (dashoffset trick)
- JS-driven progress counter 0 → 100 over 2.2s
- `opacity: 0` + `pointer-events: none` → smooth fade out
- `sessionStorage` flag so preloader only runs once per session

---

## Color Palette (CSS Variables)

```css
--bg-primary: #050505 /* Main background */ --bg-secondary: #0d0d0d
  /* Section backgrounds */ --bg-card: #111111 /* Card surfaces */
  --bg-elevated: #161616 /* Elevated/hover states */ --accent-green: #00ff94
  /* Primary accent (neon green) */ --accent-blue: #00c3ff
  /* Secondary accent (electric blue) */ --accent-dim: #00ff9422
  /* Dimmed green for glows */ --text-primary: #f0f0f0 /* Body text */
  --text-muted: #555555 /* Muted/secondary text */ --border: #1e1e1e
  /* Default borders */ --border-glow: #00ff9455 /* Neon border glow */
  --grid-line: rgba(0, 255, 148, 0.035) /* Grid overlay lines */;
```

---

## Animation System

| Effect           | Where Used     | Method                                 |
| ---------------- | -------------- | -------------------------------------- |
| Typewriter       | Hero, Terminal | `useTypewriter` hook + `setInterval`   |
| Preloader bar    | Preloader      | `requestAnimationFrame` counter        |
| Skill bars       | Skills page    | Intersection Observer + CSS transition |
| Card hover       | Projects       | CSS `transform` + `box-shadow`         |
| Glitch           | Nav logo       | CSS `@keyframes glitch` with clip-path |
| Stagger reveal   | All sections   | Framer Motion `staggerChildren`        |
| Page transitions | Route changes  | Framer Motion `AnimatePresence`        |
| Grid pulse       | Background     | CSS `@keyframes` opacity pulse         |
| Cursor glow      | All pages      | `mousemove` listener + CSS filter      |

---

## Interactive Terminal Commands

The terminal on the Home page responds to these commands:

```
help       → List all commands
about      → Short bio
skills     → List tech skills
projects   → List projects with links
contact    → Show contact info
clear      → Clear terminal
whoami     → Fun personality output
github     → Open GitHub profile
```
