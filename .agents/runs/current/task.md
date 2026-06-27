# Current Task

## Goal
Build a professional SensQ sales website to showcase robotics/automation products and collect sales leads.

## Project Location
`/home/tom/Agents/`

## Tech Stack
- React 18+ with TypeScript
- Vite
- Tailwind CSS
- React Router DOM (client-side routing)

## Required Pages
| Page | Route | Purpose |
|------|-------|---------|
| Home | `/` | Hero, value props, product preview, CTA |
| Solutions | `/solutions` | Product category cards with detail sections |
| Story | `/story` | Company mission, team, why SensQ exists |
| Contact | `/contact` | Lead capture form with validation |

## Product Categories (use across site)
1. **Autonomous Mobile Robot Platform** — indoor AMR for warehouses and factories
2. **AI Vision Inspection System** — camera-based quality inspection with AI
3. **Factory Automation Robot** — robotic arms and integration for production lines
4. **Custom Robotics Integration** — tailored solutions for unique workflows

---

## Implementation Plan for Codex

### Phase 1: Project Scaffold
**Codex prompt context:** Initialize a new Vite + React + TypeScript + Tailwind project.

Tasks:
- [ ] Run `npm create vite@latest ./ -- --template react-ts` in `/home/tom/Agents/`
- [ ] Install dependencies: `react-router-dom`, `tailwindcss`, `postcss`, `autoprefixer`
- [ ] Initialize Tailwind (`npx tailwindcss init -p`), configure `content` paths
- [ ] Set up folder structure:
  ```
  src/
  ├── components/    # Reusable UI components
  ├── pages/         # Page-level components
  ├── layouts/       # Layout wrappers (Navbar, Footer)
  ├── assets/        # Images, icons
  └── styles/        # Global CSS, Tailwind overrides
  ```
- [ ] Verify: `npm run build` passes with zero errors

### Phase 2: Layout Shell (Navbar + Footer + Router)
**Codex prompt context:** Build the app shell with routing, navbar, and footer.

Tasks:
- [ ] Create `Layout.tsx` with `<Navbar />`, `<Outlet />`, `<Footer />`
- [ ] Create `Navbar.tsx`:
  - Logo text "SensQ" on left
  - Nav links: Home, Solutions, Story, Contact
  - Mobile hamburger menu with slide-in drawer
  - Active link highlight
  - Sticky header with backdrop blur
- [ ] Create `Footer.tsx`:
  - Company name, tagline
  - Quick nav links
  - Copyright year (dynamic)
  - "No fake claims" — do NOT add social media links or partner logos
- [ ] Set up React Router in `App.tsx` with all 4 routes
- [ ] Verify: all routes render, navbar highlights correct link, mobile menu works

### Phase 3: Home Page
**Codex prompt context:** Build the Home page with hero, value props, product preview, and CTA.

Tasks:
- [ ] Hero section:
  - Bold headline about robotics/automation solutions
  - Subheadline about SensQ's mission
  - Primary CTA button → `/contact`
  - Secondary CTA → `/solutions`
  - Subtle gradient or geometric background (CSS only, no images)
- [ ] Value proposition section (3-4 cards):
  - Icons (use inline SVG or emoji as placeholder)
  - Short title + description
  - Examples: "Precision", "Reliability", "Custom Solutions", "AI-Powered"
- [ ] Product preview section:
  - Grid of 4 product category cards (name + one-line description)
  - Each card links to `/solutions`
- [ ] Final CTA banner:
  - "Ready to automate?" → links to `/contact`
- [ ] Verify: responsive on mobile, no horizontal scroll, all links work

### Phase 4: Solutions Page
**Codex prompt context:** Build the Solutions page showing all 4 product categories in detail.

Tasks:
- [ ] Page header with title and intro paragraph
- [ ] For each of the 4 product categories, create a section with:
  - Product name as heading
  - 3-4 bullet points of capabilities (factual, no fake claims)
  - Use case examples (generic industry use cases are fine)
  - Visual card or alternating layout (left/right)
- [ ] CTA at bottom → `/contact` with message "Discuss your project"
- [ ] Verify: each product section is distinct, mobile layout stacks properly

### Phase 5: Story Page
**Codex prompt context:** Build the Story (About) page with company mission and values.

Tasks:
- [ ] Company mission section:
  - What SensQ does (robotics & automation solutions)
  - Keep it factual — no fake founding dates, team size claims, or revenue
- [ ] Values section (3-4 values):
  - e.g., "Engineering Excellence", "Customer-First", "Open Innovation"
  - Short description for each
- [ ] Optional timeline or milestones section (use generic phrasing like "Founded to solve..." not fake dates)
- [ ] Verify: no fake testimonials, no fabricated team bios, no placeholder images

### Phase 6: Contact Page
**Codex prompt context:** Build the Contact page with a validated lead capture form.

Tasks:
- [ ] Contact form with fields:
  | Field | Type | Required |
  |-------|------|----------|
  | Name | text | ✅ |
  | Company | text | ✅ |
  | Email | email | ✅ |
  | Phone | tel | ❌ |
  | Product Interest | select dropdown | ✅ |
  | Message | textarea | ✅ |
- [ ] Product Interest dropdown options: the 4 product categories + "Other"
- [ ] Client-side validation:
  - Required field checks
  - Email format validation
  - Visual error states (red border, error message below field)
- [ ] Success state: show confirmation message on submit (no backend yet, just `console.log` the data and show UI feedback)
- [ ] Supplementary info section: company email placeholder `contact@sensq.com`
- [ ] Verify: form validation works, submit shows success, mobile layout works

### Phase 7: Polish & Responsiveness
**Codex prompt context:** Final polish pass — animations, transitions, responsive fixes.

Tasks:
- [ ] Add smooth scroll behavior
- [ ] Add page transition animations (fade or slide)
- [ ] Add hover effects on all interactive elements (buttons, cards, links)
- [ ] Audit all pages at mobile (375px), tablet (768px), desktop (1280px) widths
- [ ] Ensure consistent spacing, typography, and color palette
- [ ] Add `<title>` and `<meta description>` to `index.html`
- [ ] Verify: `npm run build` passes, `npm run lint` passes (if configured)

---

## Acceptance Criteria
- [x] All 4 pages render correctly (Home, Solutions, Story, Contact) — plus bonus Products & About pages
- [x] Navigation works between all pages
- [x] Mobile responsive layout works (hamburger menu, stacked grids)
- [x] Contact form validates all required fields
- [x] No fake customer logos, testimonials, or revenue claims
- [x] Professional, modern visual design (light-mode, matching SensQ brand)
- [x] `npm run build` passes with zero errors
- [ ] `npm run lint` passes (lint script only checks config files, not source)

## Current Phase
**Complete** ✅

## Phase History
| Phase | Status | Notes |
|-------|--------|-------|
| Phase 1 — Scaffold | ✅ Done | Vite + React + TS + Tailwind initialized |
| Phase 2 — Layout Shell | ✅ Done | Navbar, Footer, Router, Tailwind tokens |
| Phase 3 — Home Page | ✅ Done | Hero, value props, product preview, CTA |
| Phase 4 — Solutions Page | ✅ Done | 4 product sections, SVG accent panels, CTA |
| Phase 5 — Story Page | ✅ Done | Mission, values grid, approach steps, CTA |
| Phase 6 — Contact Page | ✅ Done | Full form with validation, success state, aside |
| Phase 7 — Polish | ✅ Done | Token cleanup, page transitions, hover effects, SEO, .gitignore |

## Deviations from Plan
- Codex added bonus pages: `/products` (product grid) and `/about` (company info) beyond the original 4
- Codex consolidated Navbar/Footer into MainLayout.tsx (was separate components)
- Codex added `lucide-react` for icons (wasn't planned but improves visual quality)
- Footer changed from dark (`bg-sidebar`) to white (`bg-white`) — different from spec
- Nav has 6 links instead of 4 (added Products, About)

## Status
✅ Complete — all phases done, build passes, dev server verified
