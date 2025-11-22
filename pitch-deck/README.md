## Aurora Labs Pitch Deck

Interactive investor-ready presentation built with Next.js 13 App Router + Tailwind CSS. The deck showcases Aurora Labs, an AI agent platform for enterprise decision intelligence, across 11 curated slides (problem, solution, product, market, traction, team, etc.).

### Features
- Slide rail with quick navigation and live progress indicator.
- Keyboard shortcuts (←/→ or PgUp/PgDn) for presenter-style control.
- Gradient slide canvases with glassmorphism callouts for highlights and metrics.
- Fully responsive layout tuned for large screens and mobile review.

### Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to interact with the deck.

### Production Build

```bash
npm run build
npm run start
```

### Tech Stack

- Next.js 13 App Router
- TypeScript
- Tailwind CSS
- Geist font family via `next/font`

### Customization

Update `src/data/slides.ts` to tailor slide content. Styling tweaks live in `src/components/pitch-deck.tsx` and `src/app/globals.css`.
