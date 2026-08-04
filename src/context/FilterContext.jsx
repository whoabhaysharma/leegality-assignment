import { createContext, useContext, useState, useCallback } from 'react';

const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    brands: [],
    search: '',
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      category: '',
      minPrice: '',
      maxPrice: '',
      brands: [],
      search: '',
    });
    setCurrentPage(1);
  }, []);

  const toggleBrand = useCallback((brand) => {
    setFilters((prev) => {
      const brands = prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand];
      return { ...prev, brands };
    });
    setCurrentPage(1);
  }, []);

  const value = {
    filters,
    currentPage,
    itemsPerPage,
    updateFilter,
    resetFilters,
    toggleBrand,
    setCurrentPage,
  };

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
}
