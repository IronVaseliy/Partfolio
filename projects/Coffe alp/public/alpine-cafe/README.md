# Firn — Alpine Café (demo website)

A fictional designer café at 2,184 m in the Swiss Alps.
Pure **HTML5 · CSS3 · Vanilla JavaScript** — no frameworks, no build step, no backend.

## Run it

Open this folder (`alpine-cafe/`) in VS Code and start **Live Server** on `index.html`.
(Any static server works too, e.g. `python -m http.server`.)

## Structure

```
alpine-cafe/
├── index.html
├── css/
│   ├── style.css        design tokens, base, components, sections
│   ├── animations.css   keyframes, reveal states, reduced-motion rules
│   └── responsive.css   breakpoints (1280 / 1100 / 960 / 760 / 520)
├── js/
│   ├── i18n.js          EN / DE / FR dictionary + language switch
│   ├── products.js      ★ the menu: edit the PRODUCTS array to add / change items
│   ├── animations.js    split-text, scroll reveals, counters, parallax, fly-to-cart
│   ├── cart.js          cart state (localStorage), drawer UI
│   ├── catalog.js       category filter, search, sort, product dialog
│   ├── menu.js          header scroll state, mobile menu, active nav link
│   └── main.js          boot, preloader, reservation form (demo), misc.
├── assets/
│   ├── images/{hero,mountains,interior,products,about}/
│   ├── icons/
│   └── fonts/
└── README.md
```

## Features

- Cinematic hero with slow zoom, word-by-word title, parallax and a preloader
- Menu of 23 items in 7 categories, with category filter, live search, sorting and a detail dialog
- Cart drawer: add / remove / change quantity, CHF totals, persisted in `localStorage` (`firn.cart.v1`)
- Fly-to-cart animation, curtain image reveals, counters, parallax, expanding “day” panels
- Reservation form with validation and a **demo** confirmation (nothing is sent or stored)
- Location block with opening-hours status (Europe/Zurich time) and a map placeholder
- Accessible: skip link, semantic landmarks, focus management in dialogs, `aria-live` regions,
  keyboard support, visible focus, `prefers-reduced-motion` support

## Editing content

**Add a product** — copy an object in `js/products.js`, give it a new `id`, set `category`
(`coffee | tea | hot | cold | pastries | desserts | breakfast`), price in CHF and an image
path inside `assets/images/products/`.

**Replace photos** — keep the file names, or change the paths in `index.html` / `products.js`.
Recommended: hero 2400 px wide, scenes 1600–1800 px, products 900 px (JPG, quality ~78).

**Translations** — add keys to the `de` / `fr` blocks in `js/i18n.js` and mark elements in the
HTML with `data-i18n="key"`. Products can carry an optional `i18n: { de: {...}, fr: {...} }`
object. Missing keys fall back to English. To add another language, add a new block and put its
code in `SUPPORTED` and a button with `data-lang="xx"` in the header.

## Credits

Photography by various photographers via [Pexels](https://www.pexels.com/) (free to use).
Café name, address, prices, people and contact details are fictional.
