# High Tides Web

Website of High Tides Guesthouse, Weligama. Built with Next.js (App Router), MUI and GSAP.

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
- Add an email address in `src/data/site.ts` if there is one. Until then the contact form copies the message and opens the Instagram chat.
- Keep the rates in `src/data/rooms.ts` up to date. They were copied from Booking.com for 7-8 January 2027 and exclude taxes.
- Booking continues on the guesthouse's Booking.com page, with dates, guests and room filled in.
