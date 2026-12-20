# True Solutions — Website (Next.js static)

## Business analysis
- **Problem:** True Solutions (software company, Cairo) needs a premium landing website that explains
  what the company does and shows its work, in the style of international agency sites.
- **Expected behaviour**
  - Pages: Home, About us, Work. Each in Arabic (RTL) and English (LTR): `/ar/...`, `/en/...`.
  - Visitor picks the language; the choice keeps the same page.
  - Dark / light mode toggle, remembered between visits, no flash on load.
  - 3D chrome logo in the home hero (Three.js) that moves with the mouse and the scroll.
  - Every section is hidden until it scrolls into view, and hides again when scrolling back up.
  - Home shows 3 latest projects; Work page shows all with a category filter.
  - Contact: WhatsApp (+20 10 6428 6942), phone (+20 10 1251 9946), email (pending from owner),
    address Cairo, Egypt, Facebook icon link, floating WhatsApp button.
  - Contact form sends the message to WhatsApp (no backend needed).
- **Edge cases:** reduced-motion users (no animation, content visible), no WebGL (flat SVG logo),
  JS disabled (content still visible), storage blocked (theme falls back to dark), phone widths (360px).

## Technical analysis
- **Stack:** Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript 5, CSS Modules + design tokens,
  GSAP + ScrollTrigger (`@gsap/react`), Lenis smooth scroll, Three.js.
- **No database, no API, no migrations.** Fully static output in `out/` — host on any static host.
- **Risks:** Three.js bundle size (mitigated: loaded only on the home hero via `next/dynamic`, client only);
  RTL/LTR layout differences (logical CSS properties everywhere); ScrollTrigger + Lenis sync.

## Performance analysis
- Static HTML for every page and locale (fastest possible TTFB, best SEO).
- Three.js code-split and lazy-loaded; render loop pauses when the hero is off screen.
- `next/font` self-hosts Alexandria (no layout shift, no third-party request at runtime).
- Animations use transforms/opacity only; reveals use IntersectionObserver where scroll scrubbing isn't needed.

## Architecture
```
src/
  app/                  routes only (thin): [locale]/page.tsx, about/, work/, root redirect
  components/
    layout/             Navbar, Footer, WhatsAppFloat, Cursor, Loader, BackgroundFx
    sections/           home/*, about/*, work/* — one file per section
    ui/                 Button, Logo, Icon, RichText, SectionHead, ProjectCard, SocialLinks
    motion/             Reveal, SplitHeading, SmoothScroll (animation building blocks)
    three/              HeroLogo3D (Three.js scene)
  content/              typed bilingual data: site, services, projects, process, values
  i18n/                 locales config + ar/en dictionaries (typed, en must match ar)
  lib/                  gsap setup, theme script, helpers
  styles/               globals.css (tokens, reset)
```

## Execution plan
- [x] Analyze current prototype and requirements
- [x] Scaffold project (package.json, tsconfig, next.config, eslint)
- [x] Design tokens + global styles (dark/light, RTL/LTR)
- [x] i18n config + dictionaries + bilingual content data
- [x] Layout components (navbar, footer, WhatsApp, cursor, loader, theme + language switch)
- [x] Motion building blocks (smooth scroll, reveal, split heading)
- [x] Home sections + 3D hero
- [x] About page, Work page with filter
- [x] Build + lint pass
- [x] Browser validation (both locales, both modes, mobile width, reduced motion)
- [x] Update Changelog.md
- [x] Code review
- [x] Security review

## Review results
- Code review: removed unused dictionary keys and a duplicate storage constant; fixed hero headline offset,
  colour mode lost on language switch (now a full page load), cross-page section links landing short.
- Security review: `npm audit` 0 vulnerabilities; all new-tab links use `noopener noreferrer`; the only raw
  script is a constant boot script; form input is length-limited, sent as JSON over HTTPS, never rendered as HTML.

## Open items (need owner input)
- Activate FormSubmit: the first form submission sends an activation email to the Gmail inbox.
- Real projects to replace the illustrative samples; real domain in `src/content/site.ts`.
- Security headers (CSP, HSTS) must be set on the hosting platform (static export cannot set them).

---

# Contact form backend (2026-12-09)

**Why:** FormSubmit does not answer (requests time out from two networks), so form requests never arrive.
**What:** a Next.js Route Handler `POST /api/contact` that validates the request on the server and sends it
to the company Gmail through Gmail SMTP (Nodemailer + Google App Password).
**Impact:** the site is no longer a pure static export; it needs a Node.js host (Vercel recommended).
**Security:** server-side validation and length limits, honeypot, per-IP rate limit, same-origin check,
plain-text + escaped HTML email, credentials only in environment variables (never in code or the browser).

- [x] Install nodemailer, server-only
- [x] Route handler + mail service (server-only)
- [x] Form posts to /api/contact, shows rate-limit message
- [x] Remove static export; add .env.example and .env.local template
- [x] Test: validation 400, honeypot, rate limit 429, missing config 500, form messages
- [x] Code review, security review, changelog

Results: API returns 400 for invalid input, 200 (nothing sent) for the spam trap, 403 for other origins,
405 for GET, 429 after 5 requests, 503 with a clear server log when the app password is missing.
Not yet verified: a real email delivery (needs the owner's App password in .env.local).
Known limit: the rate limit trusts X-Forwarded-For (set by the host on Vercel; spoofable on a bare server)
and lives in memory per server instance.

---

# Consultation popup, service pages, technologies (2026-12-10)

**Business:** turn visitors into leads with a free-consultation offer; give each service its own page
reachable from a "Services" menu in the navbar (tabs); show the stack the company works with
(AWS Cloud, DevOps, React Native, Node.js, NestJS, Laravel).

**Design**
- Popup: native `<dialog>` (focus trap, Esc, accessible), opens 6 s after the intro, at most once per
  session and not again for 7 days after it is closed. Actions: WhatsApp (pre-filled) or the contact form.
  Smooth scroll is paused while it is open. No popup for the same visitor twice in a session.
- Service pages: `/[locale]/services/[slug]/`, statically generated for all slugs and both languages
  (`generateStaticParams`, `dynamicParams = false`). Each page: hero, what we deliver, technologies,
  tab strip to the other services, call to action. Content lives in `src/content/services.ts`.
- Navbar: "Services" becomes a dropdown (button + list) on desktop and an expandable group on mobile.
- Home: service cards link to their pages; new "Technologies" section with grouped badges.
- "Hosting & support" service becomes "AWS Cloud & DevOps".

**Performance:** service pages are static HTML; popup is a small client component with no extra
library; no images added.

- [x] Content: services (slug, intro, deliverables, tech), technologies list, dictionary keys
- [x] Service page route + tabs + metadata
- [x] Navbar services dropdown (desktop + mobile)
- [x] Clickable service cards; Technologies section
- [x] Consultation popup + scroll lock
- [x] Build, lint, browser test (ar/en, light/dark, mobile)
- [x] Code review, security review, changelog

Results: 22 static pages build; popup shows once, closes with X / Esc / backdrop / actions and stays
quiet afterwards; dropdown works with mouse, keyboard (Esc) and in the mobile menu; checked ar/en,
dark/light, 375 px. Fixed during testing: mixed Arabic/English title rendering backwards in split
headings (cloud title now Arabic + one English word), tabs overflowing, and the minifier dropping
`translate: none` (submenu no longer uses translate).
Review: no user input is rendered; the WhatsApp text is fixed copy; links to external sites keep
`noopener noreferrer`; 0 vulnerabilities. Note: the navbar ships the service titles to the browser
(a few hundred bytes).

## 2026-12-20 — Services / journey / why us / legal pages

- [x] Analyze current home sections, tokens and animation hooks
- [x] Logo glyph without badge (`LogoGlyph`)
- [x] Services showcase (list + panel), journey (5 steps), why True Solutions
- [x] Name "True Solutions" in English everywhere; round WhatsApp button
- [x] Privacy policy and terms pages + footer links
- [x] Validate: build, typecheck, lint; checked desktop/mobile, night/day, ar/en in the browser
- [x] Code + security review; changelog
