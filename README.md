# BrainBox Studios — Portfolio Site

Built it. Shipped it. Moving on.

---

## What This Is

Portfolio and lead generation site for BrainBox Studios. Dark, fast, motion-driven. Targets everyone from a guy with a startup idea to a government contract officer. Had to make it feel serious without making regular people feel like they walked into the wrong building.

No templates. No page builders. No drag and drop nonsense.

---

## Stack

- **Next.js 16** — App Router. Server components where it makes sense, client components where it has to move.
- **React 19** — Latest. No legacy patterns.
- **TypeScript** — Because guessing types is not a strategy.
- **Tailwind CSS 4** — New config style. `@import "tailwindcss"` not the old `@tailwind base` thing. Pay attention to that if you're touching the CSS.
- **Framer Motion** — Scroll-triggered entrance animations, particle canvas in the hero.

---

## Structure

```
app/
  components/
    NavBar.tsx                # Fixed nav, scrolls to transparent, mobile menu
    HeroSection.tsx           # Canvas particle animation, hero copy, stats bar
    PhilosophySection.tsx
    OffersSection.tsx         # 5 service tiers — startup to government
    CapabilitiesSection.tsx
    BusinessModelSection.tsx  # Interactive 3-piece contract explainer
    ShowcaseSection.tsx       # NYSC/SAED case study with mock dashboard
    ContactSection.tsx        # Form — no backend yet, see TODO
    Footer.tsx
  globals.css                 # CSS variables for theme, custom animations
  layout.tsx
  page.tsx
public/
  logo.svg                    # BrainBox Studios wordmark — white fills, dark bg
```

---

## How It Was Built

Started with `create-next-app`. Deleted everything default except the config files.

Designed straight in code — no Figma, no wireframes. Knew what the brand needed: black ops aesthetic, dangerous red accent, clean mint for secondary. Set CSS variables in `globals.css` and referenced them everywhere. Tailwind 4 uses `@theme inline` to expose custom tokens to utility classes.

Hero section uses a raw HTML5 canvas for the particle network — no library, just `requestAnimationFrame` and some vector math. Kept it lightweight on purpose. The grid overlay is pure CSS animation.

Each section is its own client component because they all need `useInView` from Framer Motion for scroll-triggered entrance. Animations are entrance-only (`once: true`) so they don't replay on scroll back — cleaner experience.

The business model section has an interactive panel — click a contract piece, detail updates. Basic `useState`, nothing complicated.

Light/dark theme toggle works off a `data-theme` attribute on `<html>`. CSS variables swap on that selector. No flash on load because the default is dark and that's what the `html` element has baked in.

Contact form is local state only right now. It shows a success state but doesn't send anything. That's intentional — backend comes when the domain and email service are confirmed.

Logo is an SVG dropped into `/public`. White fills. Renders perfectly on dark. Light mode leaves it as-is — the white still reads.

---

## Running It

```bash
npm install
npm run dev
```

Runs on `localhost:3000`.

```bash
npm run build
```

Static export. Clean build, no errors.

---

## TODO

- [ ] Wire contact form to email service (Resend or Nodemailer via Route Handler)
- [ ] Add blog/insights section when content is ready
- [ ] Connect analytics
- [ ] Deploy to production domain

---

## Notes

- Don't touch the CSS variable names without updating every component that references them inline. There are a lot of `style={{ color: "var(--danger)" }}` calls.
- Framer Motion `useInView` needs `"use client"` on the component. Every section file already has it.
- The logo SVG has embedded font references (`Plus Jakarta Sans`). If it renders with fallback fonts somewhere, that's why. Host the font or outline the text in the SVG.

---

*BrainBox Studios. We don't just build technology. We architect inevitability.*
