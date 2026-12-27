# CLAUDE.md — Emerald City Automation Landing Page

## Project Overview

This is the marketing site for **Emerald City Automation**, a tech consulting practice serving law firms and political organizations. The site is a single-page Next.js landing page today, structured so additional routes (case studies, blog, service detail pages) can be added later without restructuring.

## Tech Stack

- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Components:** shadcn/ui (added on-demand, not bulk-installed)
- **Icons:** lucide-react
- **Deployment:** Vercel
- **Package manager:** npm (switch to pnpm if preferred — pick one and stick with it)

## Commands

- `npm run dev` — local dev server (port 3000)
- `npm run build` — production build; run before commits that touch layout
- `npm run lint` — ESLint
- `npx tsc --noEmit` — type check (there is no npm script for it)
- `npx shadcn@latest add <component>` — add shadcn components individually

After non-trivial changes, run `npm run build` and `npx tsc --noEmit` and surface any errors rather than leaving them.

## Project Structure

```
app/
  layout.tsx          # Root layout, fonts, metadata
  page.tsx            # The landing page (assembles sections)
  globals.css         # Tailwind directives + CSS variables
components/
  sections/           # Landing page sections (hero, services, work, contact)
  ui/                 # shadcn components
  shared/             # Nav, footer, reusable bits
lib/
  utils.ts            # cn() and helpers
public/
  # static assets, og image, favicon
```

Each landing section lives in its own component under `components/sections/` so reordering or extracting to a new route later is trivial.

## Code Conventions

- TypeScript strict; no `any` without a comment explaining why
- Server components by default; `'use client'` only when state, effects, or browser APIs are needed
- Tailwind utility classes only; no separate CSS files except `globals.css`
- Component files: PascalCase (`HeroSection.tsx`), one component per file
- Use `cn()` from `lib/utils` for conditional class composition
- Import order: react → next → third-party → `@/components` → `@/lib` → relative
- Prefer semantic HTML (`<section>`, `<article>`, `<nav>`) over `<div>` stacks

## Design Direction

The brand name nods to Oz's Emerald City (L. Frank Baum wrote the Oz books in Chicago). The site should feel **modern, calm, and credible** — these clients (law firms, political orgs) need to trust us with sensitive data and workflows. Not a typical "AI startup" gradient-and-glow aesthetic.

**Visual language:**
- Primary palette: emerald/forest green as accent, paired with off-white/cream and a deep ink for text. Avoid neon green or generic "tech green."
- Typography: a strong serif or distinctive sans for headings (Fraunces, Instrument Serif, or similar); Inter or system sans for body
- Generous whitespace; clear visual hierarchy
- One or two tasteful visual flourishes — not a parade of effects

Before designing components, read `/mnt/skills/public/frontend-design/SKILL.md` if it's available — it covers design tokens, spacing, and styling conventions for this environment.

## Landing Page Sections (current scope)

1. **Hero** — name, one-line value prop, primary CTA (book a call), secondary CTA (see work)
2. **Services** — three pillars: data visualization, AI integration, process automation
3. **Selected work** — 3–4 project cards (see brief below)
4. **About / approach** — short, deliverables-focused. Founder bio is **not** the focus; personal background can live on a future secondary About page. This section should describe how we work and who we serve, not who we are. Keep it to a paragraph or two.
5. **Contact** — email + scheduling link; no form for v1

## Company Brief

**Tagline (use verbatim or as the basis for hero/meta variations — do not swap "custom" for synonyms like "bespoke" or "tailored"):**

> Custom data visualization, AI integration, and workflow automation for law firms and political organizations.

**What we do:** Emerald City Automation builds custom data tools, AI integrations, and workflow automation for law firms and political organizations. We turn manual, repetitive work into reliable systems so legal and political teams can spend their time on judgment and strategy, not data entry and PDF wrangling.

**Who we serve:**
- Law firms (client intake, document automation, case data dashboards)
- Political campaigns, advocacy organizations, and election-adjacent nonprofits (voter data, campaign finance tracking, precinct analysis, supporter mobilization)

**Positioning:** Domain expertise meets modern data infrastructure. We understand how law firms and political organizations actually work — the regulations, the deadlines, the awkward handoffs between systems — and we build tools that fit. Lead with outcomes and deliverables, not founder bios.

**Services pillars:**

1. **Data visualization** — turning raw election data, campaign finance records, court filings, or case files into interactive dashboards and maps that reveal patterns and support decisions.

2. **AI integration** — embedding LLMs into firm and campaign workflows: document drafting, intake summarization, research assistance, content tailoring.

3. **Process automation** — end-to-end workflow systems (Airtable, n8n, Supabase, custom apps) that eliminate the manual steps between "client says X" and "deliverable goes out."

**Selected work (basis for project cards — all descriptions are anonymized; do not name specific clients, districts, or URLs):**

- **Election Data Visualization Platform** — bulk-ingests official county and state election results, joins them to precinct-level geographies, and surfaces patterns invisible at the county level. Spans multiple states and election cycles.

- **Congressional Race Voter Guide** — a candidate comparison tool for a competitive congressional primary. React frontend backed by a structured database; filtering by issue position, multiple view modes, sourced citations for every claim.

- **Campaign Finance Dashboard** — pulls federal campaign finance data (FEC OpenFEC API) for a competitive race: candidate totals, itemized transactions, independent expenditures, with reconciliation logic to handle conduit-contribution double-counting.

- **Advocacy Email Tool** — a lightweight web app that encodes prewritten campaign emails into shareable links, making mailto-based advocacy work in WhatsApp, SMS, and group chat — channels where traditional advocacy CTAs break.

- **Law Firm Client Intake Automation** — intake form → workflow engine → auto-populated engagement documents from templates. Reduced intake-to-engagement-letter time substantially.

**Tone of voice:**
- Confident but not breathless; no "revolutionary" or "AI-powered" filler
- Specific over abstract — name the actual problems and tools
- Light dry humor is fine; corporate-speak is not
- Respect the reader's intelligence; assume they know their domain

## Things to avoid

- Generic SaaS landing-page tropes: dashboard mockups that don't show real data, vague "transform your business" copy, stock photos of diverse people pointing at laptops
- Glassmorphism, gradient blobs, and other 2021 design clichés
- Fake testimonials or client logos. If we don't have permission, we don't show it.
- AI-generated images of "data" or "automation"
- Heavy-handed Oz references. The name does the work — no yellow brick roads, no "wizards behind the curtain," no ruby slippers in the logo. The emerald palette is the nod; that's enough.

## Future expansion

When routes get added later, plan for: `/work/[slug]` (case studies), `/services/[slug]` (service detail), `/blog/[slug]` (MDX posts). Keep the homepage sections modular so they can be reused on those pages.

## Working with Claude Code

- When asked to add a shadcn component, run the CLI command rather than copy-pasting source
- When asked to write copy, draft 2–3 variants for important pieces (hero headline, service descriptions) and explain the differences
- When unsure about a design direction, propose options rather than guessing
- Don't add dependencies without asking first
