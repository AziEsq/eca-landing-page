# Emerald City Automation — Website

Marketing site for Emerald City Automation: custom data visualization, AI integration, and workflow automation for law firms and political organizations.

**Live:** [emeraldcityautomation.com](https://emeraldcityautomation.com) *(domain pending)*
**Preview:** [eca-website-psi.vercel.app](https://eca-website-psi.vercel.app)

## Stack

- Next.js 15 (App Router) · TypeScript · Tailwind v4
- Fonts: Fraunces (display) + Inter Tight (body) via `next/font/google`
- Icons: `lucide-react`
- Hosting: Vercel (auto-deploy on push to `main`)

## Local development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Useful scripts

- `npm run dev` — dev server with Turbopack
- `npm run build` — production build
- `npm run lint` — ESLint
- `npx tsc --noEmit` — TypeScript check

## Project structure

```
app/                   Next.js App Router pages and global CSS
components/
  sections/            One file per landing-page section
  shared/              Nav, Footer, Reveal (scroll animation)
  visuals/             Inline-SVG visual motifs
lib/                   Helpers (cn() class composition)
docs/superpowers/      Design spec and implementation plan
```

## Adding shadcn components (when needed)

```bash
npx shadcn@latest add <component>
```

Not initialized by default — add per-component on demand.
