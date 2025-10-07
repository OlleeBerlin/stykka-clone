# Stykka Clone

Pixelgenauer Nachbau von [https://stykka.com/](https://stykka.com/)

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** (Animationen)
- **GSAP** (komplexe Animationen)
- **Lenis** (Smooth Scroll)
- **Swiper** (Slider)

## Features

- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ Smooth Scroll mit Lenis
- ✅ Framer Motion Animationen (Fade-in, Slide-in)
- ✅ GSAP-basierter Carousel
- ✅ SEO-optimiert (Metadata, OG-Tags, Sitemap, Robots.txt)
- ✅ DSGVO-konformer Cookie-Banner
- ✅ Rechtliche Seiten (Privacy, Terms, Return Policy)
- ✅ Performance-optimiert (Image-Optimization, Caching-Header)
- ✅ Security-Header (CSP, X-Frame-Options, etc.)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Die App läuft auf [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Deployment (Vercel)

```bash
vercel
```

Oder pushe den Code in ein GitHub-Repo und verbinde es mit Vercel.

## Struktur

```
src/
├── app/
│   ├── components/
│   │   ├── Header.tsx          # Navigation + Mobile Menu
│   │   ├── Footer.tsx          # Footer mit Links
│   │   ├── Hero.tsx            # Hero-Sektion
│   │   ├── FeatureCards.tsx    # Feature-Grid
│   │   ├── TrustedBy.tsx       # GSAP Carousel
│   │   ├── CTASection.tsx      # Call-to-Action
│   │   ├── CookieBanner.tsx    # Cookie-Consent
│   │   └── SmoothScroll.tsx    # Lenis Smooth Scroll
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   ├── return-policy/page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
```

## Lizenzhinweise

- Texte/Bilder/Design von [stykka.com](https://stykka.com/) (nur zu Demo-Zwecken)
- Für produktive Nutzung bitte eigene Inhalte verwenden oder Erlaubnis einholen

---

© 2025 Stykka Clone – Nachbau für Demonstrationszwecke
