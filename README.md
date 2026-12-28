# True Solutions — Website

Bilingual (Arabic / English) company website with a dark / light mode, a 3D hero logo and scroll animations.
Built with **Next.js 16**: pages are pre-rendered static HTML, plus one server route for the contact form.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in GMAIL_APP_PASSWORD (see "Contact form")
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint                 # code checks
npm run typecheck            # TypeScript checks
```

## Hosting

Pages are pre-rendered as static HTML, but the contact form needs a small server function
(`/api/contact`), so host on a **Node.js** platform. Recommended: **Vercel** (free tier):
import the project, then add the variables from `.env.example` under
*Settings → Environment Variables* and redeploy.

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, Facebook link, domain | `src/content/site.ts` |
| Services and their pages (text, deliverables, technologies) | `src/content/services.ts` |
| Technologies list | `src/content/technologies.ts` |
| Free-consultation popup timing | `src/components/layout/ConsultationPopup.tsx` (top of the file) |
| Projects (replace the samples with real work) | `src/content/projects.ts` |
| Work process steps | `src/content/process.ts` |
| Values and "why us" | `src/content/about.ts` |
| All interface text (Arabic / English) | `src/i18n/dictionaries/ar.ts`, `en.ts` |
| Colours (night and day) | `src/styles/globals.css` (top of the file) |

The English dictionary is typed against the Arabic one, so a missing translation fails the build.
In dictionary text, `*word*` is highlighted and `|` is a line break.

## Contact form

The form posts to `/api/contact` (`src/app/api/contact/route.ts`). The server validates the request
again, blocks other websites and spam (hidden trap field, 5 requests per 10 minutes per visitor) and
sends it to the company Gmail through Gmail SMTP (`src/server/mailer.ts`).

It needs a Google **App password** (not the normal Gmail password):

1. Turn on 2-Step Verification for truesolutions.support@gmail.com.
2. Open https://myaccount.google.com/apppasswords and create a password (any name, e.g. "website").
3. Put the 16-letter code in `.env.local` as `GMAIL_APP_PASSWORD` (and in the host's environment variables).
4. Restart `npm run dev`.

Pressing *Reply* on a received request answers the visitor directly when they left an email address.

## Structure

```
src/
  app/            routes: English at the root (/, /work/ … served from /en/), Arabic at /ar/…, api/contact
  components/
    layout/       navbar, footer, theme + language switches, loader, cursor, WhatsApp button
    sections/     one file per page section (home/, about/, work/, shared/)
    ui/           small reusable pieces: Button, Card, Icon, Logo, ProjectCard, ContactList…
    motion/       smooth scroll and all scroll-reveal animations
    three/        the 3D logo (scene code is framework-free)
  content/        site data, written once per language
  i18n/           languages and dictionaries
  lib/            helpers (routes, preferences, rich text, contact rules, GSAP setup)
  server/         server-only code: Gmail mailer, rate limiter
  styles/         design tokens and base styles
```

Animations are declared in markup with data attributes (`data-reveal`, `data-split`, `data-card3d`…)
and run from `components/motion/ScrollAnimations.tsx`, so sections stay simple server components.
Visitors who prefer reduced motion get the content without animation.
