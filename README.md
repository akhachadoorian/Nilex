# Nilex Industrial — Website

Marketing website for **Nilex Industrial and Safety Supplies**, a woman-owned, family-run small business based in Mobile, AL, providing PPE, gloves, lighting, and industrial supplies since 2012.

**Live site:** [nilexindustrial.com](https://nilexindustrial.com)

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Next.js](https://nextjs.org) | React framework (static export) |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Sass](https://sass-lang.com) | Styling |
| [GSAP](https://gsap.com) | Animations |
| [Lenis](https://lenis.darkroom.engineering) | Smooth scrolling |
| [Phosphor Icons](https://phosphoricons.com) | Icon library |

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local dev server with Turbopack |
| `npm run build` | Build static export to `/out` |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint |

---

## Project Structure

```
src/
├── app/              # Next.js App Router pages and layouts
│   ├── page.tsx      # Home page
│   └── privacy-policy/
├── components/       # Reusable UI components
│   ├── layout/       # Page-level sections (Hero, Nav, Footer, etc.)
│   └── ...           # Shared components (Buttons, Cards, etc.)
├── data/             # Static data (nav items, contact info, SEO)
├── hooks/            # Custom React hooks
└── styles/           # Global styles and design tokens
```

Content for each page lives alongside its page file in a `content.ts` file.

---

## Deployment

The site builds as a fully static export (`output: 'export'`). Run `npm run build` and deploy the generated `/out` directory to any static host.
