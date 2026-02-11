# replit.md

## Overview

This is the **Oxbridge International School (OIS) website** — a marketing and informational website for an international school in Tashkent, Uzbekistan serving students ages 2–18. The site showcases the school's programs (Early Years, Primary, High School), campuses (Mirzo-Ulugbek and Yashnobod), admissions process, tuition fees, team, graduates, careers, and contact information. It supports three languages (English, Russian, Uzbek) and uses a sophisticated premium design system with deep navy, burgundy, and muted gold colors.

The project is a **frontend-only single-page application** built with React, TypeScript, Vite, and Tailwind CSS. There is no backend, database, or API — all content is hardcoded in locale JSON files and TypeScript data files.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Stack
- **Framework**: React 18 with TypeScript
- **Build tool**: Vite (with SWC for fast compilation)
- **Styling**: Tailwind CSS with CSS custom properties for the design system
- **UI Components**: shadcn/ui (Radix UI primitives + Tailwind)
- **Animations**: Framer Motion for scroll animations, parallax effects, and page transitions
- **Routing**: React Router DOM (client-side routing)
- **State Management**: React Query (@tanstack/react-query) for async state (though currently no API calls)
- **Testing**: Vitest with jsdom environment and React Testing Library

### Project Structure
All source code lives under `OIS_website/`. The working directory for running commands is `OIS_website/`.

```
OIS_website/
├── src/
│   ├── pages/           # Route-level page components (Index, EarlyYears, Primary, etc.)
│   ├── components/      # Reusable UI components organized by feature
│   │   ├── ui/          # shadcn/ui base components (toast, tooltip, etc.)
│   │   ├── agegroup/    # Age group page sections (hero, curriculum tabs, day-in-life)
│   │   ├── campus/      # Campus page sections (hero, facilities, map, tour CTA)
│   │   ├── content/     # Generic content page layout components
│   │   ├── animations/  # FadeIn, CountUp, Parallax, ScrollProgress
│   │   ├── audio/       # Student voice audio player components
│   │   ├── cards/       # Card components (TeamMemberCard, etc.)
│   │   ├── cta/         # Call-to-action components (FloatingCTA, FinalCTA)
│   │   ├── journey/     # Growth journey timeline components
│   │   ├── layout/      # Footer and layout wrappers
│   │   └── worries/     # Parent worries/FAQ section
│   ├── data/            # Static data (glossary, journey milestones, team, student voices, worries)
│   ├── locales/         # i18n translation files (en.json, ru.json, uz.json)
│   ├── hooks/           # Custom hooks (useInView, useIsMobile, useToast)
│   ├── lib/             # Utility functions (cn for classnames)
│   ├── test/            # Test setup and test files
│   ├── i18n.ts          # i18next initialization
│   ├── main.tsx         # App entry point
│   └── index.css        # Global styles and CSS custom properties (design tokens)
├── public/              # Static assets
├── index.html           # HTML entry point
├── vite.config.ts       # Vite config (port 5000, host 0.0.0.0)
├── tailwind.config.ts   # Tailwind config with custom color tokens
├── vitest.config.ts     # Test configuration
└── package.json         # Dependencies and scripts
```

### Key Design Decisions

**Internationalization (i18n)**
- Uses `i18next` and `react-i18next` for trilingual support (English, Russian, Uzbek)
- Language preference persisted in `localStorage`
- Translation strings live in `src/locales/*.json`

**Design System / Color Tokens**
- Custom color palette defined as CSS custom properties in `src/index.css`
- Mapped to Tailwind utility classes in `tailwind.config.ts`
- Three main palettes: primary (navy), secondary (burgundy), accent (gold)
- Additional semantic tokens for journey stages (early, primary, high) and pathways (IB, Russian)
- Typography: Playfair Display (serif headings) + Inter (sans-serif body)

**Component Architecture**
- Pages compose feature-specific section components (e.g., `AgeGroupHero`, `CurriculumTabs`, `PhilosophySection`)
- Shared animation wrapper components (`FadeIn`, `CountUp`, `Parallax`) for consistent scroll-triggered effects
- Content page layout component (`ContentPageLayout`) with sidebar navigation for interior pages
- `MegaMenu` for mobile-first responsive navigation

**Routing**
- All routes defined in `src/App.tsx`
- Catch-all `*` route renders `NotFound` page
- Key routes: `/`, `/our-approach`, `/our-team`, `/campus/mirzo-ulugbek`, `/campus/yashnobod`, `/early-years`, `/primary`, `/high-school`, `/tuition-fees`, `/how-to-apply`, `/graduates`, `/careers`, `/contact`

**Dev Server**
- Runs on port **5000** with host `0.0.0.0`
- HMR overlay disabled
- Start with `npm run dev` from the `OIS_website/` directory

### Build & Run Commands
```bash
cd OIS_website
npm install        # Install dependencies
npm run dev        # Development server on port 5000
npm run build      # Production build
npm run test       # Run tests
npm run lint       # Run ESLint
```

## External Dependencies

### Core Libraries
- **React 18** — UI framework
- **Vite** — Build tool and dev server
- **Tailwind CSS** — Utility-first CSS framework
- **Framer Motion** — Animation library for scroll effects and transitions
- **React Router DOM** — Client-side routing
- **@tanstack/react-query** — Async state management (available but not actively used for API calls yet)
- **i18next / react-i18next** — Internationalization framework

### UI Component Libraries
- **shadcn/ui** — Component system built on Radix UI primitives
- **Radix UI** — Accessible, unstyled component primitives (accordion, dialog, tabs, tooltip, etc.)
- **Lucide React** — Icon library
- **cmdk** — Command palette component
- **Embla Carousel** — Carousel/slider component

### Utilities
- **class-variance-authority (CVA)** — Component variant management
- **clsx / tailwind-merge** — Conditional class name utilities
- **date-fns** — Date formatting
- **zod** — Schema validation (via @hookform/resolvers)
- **react-hook-form** — Form handling

### External Services
- **Google Fonts CDN** — Playfair Display and Inter fonts loaded via CSS import
- **Unsplash** — Placeholder images referenced by URL (not self-hosted)
- **Lovable** — The project was scaffolded with Lovable (lovable-tagger plugin in dev mode)

### No Backend Services
- There is no database, no server-side API, and no authentication system
- All content is static, stored in TypeScript data files and JSON locale files
- No environment variables or secrets are required