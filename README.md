# 👻 Phantom Clients — Landing Page

A premium, dark-themed one-page landing site for **Phantom Clients** — the best free & undetected Minecraft clients for Hypixel.

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (single SPA) |
| Styles | Tailwind CSS (Play CDN) + `css/custom.css` |
| Animations | GSAP 3 + ScrollTrigger (CDN) |
| Logic | Vanilla JavaScript |

## File Structure

```
index.html          Main one-page SPA
css/
  custom.css        Custom styles supplementing Tailwind
js/
  main.js           GSAP animations, cursor, particles, terminal, preloader, easter egg
  chat.js           Fake Live Support chat widget
  reviews.js        Community reviews form (localStorage)
assets/             (placeholder for future images)
README.md
```

## Sections

1. **Navbar** — fixed, glassmorphism blur, active link highlighting, mobile hamburger
2. **Hero** — animated heading, badge strip, terminal typing demo, particle canvas, glow orbs
3. **Stats Strip** — animated counters (10 000+ users, 99.9% uptime, 24/7 support, 50+ features)
4. **Clients** — Taunahi v4, Phantom Client, Crystal Client, Wurst+3 cards with status badges; Taunahi opens a modal
5. **Guide** — 3-step timeline with connector line
6. **Reviews** — default reviews + user-submitted reviews saved to `localStorage`
7. **Live Support** — floating chat button, fake bot replies, online indicator
8. **Footer** — nav links, Discord / Telegram / GitHub social icons, copyright

## Extras

- Custom cursor with glow trail
- Scroll-progress bar
- Particle canvas (hero background)
- Terminal typing animation
- Parallax on hero glow orbs
- GSAP ScrollTrigger stagger animations
- Preloader with animated progress bar
- Konami Code easter egg (`↑ ↑ ↓ ↓ ← → ← → B A`)
- Fully responsive (mobile-friendly)

## Quick Start

Just open `index.html` in any modern browser — no build step required.

## Design

- **Accent colour:** `#6B1C2E` (deep crimson)
- **Background:** `#0D0D0D` / `#141414` / `#1A1A1A`
- **Font:** Inter (Google Fonts)
