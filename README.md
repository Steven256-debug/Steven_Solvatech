# Steven Asante-Poku Jnr · Portfolio

Personal portfolio built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (statically prerendered)
npm run lint
npm run typecheck
```

Requires Node.js 20.9 or newer. Copy `.env.example` to `.env.local` to override the contact inbox.

## Project structure

```
src/
  content/site.ts          All copy and data. featuredProjects (screenshot cards + case studies),
                           otherProjects (list), experience, credentials. Edit content here.
  lib/
    contact.ts             Contact form contract + validation shared by client and server
    rate-limit.ts          In-memory fixed-window limiter for the API route
    hooks.ts               useDialog (focus trap, scroll lock), useActiveSection, useZonedTime
    utils.ts               cn(), copyText(), scrollToId()
  components/
    providers/UIProvider   Opens the contact modal / command palette from anywhere; copy-email state
    layout/                Floating header with active-section indicator + scroll progress, footer
    sections/              Hero, PointCloud (canvas), Work, Capabilities (Expertise), Experience, Credentials, Contact
    ui/                    Reveal, SplitWords, CountUp, Spotlight, BrowserFrame, SectionHeading, brand icons
    ProjectSheet.tsx       Case-study sheet: screenshot morphs out of the card (shared layoutId),
                           arrow keys move between projects, shareable via /#work/<slug>
    ContactModal.tsx       Accessible form with inline validation, honeypot, and timing trap
    CommandPalette.tsx     Ctrl/Cmd + K navigation
  app/
    page.tsx               Server component composing sections + Person JSON-LD
    api/contact/route.ts   Hardened contact endpoint
    sitemap.ts, robots.ts, not-found.tsx
```

## Project screenshots

Cards show a screenshot of the running app when a project has an `image`, and a generated cover otherwise.

```bash
# 1. Capture from your live sites (needs Chrome or Edge; saves public/projects/<slug>.jpg)
npm run shots -- complygh=https://your-app.vercel.app omniguard=https://another-app.com

# 2. Reference them in src/content/site.ts
image: "/projects/complygh.jpg",
imageAlt: "ComplyGH dashboard",
liveUrl: "https://your-app.vercel.app",   // card reads "Live Platform"; View Project opens this
```

Or drop your own PNG/JPG into `public/projects/` (16:10 works best, about 1440x900). Images must be
local files: the Content Security Policy only allows images from this site.
When replacing a screenshot, give it a **new file name** (e.g. `app-v2.jpg`): optimized images are cached
by URL, so reusing a name can keep serving the old picture.

## Security

- **Headers** (`next.config.ts`): Content Security Policy, HSTS, `X-Frame-Options: DENY` / `frame-ancestors 'none'`,
  `nosniff`, strict referrer policy, COOP/CORP, and a restrictive Permissions-Policy. `X-Powered-By` is disabled.
  The CSP is static (no nonces) so the page stays statically generated; fonts are self-hosted via `next/font`,
  so no third-party origins are allowed.
- **Contact API**: same-origin check, JSON content-type requirement, 8 KB body cap, per-IP rate limit
  (5 per 10 min, `429` + `Retry-After`), honeypot and fill-time bot traps, control-character stripping,
  shared length/format validation, upstream timeout, `no-store` caching, and honest error codes (`4xx/5xx`).
  The rate limiter is per-instance; use a shared store (e.g. Redis) for a strict global limit.
- **JSON-LD** is serialized with `<` escaped to prevent script-tag breakout.
- **CI** runs `npm audit` (production deps), lint, type check, and build on Node 22.

## Light and dark themes

The toggle in the header (or "Switch to light/dark mode" in the Ctrl/Cmd + K menu) plays a full-screen
**sunrise over Accra** into light mode and a **sunset** into dark mode (`src/components/SkyTransition.tsx`,
`src/app/sky.css`). The theme swaps underneath while the sky covers the page. The choice is saved in
`localStorage`; first-time visitors get their OS preference, applied by a tiny inline script before paint
so there is no flash. Light-mode colours live in `src/app/tokens.css` under `:root[data-theme="light"]`.
Reduced-motion users get an instant switch.

## Accessibility & motion

Skip link, landmark structure, visible focus rings, focus-trapped dialogs that restore focus, ARIA tabs and
listbox patterns, live regions for async feedback, and `prefers-reduced-motion` respected everywhere
(canvas renders a single static frame; CSS and Framer animations collapse). Hero entrance is pure CSS,
so it paints before hydration.
