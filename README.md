# High Tides Web

Hotel website built with Next.js (App Router), MUI and GSAP.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on http://localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint |

## Structure

| Folder | Contents |
| --- | --- |
| `src/app` | Routes, metadata, loading, error and 404 pages |
| `src/features` | Sections that belong to one page or flow |
| `src/components/ui` | Shared interface components |
| `src/components/layout` | Header, mobile menu, footer |
| `src/components/animation` | GSAP wrappers |
| `src/data` | All copy, rooms, prices, contact details and links |
| `src/assets` | Images and fonts |
| `src/theme` | MUI theme: colours, type sizes, breakpoints |

Breakpoints: phone below 768px, tablet from 768px, desktop from 1100px.

## Before launch

- Set `NEXT_PUBLIC_SITE_URL` to the live address. The sitemap, robots file and share links use it.
- Replace the demo name, contact details and map location in `src/data/site.ts`.
- Replace the photos in `src/assets/images` with licensed ones.
- Connect the contact form and booking flow to a backend. Both currently open a prepared email.
