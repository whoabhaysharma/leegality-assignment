# Leegality Frontend Assessment

A simple e-commerce product listing app built with React. You can browse products, filter them by category/price/brand, search, and view product details.

## Getting Started

First, make sure you have Node.js installed (version 18 or higher works fine).

```bash
# Clone the repo
git clone <repository-url>
cd leegality-ecommerce

# Install dependencies
npm install

# Run the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser. That's it.

Other commands you might need:
- `npm run build` - builds for production
- `npm run preview` - previews the production build
- `npm run lint` - runs the linter

## What It Does

Two main screens:

**Product Listing Page** - shows products in a grid with filters on the left sidebar. You can filter by category, price range, and brand. Pagination at the bottom lets you navigate through pages.

**Product Detail Page** - click any product to see its full details including description, brand, category, and reviews. There's pagination at the bottom to jump between products.

## Assumptions

I made a few assumptions while building this:

1. **The DummyJSON API is reliable** - I'm assuming it's always available and returns consistent data. In a real app, I'd add retry logic and offline handling.

2. **Price and brand filtering has to be client-side** - The DummyJSON API doesn't support filtering by price or brand, so I fetch products from the API (with category/search applied) and then filter locally for price and brand.

3. **Filters don't persist on refresh** - The filter state lives in React Context, which resets when you reload the page. I could have used localStorage to persist them, but kept it simple for this assessment.

4. **Reviews are hardcoded** - The DummyJSON API doesn't have a reviews endpoint for individual products, so I used static review data.

5. **30 total products for detail pagination** - The detail page pagination assumes there are 30 products total since the API doesn't expose this count directly.

## How I Built It

**Why React Context instead of Redux?**
For this scale, Context is enough. Redux would be overkill and add unnecessary boilerplate. If this grew into a larger app with more complex state, I'd consider Redux or Zustand.

**Why Tailwind instead of CSS Modules?**
Tailwind lets me move faster and keeps styling consistent. For a bigger project with a design system, I might use CSS Modules or styled-components for more control.

**Why separate API calls for category/search vs price/brand?**
The DummyJSON API supports category and server-side search (`/products/search?q=`), so I use those. But it doesn't support price or brand filtering, so those have to be done client-side. When price/brand filters are active, I fetch 50 products and filter locally.

**Custom debounce hook** - Created `useDebounce` to avoid hammering the API on every keystroke while searching. 500ms delay feels natural.

**Component structure** - Reusable components go in `components/common/` (Spinner, ErrorMessage, StarRating). Feature components sit at the component root (ProductCard, FilterSidebar, Pagination). Pages handle layout and data fetching.

## Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Spinner.jsx         # Loading indicator
│   │   ├── ErrorMessage.jsx    # Error display with retry
│   │   └── StarRating.jsx      # Reusable star rating
│   ├── Header.jsx              # Top nav with search
│   ├── FilterSidebar.jsx       # Left filter panel
│   ├── Pagination.jsx          # Page navigation
│   └── ProductCard.jsx         # Product grid card
├── pages/
│   ├── ProductListing.jsx      # Main listing page
│   └── ProductDetail.jsx       # Product detail page
├── hooks/
│   ├── useProducts.js          # Data fetching hooks
│   └── useDebounce.js          # Debounce utility
├── context/
│   └── FilterContext.jsx       # Filter state management
├── services/
│   └── api.js                  # API layer
└── utils/
    └── helpers.js              # Utility functions
```

## If I Had More Time

Honestly, there's a lot I'd improve:

**Better UX**
- Skeleton loading screens instead of spinners - feels faster
- URL sync so filters are shareable and survive page refresh
- Sort options (by price, rating, name)
- Smooth transitions when navigating between pages

**Code Quality**
- Unit tests with Jest and React Testing Library
- E2E tests with Playwright
- TypeScript for better type safety
- Proper error boundaries

**Features**
- Shopping cart with localStorage persistence
- Wishlist/favorites
- Infinite scroll as an alternative to pagination
- Better mobile gestures (swipe to close sidebar)

**Performance**
- Virtual scrolling for large product lists
- Image lazy loading with intersection observer
- Caching API responses to avoid redundant requests

**Polish**
- Keyboard navigation support
- Better accessibility (ARIA labels, focus management)
- Dark mode toggle
- PWA with offline support

## Tech Stack

- React 19
- Vite
- React Router v7
- Tailwind CSS
- Lucide React (icons)

## License

MIT
