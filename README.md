# KTS

Single-page marketing site for KTS transport services: booking-focused landing experience with anchor navigation, scroll reveals, and a static export target.

## Prerequisites

- Node.js 20.x or newer (LTS recommended)

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open `http://localhost:3000` to preview the page.

## Production build (static export)

This project sets `output: "export"` in `next.config.js`. Running a production build generates a fully static site in the `out/` directory suitable for any static host (S3, Netlify, GitHub Pages with the right base path, etc.).

```bash
npm run build
```

After a successful build, upload or serve the contents of `out/`.

## Project structure

```
project-root/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── layout.module.css
│   ├── page.module.css
│   └── providers.tsx
├── components/
│   ├── Booking/
│   ├── Navbar/
│   ├── Hero/
│   ├── TrustedBy/
│   ├── Features/
│   ├── HowItWorks/
│   ├── Testimonials/
│   ├── Stats/
│   ├── Pricing/
│   ├── FAQ/
│   ├── FinalCTA/
│   ├── Footer/
│   ├── Reveal/
│   ├── ScrollToTop/
│   └── SocialFloating/
├── hooks/
│   ├── useScrollReveal.ts
│   └── useActiveSection.ts
├── public/
│   ├── favicon.svg
│   └── images/
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md
```

## Sections (top to bottom)

1. Navbar (sticky, anchor links, booking CTA)
2. Hero
3. Trusted-by logo strip
4. Features
5. How it works
6. Testimonials
7. Stats (animated counters)
8. Pricing (monthly/yearly toggle)
9. FAQ (accordion)
10. Final CTA
11. Footer (privacy, terms, contact, lead form)
12. Scroll-to-top control
13. Floating WhatsApp, Instagram, and Snapchat shortcuts

## Credits

- Typography: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and [DM Sans](https://fonts.google.com/specimen/DM+Sans) via `next/font/google`
- Placeholder photography: [Picsum Photos](https://picsum.photos) (`picsum.photos` image URLs)
