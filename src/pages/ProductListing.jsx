import { useState, useEffect } from 'react';
import { useFilters } from '../context/FilterContext';
import { useProducts, useCategories } from '../hooks/useProducts';
import { filterProducts, getUniqueBrands } from '../utils/helpers';
import { ProductCard } from '../components/ProductCard';
import { FilterSidebar } from '../components/FilterSidebar';
import { Pagination } from '../components/Pagination';
import { Spinner } from '../components/common/Spinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { SlidersHorizontal } from 'lucide-react';

export function ProductListing() {
  const { filters, currentPage, itemsPerPage, setCurrentPage } = useFilters();
  const [allProducts, setAllProducts] = useState([]);
  const [allBrands, setAllBrands] = useState([]);
  const [showFilters, setShowFilters] = useState(true);

  const skip = (currentPage - 1) * itemsPerPage;

  const {
    products: fetchedProducts,
    loading,
    error,
  } = useProducts({
    limit: 100,
    skip: 0,
    category: filters.category || null,
    search: filters.search || null,
  });

  const { categories } = useCategories();

  useEffect(() => {
    if (fetchedProducts.length > 0) {
      setAllProducts(fetchedProducts);
      setAllBrands(getUniqueBrands(fetchedProducts));
    }
  }, [fetchedProducts]);

  const filteredProducts = filterProducts(allProducts, {
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    brands: filters.brands,
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(skip, skip + itemsPerPage);

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <ErrorMessage message={error} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden flex items-center gap-2 px-3 py-2 bg-white rounded-lg shadow-sm text-sm text-gray-700 hover:bg-gray-50"
        >
          <SlidersHorizontal size={18} />
          Filters
        </button>
      </div>

      <div className="flex items-start gap-6">
        {showFilters && (
          <div className="w-64 flex-shrink-0 hidden lg:block overflow-hidden">
            <FilterSidebar categories={categories} brands={allBrands} />
          </div>
        )}

        <main className="flex-1 min-w-0">
          {loading ? (
            <div className="flex justify-center items-center min-h-[400px]">
              <Spinner size="large" />
            </div>
          ) : paginatedProducts.length === 0 ? (
            <div className="flex justify-center items-center min-h-[400px] text-gray-500 text-lg">
              No products found matching your filters.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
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

      {showFilters && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setShowFilters(false)}>
          <div
            className="absolute left-0 top-0 bottom-0 w-80 bg-white overflow-y-auto p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <FilterSidebar categories={categories} brands={allBrands} />
          </div>
        </div>
      )}
    </div>
  );
}
