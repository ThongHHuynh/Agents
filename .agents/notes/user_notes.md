# User Notes

## Business Goal
SensQ needs a professional website to showcase its robotics and automation products and capture sales leads.
This is the **sales-facing website**, separate from the SensQ operator UI (robot control dashboard in `/home/tom/SensQ/`).

## User Preferences
- Practical implementation, not theory — show working results
- CLI-driven steps
- Clear agent roles: Codex codes, Gemini steers and reviews
- Claude is **not used**
- No fake claims, logos, testimonials, or fabricated company details

## Design Direction (user-specified)
- **Clean minimalism** — no visual clutter, generous whitespace
- **High visibility** — text, buttons, and CTAs must be easy to read and find
- **Reference the SensQ operator UI** at `/home/tom/SensQ/ui/` for design language (colors, spacing, components)
- Match the look and feel of the existing SensQ product so the brand feels unified

## Boundary Rule
- Codex may **read** `/home/tom/SensQ/` for reference (read-only)
- Codex must **only write** inside `/home/tom/Agents/`
- No modifications outside `/home/tom/Agents/` under any circumstances

## Agent Roles
| Agent | Role | Edits |
|-------|------|-------|
| Gemini (Antigravity) | Planner, reviewer, steerer, note keeper | `.agents/` files only |
| Codex | Coder, first verifier | Source code only |
| User | Final approver | Anything |

## Current Focus
SensQ sales website in `/home/tom/Agents/`. The existing robotics stack (`/home/tom/SensQ/`) is a separate project for later.

## Key Decisions Made
1. Website will use React + TypeScript + Vite + Tailwind (matches existing SensQ operator UI stack for consistency)
2. Four pages: Home, Solutions, Story, Contact
3. Four product categories: AMR Platform, AI Vision Inspection, Factory Automation Robot, Custom Integration
4. Contact form captures leads with client-side validation (no backend yet)
5. **Light-mode** (matching SensQ operator UI — it's actually light, not dark)
6. No fake content — all copy must be factual or clearly aspirational

## What Success Looks Like
- A visitor can understand what SensQ offers within 10 seconds
- Products are clearly explained with real capabilities
- Contact form is the obvious next step for an interested buyer
- Site looks professional and modern, not a template
- Builds and deploys cleanly
