# Exotic Taste

A cinematic, interactive website for Exotic Taste — a delivery-only cloud kitchen in Sector 49, Noida.

[Live Site](https://exotic-taste.vercel.app) · [Order on Zomato](https://www.zomato.com/ncr/exotic-taste-sector-49-noida/order)

![Exotic Taste cinematic hero](docs/screenshots/hero.webp)

---

## Overview

Exotic Taste is a delivery-only cloud kitchen near Prayag Hospital, Sector 49, Noida. This site is the brand experience: a scroll-driven opening, mood-based dish discovery, and an interactive menu that sends people to the real Zomato ordering page.

No fake checkout. Ordering happens on Zomato.

---

## Preview

| Desktop hero | Menu |
| --- | --- |
| ![Hero](docs/screenshots/hero.webp) | ![Menu](docs/screenshots/menu.webp) |

| Dish detail | Mobile |
| --- | --- |
| ![Dish panel](docs/screenshots/dish-detail.webp) | ![Mobile home](docs/screenshots/mobile-home.webp) |

![Mobile menu](docs/screenshots/mobile-menu.webp)

---

## Highlights

- Scroll-driven cinematic landing sequence
- Interactive menu with category personalities
- Dish exploration panel
- Mood-based discovery + “build your table”
- Direct Zomato ordering CTAs
- Motion that respects `prefers-reduced-motion`

---

## Tech stack

- React 19
- TypeScript
- TanStack Start / Router
- Tailwind CSS 4
- Motion
- Vite + Nitro

---

## Local development

```bash
npm install
npm run dev
```

Production:

```bash
npm run build
npm run preview
```

Dev server defaults to port `8080`.

---

## Project structure

```text
src/
  components/site/   UI sections and interactions
  data/menu.ts       Menu + restaurant facts (source of truth)
  routes/            Pages (home, menu, story, contact)
  assets/            Food photography
public/              Favicon, robots.txt
docs/screenshots/    README previews
```

---

## Restaurant

**Exotic Taste**  
Door 146, 1st Floor, Zone 4, Near Prayag Hospital, Sector 49, Noida  

Phone: +91 85276 10228  
Delivery only · Approx. ₹150 per order · Zomato delivery rating 4.2/5  
FSSAI: 22725925001040  

Cuisines: Beverages, Fast Food, North Indian, Sandwich, Shake, Street Food, Kebab

---

## Ordering

All order buttons go to:

https://www.zomato.com/ncr/exotic-taste-sector-49-noida/order

---

## License

Proprietary. See [LICENSE](LICENSE). All rights reserved.
