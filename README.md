# Anand Atelier — Architecture Studio Website

A full, multi-page architecture-portfolio site built with React, Vite,
Tailwind CSS and GSAP. Drafting-sheet / blueprint aesthetic, animated
throughout, fully responsive, and ready to deploy as-is.

## Pages

| Route            | Purpose                                                            |
| ----------------- | ------------------------------------------------------------------ |
| `/`               | Home — hero, practice intro, featured work, services, reviews, awards |
| `/work`           | Full project index with category filtering                         |
| `/work/:slug`     | Individual project case study — gallery, specs, next/prev nav       |
| `/services`       | Services offered, project process timeline, FAQ                     |
| `/about`          | Studio bio, philosophy, timeline, awards & press                    |
| `/contact`        | Contact channels, working enquiry form, embedded map                |
| `*`               | 404 page                                                             |

## Getting Started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Editing Content

All copy lives in plain data files — no need to touch component code to
update text:

- `src/data/projects.js` — every project (add/remove entries to change
  both the `/work` grid and the individual project pages automatically)
- `src/data/services.js` — services list
- `src/data/process.js` — the project process timeline
- `src/data/reviews.js` — client testimonials
- `src/data/awards.js` — awards and press mentions
- `src/data/faq.js` — FAQ entries

Studio contact details (phone, email, WhatsApp, address, socials) are set
in `src/components/Contact.jsx` and `src/components/Footer.jsx` — update
the constants near the top of each file.

**Replace the stock Unsplash imagery** in `src/data/projects.js` and
`src/components/About.jsx` with real project and studio photography
before going live.

## Making the Contact Form Actually Send Email

Out of the box, the enquiry form on `/contact` opens the visitor's email
client with the message pre-filled — it works immediately, with zero
setup, but it isn't fully automatic. To have submissions land straight in
an inbox instead:

1. Create a free form at [formspree.io](https://formspree.io) (or
   Getform, Basin — any service that accepts a JSON `POST`).
2. Copy the endpoint URL it gives you.
3. Copy `.env.example` to `.env` and paste the endpoint into
   `VITE_FORM_ENDPOINT`.
4. Rebuild/redeploy. The form will now `POST` directly to that endpoint.

## Deployment

The site is a static build (`npm run build` → `dist/`), so it deploys
anywhere that serves static files. Config files for the two most common
hosts are already included:

### Vercel
- Import the repo at vercel.com/new
- Framework preset: **Vite** (auto-detected)
- `vercel.json` is already set up for client-side routing

### Netlify
- Import the repo at app.netlify.com
- Build command: `npm run build`, publish directory: `dist`
- `netlify.toml` (and `public/_redirects` as a fallback) already handle
  client-side routing

### Any static host (GitHub Pages, S3, Cloudflare Pages, your own server)
- Run `npm run build`
- Upload the contents of `dist/` to the host
- Make sure the host redirects unknown paths to `index.html` (this is a
  client-side-routed React app) — that's what `_redirects` / `vercel.json`
  do automatically on Netlify/Vercel

Before going live, also update:
- `https://www.anandatelier.in` references in `index.html`,
  `public/sitemap.xml`, `public/robots.txt` and `src/lib/useSeo.js` to
  the real production domain
- `public/favicon.svg` and a `public/og-image.jpg` (1200×630) social
  preview image — referenced in `index.html` but not included by default

## Stack

React 18 · React Router 6 · Vite 5 · Tailwind CSS 3 · GSAP 3 · lucide-react
