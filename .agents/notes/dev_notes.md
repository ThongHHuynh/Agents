# Developer Notes

## Project
- **Repo:** `/home/tom/Agents/`
- **Type:** Sales website (static frontend, no backend yet)
- **Git:** Already initialized

## Architecture
Frontend-only React SPA. No backend, no database, no API calls for now.
Contact form logs to console and shows UI success state.

## Tech Stack
| Tool | Version | Purpose |
|------|---------|---------|
| React | 18+ | UI framework |
| TypeScript | 5+ | Type safety |
| Vite | 6+ | Build tool + dev server |
| Tailwind CSS | 3+ | Utility-first styling |
| React Router DOM | 6+ | Client-side routing |

## Folder Structure (target)
```
src/
├── components/       # Navbar, Footer, Button, Card, etc.
├── pages/            # HomePage, SolutionsPage, StoryPage, ContactPage
├── layouts/          # MainLayout (Navbar + Outlet + Footer)
├── assets/           # SVGs, images (if any)
├── styles/           # index.css with Tailwind directives
├── App.tsx           # Router setup
└── main.tsx          # Entry point
```

## Agent Pipeline
1. Gemini creates or updates task in `.agents/runs/current/task.md`
2. Codex reads task and implements (via `codex exec`)
3. Codex self-verifies (`npm run build`, `npm run lint`)
4. Gemini reviews changes (`git diff`, file inspection)
5. If issues → Gemini writes corrective prompt, Codex re-runs
6. If clean → Gemini updates status, user approves

## Codex Execution Commands
```bash
# Phase 1: Scaffold
codex exec -s workspace-write -C /home/tom/Agents "Read .agents/runs/current/task.md Phase 1 and implement it. Run npm run build to verify."

# Phase 2-7: Same pattern
codex exec -s workspace-write -C /home/tom/Agents "Read .agents/runs/current/task.md Phase N and implement it. Run npm run build to verify."
```

## Important Rules
1. **Only Codex edits code** — Gemini only edits `.agents/` files
2. **No fake content** — no logos, testimonials, fake team bios, or revenue claims
3. **Build must pass** — `npm run build` must succeed before marking a phase done
4. **One phase at a time** — complete and verify before moving to the next
5. **Git commit per phase** — keep changes traceable

## Design Guidelines for Codex
- **Clean minimalism** — remove visual clutter, let content breathe
- **High visibility** — text contrast, clear CTAs, readable at a glance
- **Light-mode** (matches SensQ operator UI — NOT dark theme)
- Font: **Inter** (Google Font)
- Generous whitespace, consistent spacing scale
- `rounded-md` everywhere (buttons, cards, inputs)
- `shadow-soft` on cards (see token below)
- Subtle hover transitions (150-200ms ease)
- Gradient accents sparingly (hero section, CTAs only)
- Mobile-first responsive breakpoints
- **Reference `/home/tom/SensQ/ui/`** for colors, component style, and spacing

## SensQ Design Tokens (extracted from operator UI)
These are the **concrete values** to match:

| Token | Value | Usage |
|-------|-------|-------|
| Page background | `#eef1f6` | Main content area |
| Sidebar / dark accent | `#111827` | Nav sidebar, dark sections |
| Text primary | `#18202f` | Body text, headings |
| Borders | `#d9dde8` | Card borders, dividers |
| Field background | `#f7f8fb` | Input fields, subtle bg |
| Card pattern | `rounded-md border border-[#d9dde8] bg-white p-4 shadow-soft` | All cards |
| Buttons | `h-10 rounded-md font-semibold` | All buttons |
| Status green | Soft emerald tint | Success, active |
| Status amber | Soft amber tint | Warning |
| Status orange | Soft orange tint | Alert |
| Status blue | Soft blue tint | Info |

### Card Pattern Example
```tsx
<div className="rounded-md border border-gray-300 bg-white p-4 shadow-sm">
  {/* card content */}
</div>
```

## Reference: SensQ Existing UI
The operator UI in `/home/tom/SensQ/ui/` is the **design reference** (READ-ONLY):
- Vite + React + Tailwind (same stack)
- Tailwind config at `/home/tom/SensQ/ui/tailwind.config.js` — has custom color tokens
- CSS tokens at `/home/tom/SensQ/ui/src/styles/index.css` — shadow-soft definition
- Component patterns in `src/` — match visual language
- The sales website should feel like the same brand, different product

## Filesystem Boundary
- Codex may **read** `/home/tom/SensQ/` for design reference only
- Codex must **only write** inside `/home/tom/Agents/`
- **No modifications outside `/home/tom/Agents/` under any circumstances**

## Known Risks
- No backend yet — contact form is frontend-only (console.log + UI state)
- No real images — use CSS gradients, SVG icons, geometric patterns
- No deployment target defined yet — focus on local dev first
