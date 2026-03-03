# Car Scroll Animation

A premium scroll-driven hero section featuring a car that races across the screen as the user scrolls — revealing text, stat cards, and a glowing trail in its wake. Built with **Next.js 16**, **GSAP ScrollTrigger**, and **Tailwind CSS v4**.

🔗 **Live Demo:** [car-scroll-animation-red.vercel.app](https://car-scroll-animation-red.vercel.app/)

---

## Preview

| Hero Section | Scroll Animation |
|---|---|
| Staggered letter-reveal headline with impact stats | Car drives across a road strip, revealing "WELCOME ITZFIZZ" and floating stat cards |

---

## Features

- **Scroll-driven car animation** — A car image moves left → right across the viewport, locked to scroll progress via GSAP `ScrollTrigger`
- **Dynamic text reveal** — "WELCOME ITZFIZZ" letters appear as the car passes over them
- **Green trail effect** — A coloured trail grows behind the car as it advances
- **Floating stat cards** — Four stat cards (`58%`, `23%`, `27%`, `40%`) fade in at staggered scroll positions
- **Pinned hero section** — Full-screen hero with headline letter animation, performance stats, and a parallax car visual
- **Feature cards** — Scroll-triggered content cards below the hero for visual continuity
- **Fully responsive** — Adapts across mobile, tablet, and desktop breakpoints
- **Smooth 60fps** — Hardware-accelerated GSAP animations with `scrub` for buttery scrolling

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | React framework with App Router |
| [React 19](https://react.dev/) | UI library |
| [GSAP 3](https://gsap.com/) + ScrollTrigger | Scroll-driven animations |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vercel](https://vercel.com/) | Deployment |

---

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles & CSS variables
│   ├── layout.tsx           # Root layout with Geist font
│   └── page.tsx             # Entry point — renders CarScrollAnimation
└── components/
    ├── CarScrollAnimation.tsx   # Main scroll animation (car, road, trail, stats)
    ├── CarVisual.tsx            # Parallax car visual for the hero
    ├── HeroHeadline.tsx         # Staggered letter-reveal headline
    ├── HeroSection.tsx          # Pinned full-screen hero wrapper
    ├── ScrollContent.tsx        # Feature cards below the hero
    └── StatsBar.tsx             # Impact metrics bar (efficiency, speed, etc.)
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm**, **yarn**, **pnpm**, or **bun**

### Installation

```bash
# Clone the repository
git clone https://github.com/anshika368/car-scroll-animation.git
cd car-scroll-animation

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build for Production

```bash
npm run build
npm start
```

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create optimised production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

---

## Deployment

This project is deployed on **Vercel**. Push to `main` to trigger automatic deployments.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/anshika368/car-scroll-animation)

---

## License

This project is open source and available under the [MIT License](LICENSE).
