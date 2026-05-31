# Tiara Shades

Boutique hair & beauty salon site for **Tiara Shades — Hair & Beauty Salon by Nesrin** (New Islington, Manchester).

Built with **Next.js 15 (App Router) + React 19 + TypeScript**.

## Pages

- `/` — home
- `/services` — full service menu
- `/about` — about Nesrin and the salon
- `/gallery` — image mosaic
- `/reviews` — client testimonials
- `/book` — booking / WhatsApp contact

## Run locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Project layout

```
app/
├── layout.tsx              shared Nav + Footer + ScrollEffects
├── globals.css             all styles
├── page.tsx                /
├── services/page.tsx
├── about/page.tsx
├── gallery/page.tsx
├── reviews/page.tsx
├── book/page.tsx
├── components/
│   ├── Nav.tsx             icon + wordmark + mobile drawer
│   ├── Footer.tsx
│   ├── CrownDefs.tsx       shared SVG symbol
│   ├── PageHero.tsx        sub-page hero with full-bleed image
│   └── ScrollEffects.tsx   scroll state + IntersectionObserver reveals
└── lib/images.ts           Unsplash image map
```

Logos live in `public/` and are auto-wired as favicon via `app/icon.png` + `app/apple-icon.png`.
