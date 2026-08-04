import { useState, useMemo } from 'react';
import { useFilters } from '../context/FilterContext';
import { useProducts, useCategories } from '../hooks/useProducts';
import { getUniqueBrands } from '../utils/helpers';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { FilterSidebar } from '../components/FilterSidebar';
import { Pagination } from '../components/Pagination';
import { Spinner } from '../components/common/Spinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { X } from 'lucide-react';

export function ProductListing() {
  const { filters, currentPage, itemsPerPage, setCurrentPage } = useFilters();
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const skip = (currentPage - 1) * itemsPerPage;
  const hasPriceFilter = filters.minPrice || filters.maxPrice;
  const hasBrandFilter = filters.brands.length > 0;
  const needsClientFilter = hasPriceFilter || hasBrandFilter;

  const {
    products: apiProducts,
    total: apiTotal,
    loading,
    error,
  } = useProducts({
    limit: needsClientFilter ? 50 : itemsPerPage,
    skip: needsClientFilter ? 0 : skip,
    category: filters.category || null,
    search: filters.search || null,
  });

  const { categories } = useCategories();

  const filteredProducts = useMemo(() => {
    if (!needsClientFilter) return apiProducts;

    return apiProducts.filter((product) => {
      if (hasPriceFilter) {
        const price = product.price;
        if (filters.minPrice && price < Number(filters.minPrice)) return false;
        if (filters.maxPrice && price > Number(filters.maxPrice)) return false;
      }
      if (hasBrandFilter && !filters.brands.includes(product.brand)) return false;
      return true;
    });
  }, [apiProducts, filters.minPrice, filters.maxPrice, filters.brands, needsClientFilter, hasPriceFilter, hasBrandFilter]);

  const allBrands = useMemo(() => getUniqueBrands(apiProducts), [apiProducts]);

  const totalPages = needsClientFilter
    ? Math.ceil(filteredProducts.length / itemsPerPage)
    : Math.ceil(apiTotal / itemsPerPage);
  const paginatedProducts = needsClientFilter
    ? filteredProducts.slice(skip, skip + itemsPerPage)
    : filteredProducts;

  const handleMenuToggle = () => {
    setShowMobileFilters(!showMobileFilters);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Header onMenuToggle={handleMenuToggle} isSidebarOpen={showMobileFilters} />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <ErrorMessage message={error} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onMenuToggle={handleMenuToggle} isSidebarOpen={showMobileFilters} />

      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
        <div className="flex items-start gap-4 lg:gap-6">
          <div className="hidden lg:block w-64 flex-shrink-0">
            <FilterSidebar categories={categories} brands={allBrands} />
          </div>

          <main className="flex-1 min-w-0">
            {loading ? (
              <div className="flex justify-center items-center min-h-[300px] sm:min-h-[400px]">
                <Spinner size="large" />
              </div>
            ) : paginatedProducts.length === 0 ? (
              <div className="flex justify-center items-center min-h-[300px] sm:min-h-[400px] text-gray-500 text-base sm:text-lg">
                No products found matching your filters.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </main>
        </div>

        {showMobileFilters && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setShowMobileFilters(false)}>
            <div
              className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-1 hover:bg-gray-100 rounded-lg"
                >
                  <X size={20} className="text-gray-600" />
                </button>
              </div>
              <div className="p-4">
                <FilterSidebar categories={categories} brands={allBrands} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
