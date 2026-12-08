# Goalcreator Company Website

Responsive React + Vite + Tailwind CSS website for Goalcreator.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Styling approach

The website uses Tailwind CSS throughout. `src/index.css` contains Tailwind directives, one global typography layer, and Tailwind `@apply` component compositions for reusable visual patterns. There is no separate plain CSS stylesheet.

- Global font: Inter with system fallbacks, configured in `tailwind.config.js`.
- Global paragraph size: 16px with a consistent 28px line height.
- Brand colors: Goalcreator blue `#303f91`, red `#e31b23`, and orange `#f3a33b`.
- Header: sticky desktop navigation and top-right mobile popup drawer.
- Product dropdown and product pages: all nine brochure-listed production-line categories.

## Project structure

- `src/components/` – Header, Footer, Icon, WhatsApp
- `src/pages/` – Home, About, Products, Gallery, Contact, Global Specialty, Functionality
- `src/data/siteData.js` – shared product and contact data
- `public/images/` – logo, company and machinery images
