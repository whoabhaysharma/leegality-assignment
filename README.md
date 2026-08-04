# ShopHub - E-Commerce Product Listing Application

A React-based e-commerce product listing application built for the Leegality Frontend Engineer Assessment.

## Features

- **Product Listing Page**: Display products in a responsive grid with filtering capabilities
- **Product Detail Page**: View detailed information about a specific product
- **Filtering**: Filter by category, price range, and brand
- **Pagination**: Navigate through products with smart pagination
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **React Router v7** - Client-side routing
- **CSS Modules** - Scoped styling

## Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Button.jsx          # Reusable button component
│   │   ├── Input.jsx           # Reusable input component
│   │   ├── Spinner.jsx         # Loading spinner
│   │   └── ErrorMessage.jsx    # Error display component
│   ├── Header.jsx              # Navigation header
│   ├── FilterSidebar.jsx       # Filter panel
│   ├── Pagination.jsx          # Pagination controls
│   └── ProductCard.jsx         # Product card component
├── pages/
│   ├── ProductListing.jsx      # Product listing page
│   └── ProductDetail.jsx       # Product detail page
├── hooks/
│   └── useProducts.js          # Custom hooks for API calls
├── context/
│   └── FilterContext.jsx       # Filter state management
├── services/
│   └── api.js                  # API service layer
├── utils/
│   └── helpers.js              # Utility functions
├── App.jsx                     # Main app component
└── main.jsx                    # Entry point
```

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd leegality-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## API Endpoints Used

- `GET /products` - Fetch all products
- `GET /products/categories` - Fetch product categories
- `GET /products/category/{category}` - Fetch products by category
- `GET /products/{id}` - Fetch single product details

## Architecture Decisions

### State Management
- Used React Context for filter state to avoid prop drilling
- Custom hooks for data fetching to keep components clean

### Component Structure
- Reusable UI components in `common/` folder
- Feature-specific components at component root
- Pages contain page-level logic and layout

### Styling
- CSS Modules for scoped, maintainable styles
- CSS custom properties for theming
- Mobile-first responsive design

### Error Handling
- Loading states for async operations
- Error boundaries with retry functionality
- Graceful degradation for missing data

## Assumptions

1. **API Reliability**: DummyJSON API is available and returns consistent data
2. **Client-side Filtering**: Price and brand filtering done client-side after fetching products
3. **Category Filtering**: Uses server-side category filtering for better performance
4. **Filter Persistence**: Filters are maintained in context but reset on page refresh (could be enhanced with localStorage)

## Improvements with More Time

1. **URL Sync**: Sync filter state with URL query parameters for shareable links
2. **Debounced Filtering**: Add debounce to price range inputs
3. **Skeleton Loading**: Implement skeleton screens for better UX
4. **Image Lazy Loading**: Add intersection observer for lazy loading images
5. **Search Functionality**: Add search bar with debounced API calls
6. **Sort Options**: Add sorting by price, rating, name
7. **Wishlist**: Add wishlist/favorites functionality
8. **Cart**: Implement shopping cart with local storage persistence
9. **Unit Tests**: Add Jest and React Testing Library tests
10. **E2E Tests**: Add Cypress or Playwright tests
11. **Performance**: Implement virtual scrolling for large product lists
12. **Accessibility**: Add ARIA labels and keyboard navigation
13. **PWA**: Make it a Progressive Web App with offline support

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## License

MIT
