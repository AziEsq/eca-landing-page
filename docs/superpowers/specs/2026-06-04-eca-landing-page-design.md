# Emerald City Automation — Landing Page Design Spec

**Date:** 2026-06-04
**Owner:** Azi Lifsics
**Status:** Approved for implementation

---

## 1. Positioning

**Architecture:** Lead with the data thesis; let the automation work earn trust by being present and clearly described, not flashy. The attorney-and-former-candidate credential surfaces in the Services closing line and again, more substantively, in the About section.

**Audience:** Mix of warm intros (lean political) and cold prospects. Headline can be evocative; Services section must be brutally clear so a cold reader can self-identify in seconds.

**Core thesis:** The data is public. The advantage is built.

---

## 2. Design tokens

### Palette
| Token | Value | Use |
|---|---|---|
| `--cream` | `#f4f1ea` | Page background |
| `--cream-deep` | `#ebe6da` | Subtle alternates / hovers |
| `--ink` | `#0e1f18` | Primary text, headlines |
| `--ink-soft` | `#2b3a33` | Secondary text, eyebrows |
| `--emerald` | `#0f5132` | Primary accent, CTAs, italic emphasis |
| `--emerald-deep` | `#0a3a23` | Button hover |
| `--emerald-bright` | `#1a7a4a` | Status indicators only |
| `--brass` | `#b08d57` | Hairline accents, key-word underlines, small italic flourishes |
| `--rule` | `rgba(14,31,24,0.12)` | All hairline dividers |

### Typography
- **Display:** Fraunces (Google Fonts) — with `opsz` and `SOFT` variable axes. Italic + high SOFT for in-headline emphasis.
- **Body / UI:** Inter Tight (Google Fonts)
- **Mono:** system mono stack — used only for `§ NN` markers and small all-caps eyebrows

### Texture
A fixed SVG paper-grain overlay on `body::before` at ~35% opacity, multiply blend, in deep ink. Provides warmth without obvious pattern.

---

## 3. Page sections

### § 01 — Hero

**Eyebrow:** `§ 01` (emerald mono) — hairline rule — `Skokie · Est. 2022`

**Headline (Fraunces, oversized, two visual lines):**
> The data is public.
> The advantage is *built*.

- "built" set in Fraunces italic with `SOFT` axis cranked to ~100, emerald color, brass underline beneath

**Left column — CTAs (below headline):**
- Primary: "Book a call" — emerald pill, `ArrowUpRight` icon, routes to `#contact`
- Secondary: "See selected work" — outlined pill, inverts on hover, routes to `#work`

**Right meta column (border-left hairline, asymmetric grid):**

Pull quote (Fraunces, ~xl):
> "Emerald City Automation builds the maps, dashboards, and systems that turn your data into decisions. For campaigns that need to win and firms that can't afford to slow."

Definition list (Inter Tight, ~13px):
| Practice | Data viz · AI · Automation |
| Clients  | Law firms · Campaigns |
| Status   | (pulsing emerald-bright dot) Accepting projects |

**Bottom rule + brief tagline:**
> Custom data visualization, AI integration, and workflow automation for law firms and political organizations.

Right side of that rule: small "Scroll ↓" indicator (hidden on mobile).

---

### § 02 — Services

**Eyebrow:** `§ 02`

**Section headline (Fraunces, oversized):**
> Harnessing AI to turn data into decisions and work into systems.

**Layout:** Two vertical rows, numbered `01` / `02` in mono-emerald down the left edge, hairline rule between them. Generous vertical padding per row. NOT a card grid.

#### 01 — Data into decisions
*(SVG map vignette on the far right — ~280×320, geometric hex-tile or voronoi precinct shapes in three emerald shades, no labels, no real data)*

**Subheadline:** Maps and dashboards built from the public record.

**Body:** Election results, campaign finance, court filings — the raw material is sitting in public databases. We build the maps and dashboards that turn it into a decision you can defend in a room.

**Receipts (small caps, ink-soft):** Precinct-level election platforms · FEC campaign finance dashboards · Litigation data rooms

#### 02 — Work into systems

**Subheadline:** Automation for the work between the work.

**Body:** Intake summaries, document drafting, research memos, the fifteen manual steps between "client says X" and "deliverable goes out." We build the systems — sometimes with LLMs doing the first draft, sometimes pure plumbing — that compress it to one.

**Receipts:** Intake → engagement letter pipelines · LLM-powered document drafting · Airtable / n8n / Supabase stacks · Custom internal apps

**Closing line (full width below both rows, smaller, ink-soft):**
> Built by an attorney who's run for office and worked campaigns — one operator who speaks legalese and knows what a precinct captain needs the night before an election.

---

### § 03 — Selected Work

**Eyebrow:** `§ 03 — Selected work`

**Small italic tagline (brass):** *"Anonymized by request. Specifics on a call."*

**Layout:** Numbered editorial rows, each separated by a hairline. Left third = metadata (number / discipline tags). Right two-thirds = title + description. Small abstract motif SVG far right.

Four cards. No dates — keeps the work feeling current.

#### 01 · Data viz · Election infrastructure
**Election Data Visualization Platform**
Bulk-ingests official county and state election results, joins them to precinct-level geographies, and surfaces patterns invisible at the county level. Spans multiple states and election cycles.
*Motif:* abstract precinct-shape SVG

#### 02 · Data viz · Campaign finance
**Campaign Finance Dashboard**
Pulls federal campaign finance data (FEC OpenFEC API) for a competitive race: candidate totals, itemized transactions, independent expenditures — with reconciliation logic to handle conduit-contribution double-counting.
*Motif:* abstract bar-chart shapes

#### 03 · React app · Voter education
**Congressional Race Voter Guide**
Candidate comparison tool for a competitive congressional primary. Structured database backing a React frontend, filtering by issue position, multiple view modes, sourced citations for every claim.
*Motif:* abstract grid/cells shapes

#### 04 · Automation · Legal ops
**Law Firm Client Intake Automation**
Intake form → workflow engine → auto-populated engagement documents from templates. Reduced intake-to-engagement-letter time substantially.
*Motif:* abstract flow/arrow shapes

**Section end:** small "More projects on request →" link to `#contact`.

**Hover affordance:** on hover, the leading number (`01` etc.) shifts slightly toward emerald and the row's hairline rule extends. Cards are NOT linked yet (no `/work/[slug]` pages exist) — pure visual affordance.

---

### § 04 — How we work (About)

**Eyebrow:** `§ 04 — How we work`

**Headline (Fraunces):**
> Built by someone who's lived inside the data.

**Layout:** Asymmetric two-column. Left third = "specs" sidebar (small caps, hairline rules between rows). Right two-thirds = prose.

**Left sidebar:**
```
OPERATOR       Azi Lifsics
BACKGROUND     Attorney · 2025 Mayoral Candidate
ENGAGEMENTS    Short, deliverable-focused
STACK          Airtable · Supabase · n8n
               Next.js · Python · whatever
               you already run
HANDOFF        Documented. Yours to run.
```

**Right column — two paragraphs:**

Paragraph 1:
> Emerald City Automation is run by an attorney who has also run for mayor of Skokie and worked with candidates and campaigns at every level. We've lived inside the data both kinds of clients need — voter files and precinct returns, case dockets and intake spreadsheets — and we know what makes them useful versus what makes them just exist.

Paragraph 2:
> We work in short, deliverable-focused engagements. A working prototype in weeks, not a six-month consulting roadmap. We integrate with the stack you already use, document everything we build, and hand it over so your team can run it without us. The goal is a system that outlives the engagement — not a dependency on us.

---

### § 05 — Get in touch (Contact)

**Eyebrow:** `§ 05 — Get in touch`

**Headline (Fraunces, oversized):**
> Tell us what's slow, manual, or invisible. We'll tell you what's buildable.

**Layout:** Asymmetric. Left two-thirds = headline. Right third = a single action block.

**Right column:**
```
EMAIL
azi@emeraldcityautomation.com    ↗
```

No scheduling link in v1. No form. No "reply time" promise. The headline does the qualifying work.

(Email account at `azi@emeraldcityautomation.com` will be set up via GoDaddy in a follow-up task — the link is `mailto:` for now and will Just Work once the inbox exists.)

---

### Nav

Sparse. Sticky top.

- **Left:** wordmark — *Emerald City Automation* in Fraunces, small-caps tracking, ink color
- **Right:** small text links — `Services · Work · About · Contact` (anchor scrolls) + a single emerald "Book a call" pill routing to `#contact`

**Scroll behavior:** background fades transparent → `cream/85` + `backdrop-blur`. Hairline bottom rule appears only after scroll.

### Footer

Three columns on desktop, stacks on mobile. Single hairline rule above.

```
Emerald City Automation    azi@emeraldcityautomation.com    © 2026 · Skokie, IL
```

No social icons. No nav repeat. No "Made with ❤".

---

## 4. Motion

Three deliberate moments, nothing else:

1. **Hero entrance** — staggered fade/slide on page load: eyebrow → headline (word-by-word) → pull quote → CTAs. ~700ms total. CSS `animation-delay`.
2. **Section reveals** — each `§ NN` eyebrow + headline fades and slides 12px up when it enters the viewport. `IntersectionObserver`, once per element.
3. **Work card hover** — leading number shifts toward emerald, hairline rule extends. Hover only.

No parallax. No scroll-jacking. No animated SVG gradients. No autoplay anything.

---

## 5. Spacing rhythm

- Hero: `pt-24 lg:pt-32`, generous bottom
- All other sections: `py-24 lg:py-36`, hairline rule between
- Contact: extra top padding to feel like a closing
- Background stays cream throughout — no alternating section colors. Typography and hairlines do all the dividing work.

---

## 6. Tech & implementation notes

- Next.js 15 App Router, TypeScript strict, Tailwind v4 — already scaffolded
- Fonts: `next/font/google` for both Fraunces and Inter Tight, set as CSS variables
- Components live under `components/sections/` (one per section) and `components/shared/` (Nav, Footer)
- Visual motifs (precinct map vignette + four work-card motifs) authored as inline SVG React components under `components/visuals/` — keeps them tweakable as JSX rather than opaque assets
- No shadcn for v1 — Button + Card are simple enough to author directly. Revisit only if a complex component is needed.
- No dependencies added beyond what's already present (`clsx`, `tailwind-merge`, `lucide-react`)
- All anchor links scroll to `#hero | #services | #work | #about | #contact`
- All copy is in English only for v1
- Metadata: `<title>` and `<meta description>` use the verbatim brief tagline

---

## 7. Out of scope for this spec

- `/work/[slug]` case study pages — planned for future, not now
- `/services/[slug]` service detail pages — future
- `/blog` — future
- Contact form — explicitly skipped per brief
- Scheduling link — deferred until tool is chosen
- shadcn/ui setup — deferred until a component requires it
- GoDaddy email account setup — handled as a separate follow-up task
- Analytics, OG image creation, favicon redesign — separate post-launch tasks

---

## 8. Things to avoid (reminders from project CLAUDE.md)

- Dashboard mockups that don't show real data — use the geometric SVG motifs instead
- Vague "transform your business" copy
- Glassmorphism, gradient blobs, generic SaaS tropes
- Fake testimonials or client logos
- AI-generated images of "data" or "automation"
- Heavy-handed Oz references — the emerald palette is the nod, that's enough
