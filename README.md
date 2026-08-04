# Leegality Frontend Assessment

Built a product listing app with React - browse stuff, filter by category/price/brand, search, and check out product details.

## Running It

You'll need Node.js (v18+).

```bash
git clone <repo-url>
cd leegality-ecommerce
npm install
npm run dev
```

Hit up http://localhost:5173 and you're good.

## The Two Screens

**Listing Page** - grid of products with a filter sidebar. Pick a category, set a price range, toggle brands. Pagination at the bottom.

**Detail Page** - click a product, see the full picture with description, brand, category, reviews. Pagination here too so you can flip between products.

## What I Assumed

- DummyJSON API works fine and doesn't go down. In production I'd add retries and error recovery.
- Price and brand filters are client-side because the API doesn't support them. Category and search go through the API.
- Filters don't survive a page refresh. Could use localStorage but kept it simple.
- Reviews are static - the API doesn't give us per-product reviews.
- The detail page assumes 30 total products since the API doesn't tell us otherwise.

## Why I Built It This Way

**Context over Redux** - this app isn't big enough for Redux. Context handles the filter state just fine. Would reconsider if it grew.

**Tailwind over CSS Modules** - faster to iterate, consistent styling. For a bigger project with a design system I'd go with modules or styled-components.

**The filtering situation** - DummyJSON lets you filter by category and search server-side, which is great. But price and brand? Nope. So when those filters are active, I grab 50 products and filter locally. Not ideal but it works within the API's limits.

**Debounce on search** - created a custom hook so we're not spamming the API on every keystroke. Half a second delay feels about right.

## What's Where

```
src/
├── components/
│   ├── common/         → Spinner, ErrorMessage, StarRating
│   ├── Header.jsx      → top bar with search
│   ├── FilterSidebar.jsx → left filter panel
│   ├── Pagination.jsx  → page navigation
│   └── ProductCard.jsx → grid card
├── pages/
│   ├── ProductListing.jsx
│   └── ProductDetail.jsx
├── hooks/
│   ├── useProducts.js  → data fetching
│   └── useDebounce.js  → debounce utility
├── context/
│   └── FilterContext.jsx
├── services/
│   └── api.js
└── utils/
    └── helpers.js
```

## What I'd Do Differently

**Better loading states** - skeleton screens instead of spinners. Feels snappier.

**URL sync** - filters in the query string so you can share links and hit back without losing your place.

**Sorting** - by price, rating, name. Pretty basic but missing.

**Tests** - Jest + React Testing Library for unit tests, Playwright for E2E. Didn't have time.

**Cart & Wishlist** - obvious e-commerce features I skipped.

**TypeScript** - would've caught some bugs early.

**Infinite scroll** - as an option alongside pagination.

**Dark mode** - because why not.

## Tech

React 19, Vite, React Router v7, Tailwind CSS, Lucide icons.

## License

MIT
