# Emerald City Automation Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the v1 Emerald City Automation marketing landing page per the approved spec at `docs/superpowers/specs/2026-06-04-eca-landing-page-design.md`.

**Architecture:** Single Next.js App Router page composed of section components. Editorial typography (Fraunces + Inter Tight), cream/ink/emerald palette, hairline rules instead of cards. Five sections (Hero, Services, Selected Work, About, Contact) plus Nav and Footer. Visual motifs authored as inline-SVG React components. Three deliberate motion moments. No shadcn for v1, no extra dependencies.

**Tech Stack:** Next.js 15 App Router · TypeScript strict · Tailwind v4 · `next/font/google` · `lucide-react` · `clsx` + `tailwind-merge`

**Source of truth for copy:** Always pull verbatim copy from the spec. If this plan and the spec disagree on copy, the spec wins.

**Verification rhythm:** Each task ends with `npx tsc --noEmit` + visual check at `localhost:3000` + commit. `npm run dev` should be running throughout in a separate terminal (`Ready in ~300ms`).

**Existing state at plan start:**
- Project scaffolded (Next.js + TS + Tailwind v4)
- Fonts wired in `app/layout.tsx` (Fraunces + Inter Tight as CSS vars)
- Design tokens in `app/globals.css` (cream/ink/emerald/brass + grain overlay)
- `app/page.tsx` imports all five section components
- Hero is built but uses old copy (will be revised in Task 1)
- All other section components are empty stubs (single `<section>` with a TODO comment)
- `components/shared/Nav.tsx` and `Footer.tsx` are stubs

---

## File Plan

**Modify:**
- `app/layout.tsx` — Update `<title>` and `<meta description>` (Task 11)
- `app/globals.css` — Add motion keyframes + utility classes (Task 10)
- `components/sections/HeroSection.tsx` — Revise to match approved spec (Task 1)
- `components/sections/ServicesSection.tsx` — Build from stub (Task 3)
- `components/sections/SelectedWorkSection.tsx` — Build from stub (Task 5)
- `components/sections/AboutSection.tsx` — Build from stub (Task 6)
- `components/sections/ContactSection.tsx` — Build from stub (Task 7)
- `components/shared/Nav.tsx` — Build from stub with scroll behavior (Task 8)
- `components/shared/Footer.tsx` — Build from stub (Task 9)

**Create:**
- `components/visuals/PrecinctVignette.tsx` — SVG hex/voronoi map for Services (Task 2)
- `components/visuals/WorkMotifs.tsx` — Four small SVG motifs for work cards (Task 4)

---

## Task 1: Revise Hero with approved spec copy

The existing Hero uses pre-brainstorm copy. Replace with the approved version: Skokie/Est 2022 eyebrow, new pull quote, "Accepting projects" status, new headline asserting *"The data is public. The advantage is built."*

**Files:**
- Modify: `components/sections/HeroSection.tsx`

- [ ] **Step 1: Replace the file contents**

```tsx
import { ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative isolate px-6 pt-16 pb-32 sm:px-10 lg:px-16 lg:pt-24 lg:pb-44"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
          <span className="font-mono tabular-nums text-emerald">§ 01</span>
          <span className="h-px flex-1 bg-rule" />
          <span>Skokie · Est. 2022</span>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-16 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] tracking-[-0.025em] text-ink">
              The data is public.
              <br />
              The advantage is{" "}
              <span className="relative inline-block">
                <span
                  className="italic text-emerald"
                  style={{ fontVariationSettings: '"SOFT" 100' }}
                >
                  built
                </span>
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-[3px] w-full bg-brass"
                />
              </span>
              <span className="text-ink-soft">.</span>
            </h1>

            <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3.5 text-sm font-medium tracking-wide text-cream transition hover:bg-emerald-deep"
              >
                Book a call
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium tracking-wide text-ink transition hover:border-ink hover:bg-ink hover:text-cream"
              >
                See selected work
              </a>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:pt-6">
            <div className="border-l border-rule pl-6 lg:pl-8">
              <p className="font-display text-xl leading-snug text-ink sm:text-2xl">
                Emerald City Automation builds the maps, dashboards, and
                systems that turn your data into decisions. For campaigns that
                need to win and firms that can&apos;t afford to slow.
              </p>

              <dl className="mt-10 space-y-5 text-[13px] leading-relaxed">
                <div className="flex justify-between gap-6 border-b border-rule pb-4">
                  <dt className="text-ink-soft">Practice</dt>
                  <dd className="text-right font-medium text-ink">
                    Data viz · AI · Automation
                  </dd>
                </div>
                <div className="flex justify-between gap-6 border-b border-rule pb-4">
                  <dt className="text-ink-soft">Clients</dt>
                  <dd className="text-right font-medium text-ink">
                    Law firms · Campaigns
                  </dd>
                </div>
                <div className="flex justify-between gap-6">
                  <dt className="text-ink-soft">Status</dt>
                  <dd className="flex items-center gap-2 text-right font-medium text-ink">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-bright opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-bright" />
                    </span>
                    Accepting projects
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-7xl lg:mt-36">
        <div className="flex items-end justify-between gap-8 border-t border-rule pt-6">
          <p className="max-w-md text-[13px] leading-relaxed text-ink-soft">
            Custom data visualization, AI integration, and workflow automation
            for law firms and political organizations.
          </p>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-ink-soft sm:block">
            Scroll ↓
          </p>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: no output (clean)

- [ ] **Step 3: Visual check**

Refresh `localhost:3000`. Confirm:
- Eyebrow reads "§ 01" / hairline / "SKOKIE · EST. 2022"
- Headline reads "The data is public. The advantage is *built*." with "built" in emerald italic and brass underline
- Pull quote matches spec verbatim
- Status row says "Accepting projects" with pulsing dot

- [ ] **Step 4: Commit**

```bash
git add components/sections/HeroSection.tsx
git commit -m "Revise hero with approved headline and Skokie eyebrow"
```

---

## Task 2: Build PrecinctVignette SVG component

Geometric hex-tile abstract precinct map. ~280×320 viewBox. Three emerald shades. No labels. No real data. Lives next to the Services section's pillar 01.

**Files:**
- Create: `components/visuals/PrecinctVignette.tsx`

- [ ] **Step 1: Create the file**

```tsx
// A geometric, abstract precinct-style vignette for the Services section.
// Pure visual — no real data, no labels. Hex grid in three emerald shades.

type Props = {
  className?: string;
};

// Pre-computed hex grid (flat-top hexagons), shaded into three buckets so
// the eye reads a "map" rather than a uniform pattern.
const HEX_R = 22; // hex radius
const HEX_W = HEX_R * Math.sqrt(3); // horizontal spacing
const HEX_H = HEX_R * 1.5; // vertical spacing (overlapping rows)

type Cell = { cx: number; cy: number; shade: 0 | 1 | 2 };

function buildCells(): Cell[] {
  const cells: Cell[] = [];
  const rows = 8;
  const cols = 7;
  // Deterministic shade pattern — picked by hand so it reads as a region,
  // not noise. 0 = lightest, 2 = darkest emerald.
  const pattern: (0 | 1 | 2)[][] = [
    [0, 0, 1, 1, 0, 0, 0],
    [0, 1, 2, 2, 1, 0, 0],
    [1, 2, 2, 1, 1, 1, 0],
    [1, 2, 1, 1, 2, 1, 1],
    [0, 1, 1, 2, 2, 1, 0],
    [0, 1, 2, 2, 1, 1, 0],
    [0, 0, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
  ];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const offsetX = row % 2 === 1 ? HEX_W / 2 : 0;
      cells.push({
        cx: col * HEX_W + offsetX + HEX_W / 2,
        cy: row * HEX_H + HEX_R,
        shade: pattern[row][col],
      });
    }
  }
  return cells;
}

function hexPath(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i + Math.PI / 6; // pointy-top hex
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

const SHADE_FILL = [
  "var(--cream-deep)",
  "color-mix(in oklab, var(--emerald) 35%, var(--cream))",
  "var(--emerald)",
];

export function PrecinctVignette({ className }: Props) {
  const cells = buildCells();
  return (
    <svg
      viewBox="0 0 280 320"
      className={className}
      role="img"
      aria-label="Abstract precinct-style map vignette"
    >
      <g stroke="var(--cream)" strokeWidth="1.5">
        {cells.map((c, i) => (
          <path
            key={i}
            d={hexPath(c.cx, c.cy, HEX_R - 1)}
            fill={SHADE_FILL[c.shade]}
          />
        ))}
      </g>
    </svg>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: clean

- [ ] **Step 3: Commit (component-only; visual check happens in Task 3 when it gets mounted)**

```bash
git add components/visuals/PrecinctVignette.tsx
git commit -m "Add PrecinctVignette SVG for services section"
```

---

## Task 3: Build the Services section

Two-pillar editorial layout. Hairline rule between pillars. Numbered `01` / `02` in mono-emerald. Pillar 01 gets the PrecinctVignette on the right. Closing line below.

**Files:**
- Modify: `components/sections/ServicesSection.tsx`

- [ ] **Step 1: Replace the file contents**

```tsx
import { PrecinctVignette } from "@/components/visuals/PrecinctVignette";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative px-6 py-24 sm:px-10 lg:px-16 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow */}
        <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
          <span className="font-mono tabular-nums text-emerald">§ 02</span>
          <span className="h-px flex-1 bg-rule" />
          <span>What we do</span>
        </div>

        {/* Section headline */}
        <h2 className="mt-12 max-w-5xl font-display text-[clamp(2rem,5vw,4.25rem)] leading-[1.05] tracking-[-0.02em] text-ink">
          Harnessing AI to turn data into decisions and work into{" "}
          <span
            className="italic"
            style={{ fontVariationSettings: '"SOFT" 100' }}
          >
            systems.
          </span>
        </h2>

        {/* Pillar 01 */}
        <div className="mt-20 border-t border-rule pt-12 lg:mt-28 lg:pt-16">
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-1">
              <span className="font-mono text-sm tabular-nums text-emerald">
                01
              </span>
            </div>
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl leading-snug text-ink sm:text-3xl">
                Maps and dashboards built from the public record.
              </h3>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">
                Election results, campaign finance, court filings — the raw
                material is sitting in public databases. We build the maps and
                dashboards that turn it into a decision you can defend in a
                room.
              </p>
              <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                Precinct-level election platforms · FEC campaign finance
                dashboards · Litigation data rooms
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:items-start lg:justify-end">
              <PrecinctVignette className="w-full max-w-[280px]" />
            </div>
          </div>
        </div>

        {/* Pillar 02 */}
        <div className="mt-16 border-t border-rule pt-12 lg:mt-20 lg:pt-16">
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-1">
              <span className="font-mono text-sm tabular-nums text-emerald">
                02
              </span>
            </div>
            <div className="lg:col-span-11">
              <h3 className="max-w-3xl font-display text-2xl leading-snug text-ink sm:text-3xl">
                Automation for the work between the work.
              </h3>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-soft">
                Intake summaries, document drafting, research memos, the
                fifteen manual steps between &ldquo;client says X&rdquo; and
                &ldquo;deliverable goes out.&rdquo; We build the systems —
                sometimes with LLMs doing the first draft, sometimes pure
                plumbing — that compress it to one.
              </p>
              <p className="mt-8 max-w-3xl text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                Intake → engagement letter pipelines · LLM-powered document
                drafting · Airtable / n8n / Supabase stacks · Custom internal
                apps
              </p>
            </div>
          </div>
        </div>

        {/* Closing line */}
        <p className="mt-20 max-w-3xl border-t border-rule pt-8 text-sm leading-relaxed text-ink-soft lg:mt-28">
          Built by an attorney who&apos;s run for office and worked campaigns
          — one operator who speaks legalese and knows what a precinct captain
          needs the night before an election.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: clean

- [ ] **Step 3: Visual check**

Refresh `localhost:3000` and scroll to the Services section. Confirm:
- "§ 02 — WHAT WE DO" eyebrow
- Headline with "systems." in italic
- Pillar 01 with hex vignette to the right on desktop
- Pillar 02 spans full width, no vignette
- Closing line about attorney/precinct captain at the bottom

- [ ] **Step 4: Commit**

```bash
git add components/sections/ServicesSection.tsx
git commit -m "Build services section with two pillars and precinct vignette"
```

---

## Task 4: Build the four work motif SVGs

Four small abstract motifs, one per work card. ~120×120 viewBox each. Co-located in one file because they share styling and are short.

**Files:**
- Create: `components/visuals/WorkMotifs.tsx`

- [ ] **Step 1: Create the file**

```tsx
// Four small abstract motifs for the Selected Work section. Each is purely
// decorative — no real data — and visually distinct enough to make the
// four cards feel individuated rather than uniform.

type Props = { className?: string };

const STROKE = "var(--ink-soft)";
const FILL = "var(--emerald)";
const FILL_SOFT = "color-mix(in oklab, var(--emerald) 30%, var(--cream))";

/** 01 · Election infrastructure — precinct shapes */
export function PrecinctMotif({ className }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Precinct shapes motif"
    >
      <g stroke={STROKE} strokeWidth="1" fill="none">
        <path d="M20 30 L55 18 L80 35 L70 65 L40 70 Z" fill={FILL_SOFT} />
        <path d="M55 18 L95 25 L100 55 L80 35 Z" fill={FILL} opacity="0.55" />
        <path d="M70 65 L100 55 L105 90 L75 100 Z" fill={FILL_SOFT} />
        <path d="M40 70 L70 65 L75 100 L35 105 Z" fill="none" />
        <path d="M20 30 L40 70 L35 105 L15 95 L10 55 Z" fill={FILL} opacity="0.25" />
      </g>
    </svg>
  );
}

/** 02 · Campaign finance — abstract bar chart */
export function BarsMotif({ className }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Bar chart motif"
    >
      <g>
        <rect x="14" y="80" width="14" height="26" fill={FILL_SOFT} />
        <rect x="34" y="58" width="14" height="48" fill={FILL} opacity="0.55" />
        <rect x="54" y="40" width="14" height="66" fill={FILL} />
        <rect x="74" y="64" width="14" height="42" fill={FILL_SOFT} />
        <rect x="94" y="50" width="14" height="56" fill={FILL} opacity="0.7" />
        <line x1="10" y1="106" x2="114" y2="106" stroke={STROKE} strokeWidth="1" />
      </g>
    </svg>
  );
}

/** 03 · Voter education — grid cells */
export function GridMotif({ className }: Props) {
  const cells: { x: number; y: number; on: boolean }[] = [];
  const pattern = [
    [1, 0, 1, 0, 1],
    [0, 1, 1, 1, 0],
    [1, 1, 0, 1, 1],
    [0, 1, 1, 1, 0],
    [1, 0, 1, 0, 1],
  ];
  pattern.forEach((row, ri) =>
    row.forEach((v, ci) =>
      cells.push({ x: 12 + ci * 20, y: 12 + ri * 20, on: v === 1 })
    )
  );
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Grid cells motif"
    >
      <g>
        {cells.map((c, i) => (
          <rect
            key={i}
            x={c.x}
            y={c.y}
            width="16"
            height="16"
            fill={c.on ? FILL : FILL_SOFT}
            opacity={c.on ? 0.85 : 0.5}
          />
        ))}
      </g>
    </svg>
  );
}

/** 04 · Automation — flow arrows */
export function FlowMotif({ className }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Flow arrow motif"
    >
      <g stroke={STROKE} strokeWidth="1.25" fill="none">
        <circle cx="22" cy="30" r="8" fill={FILL_SOFT} />
        <circle cx="60" cy="60" r="10" fill={FILL} opacity="0.8" />
        <circle cx="98" cy="90" r="8" fill={FILL_SOFT} />
        <path d="M30 36 L52 56" markerEnd="url(#arrow)" />
        <path d="M68 66 L90 86" markerEnd="url(#arrow)" />
        <path d="M22 38 L22 92" strokeDasharray="2 4" opacity="0.5" />
      </g>
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 0 L10 5 L0 10 Z" fill={STROKE} />
        </marker>
      </defs>
    </svg>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: clean

- [ ] **Step 3: Commit**

```bash
git add components/visuals/WorkMotifs.tsx
git commit -m "Add four abstract motifs for selected work cards"
```

---

## Task 5: Build the Selected Work section

Numbered editorial rows. Left third = metadata (number / discipline tags). Right two-thirds = title + description. Motif on the far right. No dates. Hover affordance: number shifts toward emerald and a small bar extends.

**Files:**
- Modify: `components/sections/SelectedWorkSection.tsx`

- [ ] **Step 1: Replace the file contents**

```tsx
import {
  PrecinctMotif,
  BarsMotif,
  GridMotif,
  FlowMotif,
} from "@/components/visuals/WorkMotifs";

type Project = {
  num: string;
  tags: string;
  title: string;
  description: string;
  Motif: React.ComponentType<{ className?: string }>;
};

const PROJECTS: Project[] = [
  {
    num: "01",
    tags: "Data viz · Election infrastructure",
    title: "Election Data Visualization Platform",
    description:
      "Bulk-ingests official county and state election results, joins them to precinct-level geographies, and surfaces patterns invisible at the county level. Spans multiple states and election cycles.",
    Motif: PrecinctMotif,
  },
  {
    num: "02",
    tags: "Data viz · Campaign finance",
    title: "Campaign Finance Dashboard",
    description:
      "Pulls federal campaign finance data (FEC OpenFEC API) for a competitive race: candidate totals, itemized transactions, independent expenditures — with reconciliation logic to handle conduit-contribution double-counting.",
    Motif: BarsMotif,
  },
  {
    num: "03",
    tags: "React app · Voter education",
    title: "Congressional Race Voter Guide",
    description:
      "Candidate comparison tool for a competitive congressional primary. Structured database backing a React frontend, filtering by issue position, multiple view modes, sourced citations for every claim.",
    Motif: GridMotif,
  },
  {
    num: "04",
    tags: "Automation · Legal ops",
    title: "Law Firm Client Intake Automation",
    description:
      "Intake form → workflow engine → auto-populated engagement documents from templates. Reduced intake-to-engagement-letter time substantially.",
    Motif: FlowMotif,
  },
];

export function SelectedWorkSection() {
  return (
    <section
      id="work"
      className="relative px-6 py-24 sm:px-10 lg:px-16 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
          <span className="font-mono tabular-nums text-emerald">§ 03</span>
          <span className="h-px flex-1 bg-rule" />
          <span>Selected work</span>
        </div>

        <p
          className="mt-10 max-w-xl font-display text-lg italic text-brass"
          style={{ fontVariationSettings: '"SOFT" 100' }}
        >
          Anonymized by request. Specifics on a call.
        </p>

        <div className="mt-16 lg:mt-20">
          {PROJECTS.map((p) => (
            <article
              key={p.num}
              className="group grid grid-cols-1 gap-x-12 gap-y-6 border-t border-rule py-10 lg:grid-cols-12 lg:py-14"
            >
              <div className="lg:col-span-3">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-2xl tabular-nums text-ink-soft transition-colors group-hover:text-emerald">
                    {p.num}
                  </span>
                  <span className="block h-px w-6 bg-rule transition-all group-hover:w-16 group-hover:bg-emerald" />
                </div>
                <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                  {p.tags}
                </p>
              </div>

              <div className="lg:col-span-7">
                <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft">
                  {p.description}
                </p>
              </div>

              <div className="lg:col-span-2 lg:flex lg:items-start lg:justify-end">
                <p.Motif className="w-24 h-24 lg:w-28 lg:h-28" />
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 border-t border-rule pt-8 text-sm text-ink-soft">
          <a
            href="#contact"
            className="inline-flex items-center gap-1 text-ink transition-colors hover:text-emerald"
          >
            More projects on request →
          </a>
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: clean

- [ ] **Step 3: Visual check**

Refresh and scroll to Selected Work. Confirm:
- "§ 03 — SELECTED WORK" eyebrow
- Brass italic "Anonymized by request" line
- Four cards with numbers 01–04, tags, titles, descriptions, motifs
- Hover on any card: number turns emerald, the small bar next to it extends and turns emerald
- "More projects on request →" link at the bottom

- [ ] **Step 4: Commit**

```bash
git add components/sections/SelectedWorkSection.tsx
git commit -m "Build selected work section with four anonymized projects"
```

---

## Task 6: Build the About section

Asymmetric two-column. Left third = "specs" sidebar (small caps, hairline rules between rows). Right two-thirds = two paragraphs of prose.

**Files:**
- Modify: `components/sections/AboutSection.tsx`

- [ ] **Step 1: Replace the file contents**

```tsx
const SPECS: { label: string; value: string }[] = [
  { label: "Operator", value: "Azi Lifsics" },
  { label: "Background", value: "Attorney · 2025 Mayoral Candidate" },
  { label: "Engagements", value: "Short, deliverable-focused" },
  {
    label: "Stack",
    value: "Airtable · Supabase · n8n · Next.js · Python · whatever you already run",
  },
  { label: "Handoff", value: "Documented. Yours to run." },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative px-6 py-24 sm:px-10 lg:px-16 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
          <span className="font-mono tabular-nums text-emerald">§ 04</span>
          <span className="h-px flex-1 bg-rule" />
          <span>How we work</span>
        </div>

        <h2 className="mt-12 max-w-4xl font-display text-[clamp(2rem,5vw,4.25rem)] leading-[1.05] tracking-[-0.02em] text-ink">
          Built by someone who&apos;s lived{" "}
          <span
            className="italic text-emerald"
            style={{ fontVariationSettings: '"SOFT" 100' }}
          >
            inside the data.
          </span>
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-12 lg:mt-20 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <dl className="border-t border-rule">
              {SPECS.map((s) => (
                <div
                  key={s.label}
                  className="grid grid-cols-3 gap-4 border-b border-rule py-4"
                >
                  <dt className="col-span-1 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                    {s.label}
                  </dt>
                  <dd className="col-span-2 text-sm leading-relaxed text-ink">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>

          {/* Prose */}
          <div className="space-y-6 lg:col-span-8">
            <p className="text-lg leading-relaxed text-ink">
              Emerald City Automation is run by an attorney who has also run
              for mayor of Skokie and worked with candidates and campaigns at
              every level. We&apos;ve lived inside the data both kinds of
              clients need — voter files and precinct returns, case dockets
              and intake spreadsheets — and we know what makes them useful
              versus what makes them just exist.
            </p>
            <p className="text-lg leading-relaxed text-ink-soft">
              We work in short, deliverable-focused engagements. A working
              prototype in weeks, not a six-month consulting roadmap. We
              integrate with the stack you already use, document everything we
              build, and hand it over so your team can run it without us. The
              goal is a system that outlives the engagement — not a dependency
              on us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: clean

- [ ] **Step 3: Visual check**

Refresh and scroll to About. Confirm:
- "§ 04 — HOW WE WORK" eyebrow
- Headline with "inside the data." in emerald italic
- Five-row specs sidebar on the left (desktop)
- Two paragraphs on the right, second one slightly softer color

- [ ] **Step 4: Commit**

```bash
git add components/sections/AboutSection.tsx
git commit -m "Build about section with specs sidebar and prose"
```

---

## Task 7: Build the Contact section

Asymmetric. Left two-thirds = headline. Right third = single email action block. No scheduling. No form. No reply-time promise.

**Files:**
- Modify: `components/sections/ContactSection.tsx`

- [ ] **Step 1: Replace the file contents**

```tsx
import { ArrowUpRight } from "lucide-react";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative px-6 pt-32 pb-24 sm:px-10 lg:px-16 lg:pt-44 lg:pb-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
          <span className="font-mono tabular-nums text-emerald">§ 05</span>
          <span className="h-px flex-1 bg-rule" />
          <span>Get in touch</span>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-16 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2rem,5.5vw,4.75rem)] leading-[1.05] tracking-[-0.02em] text-ink">
              Tell us what&apos;s slow, manual, or{" "}
              <span
                className="italic text-emerald"
                style={{ fontVariationSettings: '"SOFT" 100' }}
              >
                invisible.
              </span>{" "}
              We&apos;ll tell you what&apos;s buildable.
            </h2>
          </div>

          <aside className="lg:col-span-4 lg:pt-4">
            <div className="border-t border-rule pt-8">
              <p className="text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                Email
              </p>
              <a
                href="mailto:azi@emeraldcityautomation.com"
                className="group mt-3 flex items-baseline justify-between gap-4 font-display text-xl text-ink transition-colors hover:text-emerald sm:text-2xl"
              >
                <span>azi@emeraldcityautomation.com</span>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: clean

- [ ] **Step 3: Visual check**

Refresh and scroll to Contact. Confirm:
- "§ 05 — GET IN TOUCH" eyebrow
- Big headline with "invisible." in emerald italic
- Right column: small "EMAIL" label, then `azi@emeraldcityautomation.com` as a `mailto:` link with arrow

- [ ] **Step 4: Commit**

```bash
git add components/sections/ContactSection.tsx
git commit -m "Build contact section with email-only CTA"
```

---

## Task 8: Build the Nav with scroll behavior

Sticky top. Wordmark left, anchor links + Book-a-call pill right. Background fades transparent → `cream/85` + backdrop-blur after scroll. Hairline rule appears only after scroll.

This needs `'use client'` for the scroll listener.

**Files:**
- Modify: `components/shared/Nav.tsx`

- [ ] **Step 1: Replace the file contents**

```tsx
"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-rule bg-cream/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
        <a
          href="#hero"
          className="font-display text-base tracking-wide text-ink transition-colors hover:text-emerald"
        >
          Emerald City Automation
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-6 text-sm text-ink-soft">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="transition-colors hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-emerald px-4 py-2 text-sm font-medium text-cream transition hover:bg-emerald-deep"
          >
            Book a call
          </a>
        </div>
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: clean

- [ ] **Step 3: Visual check**

Refresh. Confirm:
- Nav is at the top, transparent over hero
- Scroll down — nav background fades in cream with blur, hairline appears
- Click anchor links — they scroll to the corresponding section
- Wordmark in Fraunces on the left

- [ ] **Step 4: Commit**

```bash
git add components/shared/Nav.tsx
git commit -m "Build sticky nav with scroll-aware background"
```

---

## Task 9: Build the Footer

Three lines on desktop, stacks on mobile. Single hairline above.

**Files:**
- Modify: `components/shared/Footer.tsx`

- [ ] **Step 1: Replace the file contents**

```tsx
export function Footer() {
  return (
    <footer className="px-6 pb-12 pt-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-t border-rule pt-8">
        <div className="flex flex-col gap-3 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-base text-ink">
            Emerald City Automation
          </p>
          <a
            href="mailto:azi@emeraldcityautomation.com"
            className="transition-colors hover:text-emerald"
          >
            azi@emeraldcityautomation.com
          </a>
          <p className="text-xs uppercase tracking-[0.22em]">
            © 2026 · Skokie, IL
          </p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: clean

- [ ] **Step 3: Visual check**

Scroll to bottom. Confirm three-line footer: wordmark · email · copyright.

- [ ] **Step 4: Commit**

```bash
git add components/shared/Footer.tsx
git commit -m "Build minimal three-column footer"
```

---

## Task 10: Add motion — hero entrance + section reveals

Two motion moments:
1. Hero entrance: staggered fade/slide on page load.
2. Section reveals: each `§ NN` eyebrow + headline fades and slides 12px up when entering viewport.

Card-hover affordance is already wired in Task 5.

Implementation: pure CSS keyframes for the hero entrance, and a tiny `useInView` reveal wrapper for sections.

**Files:**
- Modify: `app/globals.css`
- Create: `components/shared/Reveal.tsx`
- Modify: `components/sections/HeroSection.tsx` (wrap headline, pull quote, CTAs in animation classes)

- [ ] **Step 1: Add keyframes + utility classes to `globals.css`**

Add this to the end of `app/globals.css` (do NOT replace existing content):

```css
/* Motion */
@keyframes eca-rise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.eca-rise {
  opacity: 0;
  animation: eca-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.eca-rise-1 { animation-delay: 0ms; }
.eca-rise-2 { animation-delay: 120ms; }
.eca-rise-3 { animation-delay: 240ms; }
.eca-rise-4 { animation-delay: 360ms; }
.eca-rise-5 { animation-delay: 480ms; }

@media (prefers-reduced-motion: reduce) {
  .eca-rise,
  .eca-rise-1,
  .eca-rise-2,
  .eca-rise-3,
  .eca-rise-4,
  .eca-rise-5 {
    animation: none;
    opacity: 1;
  }
}
```

- [ ] **Step 2: Create the Reveal wrapper component**

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
};

/**
 * Fades + rises a block 12px when it enters the viewport. Fires once.
 * Respects prefers-reduced-motion (no animation, just visible).
 */
export function Reveal({ children, className, delayMs = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            obs.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
      }}
      className={cn(
        "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
        className
      )}
    >
      {children}
    </div>
  );
}
```

Save to: `components/shared/Reveal.tsx`

- [ ] **Step 3: Add `eca-rise` classes to the Hero**

In `components/sections/HeroSection.tsx`, add the staggered animation classes:

- The eyebrow row wrapper: add `eca-rise eca-rise-1`
- The `<h1>` headline: add `eca-rise eca-rise-2`
- The CTAs container (`<div className="mt-12 flex flex-wrap ...`): add `eca-rise eca-rise-3`
- The right `<aside>`: add `eca-rise eca-rise-2`
- The bottom rule `<div className="mx-auto mt-24 ...`): add `eca-rise eca-rise-4`

Concretely, change these five `className` attributes by appending the rise classes:

```tsx
// 1. Eyebrow row
<div className="eca-rise eca-rise-1 flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">

// 2. Headline
<h1 className="eca-rise eca-rise-2 font-display text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] tracking-[-0.025em] text-ink">

// 3. CTAs container
<div className="eca-rise eca-rise-3 mt-12 flex flex-wrap items-center gap-x-4 gap-y-4">

// 4. Right aside
<aside className="eca-rise eca-rise-2 lg:col-span-4 lg:pt-6">

// 5. Bottom rule wrapper
<div className="eca-rise eca-rise-4 mx-auto mt-24 max-w-7xl lg:mt-36">
```

- [ ] **Step 4: Wrap each non-hero section's eyebrow + headline in `<Reveal>`**

For sections 2–5, the eyebrow row and section headline should be wrapped in a single `<Reveal>` so they animate together. The wrap pattern:

```tsx
import { Reveal } from "@/components/shared/Reveal";

// ...inside the section's max-w-7xl wrapper, replace the eyebrow div + h2/p-eyebrow + headline with:
<Reveal>
  <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
    {/* ...existing eyebrow contents... */}
  </div>
  <h2 className="mt-12 ...">{/* ...existing headline... */}</h2>
</Reveal>
```

Apply to: `ServicesSection.tsx`, `SelectedWorkSection.tsx` (wrap eyebrow + italic brass tagline together), `AboutSection.tsx`, `ContactSection.tsx`.

Do NOT wrap in Hero — Hero uses the CSS-only `eca-rise` classes from Step 3 because it fires on load, not on scroll.

- [ ] **Step 5: Typecheck**

Run: `npx tsc --noEmit`
Expected: clean

- [ ] **Step 6: Visual check**

Hard refresh `localhost:3000`:
- Hero elements stagger in: eyebrow first, then headline + aside, then CTAs, then bottom rule
- Scroll down — Services eyebrow + headline fade/rise into view
- Same for Work, About, Contact
- Toggle "prefers-reduced-motion" in DevTools → Rendering → Emulate CSS media feature: animations disappear, content is just visible

- [ ] **Step 7: Commit**

```bash
git add app/globals.css components/shared/Reveal.tsx components/sections/HeroSection.tsx components/sections/ServicesSection.tsx components/sections/SelectedWorkSection.tsx components/sections/AboutSection.tsx components/sections/ContactSection.tsx
git commit -m "Add hero entrance animation and scroll-reveal for sections"
```

---

## Task 11: Update layout — metadata + nav spacing

Two small but real things:
1. The `<title>` and `<meta description>` are still the create-next-app defaults; replace with brand metadata.
2. The fixed Nav overlaps the top of the Hero. Either add top padding to `<main>` or let the Hero's own top padding absorb it. Easiest: add `<Nav />` is fixed — the Hero already has `pt-16 lg:pt-24` which is enough room for the Nav. Verify and adjust if needed.

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Replace `metadata` in `app/layout.tsx`**

The existing `metadata` export is already correct from when we wired fonts. Verify it reads:

```tsx
export const metadata: Metadata = {
  title: "Emerald City Automation",
  description:
    "Custom data visualization, AI integration, and workflow automation for law firms and political organizations.",
};
```

If different, update to match. If already this, no change needed — proceed to Step 2.

- [ ] **Step 2: Verify Nav clearance over Hero**

Visually inspect `localhost:3000` — the Nav wordmark should sit above the eyebrow with comfortable space (at least 40px). If the eyebrow is cut off or too tight to the nav:

In `app/layout.tsx`, change the body className from:
```tsx
<body className="min-h-full flex flex-col bg-cream text-ink font-sans">
```
to:
```tsx
<body className="min-h-full flex flex-col bg-cream text-ink font-sans pt-16">
```

(Skip this change if the spacing already looks good — the Hero's `pt-16 lg:pt-24` is intentionally generous.)

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`
Expected: clean

- [ ] **Step 4: Commit (skip if no changes made)**

```bash
git add app/layout.tsx
git commit -m "Verify metadata and nav clearance"
```

---

## Task 12: Final build + verification pass

End-to-end sanity check. Lint, typecheck, production build, and a full-page visual walkthrough.

- [ ] **Step 1: Typecheck**

Run: `npx tsc --noEmit`
Expected: clean

- [ ] **Step 2: Lint**

Run: `npm run lint`
Expected: clean — no errors. Warnings are acceptable but report any.

- [ ] **Step 3: Production build**

Run: `npm run build`
Expected: build succeeds, generates the static page, reports a small bundle size. Report any errors or unexpected warnings.

- [ ] **Step 4: Visual walkthrough**

In `localhost:3000`:
- Page loads with the hero entrance animation
- All five sections render in order: Hero → Services → Work → About → Contact
- Nav scrolls correctly, anchor links jump to each section
- Hover affordances on Work cards (number turns emerald, bar extends)
- Email link opens `mailto:azi@emeraldcityautomation.com`
- Footer is at the bottom with three lines
- Mobile (resize to ~375px width): all sections stack cleanly, nav links collapse (the `md:flex` hides them — Book a Call also hidden — see "Known issue" below), no horizontal scroll

**Known issue to flag, not fix:** Nav right side (`md:flex`) is hidden on mobile, which means the "Book a call" CTA is missing on small screens. The Hero has its own "Book a call" button so this isn't critical for v1, but worth flagging for a future task.

- [ ] **Step 5: Commit (if any fixes were needed)**

```bash
git add -A
git commit -m "Final build verification pass"
```

---

## Out of scope (reminder)

Per the spec, these are explicitly deferred and should NOT be added in this plan:
- shadcn/ui setup
- `/work/[slug]`, `/services/[slug]`, `/blog` routes
- Contact form
- Scheduling link
- Mobile nav menu (links currently hidden behind `md:`)
- OG image, favicon redesign, analytics
- GoDaddy email account setup (separate follow-up task)
