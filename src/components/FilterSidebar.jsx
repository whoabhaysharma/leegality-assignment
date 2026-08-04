import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useFilters } from '../context/FilterContext';

export function FilterSidebar({ categories = [], brands = [] }) {
  const { filters, updateFilter, resetFilters, toggleBrand } = useFilters();
  const [categorySearch, setCategorySearch] = useState('');

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(categorySearch.toLowerCase())
  );

  return (
    <aside className="bg-white rounded-lg p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <SlidersHorizontal size={18} className="text-gray-700" />
        <h2 className="text-base font-semibold text-gray-800">Filters</h2>
      </div>

      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-blue-500"
          placeholder="Search..."
          value={categorySearch}
          onChange={(e) => setCategorySearch(e.target.value)}
        />
      </div>

      <div className="mb-5 pb-5 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Categories</h3>
        <div className="flex flex-col gap-2 max-h-48 overflow-y-auto overflow-x-hidden">
          <label className="flex items-center gap-2 cursor-pointer py-0.5">
            <input
              type="checkbox"
              checked={filters.category === ''}
              onChange={() => updateFilter('category', '')}
              className="w-4 h-4 accent-blue-500 cursor-pointer"
            />
            <span className="text-sm text-gray-600 truncate">All Categories</span>
          </label>
          {filteredCategories.map((cat) => (
            <label key={cat.slug} className="flex items-center gap-2 cursor-pointer py-0.5">
              <input
                type="checkbox"
                checked={filters.category === cat.slug}
                onChange={() => updateFilter('category', filters.category === cat.slug ? '' : cat.slug)}
                className="w-4 h-4 accent-blue-500 cursor-pointer"
              />
              <span className="text-sm text-gray-600 truncate">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-5 pb-5 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Price Range</h3>
        <div className="flex gap-3 mb-3">
          <input
            type="number"
            className="w-1/2 px-3 py-2 border border-gray-300 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-blue-500"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => updateFilter('minPrice', e.target.value)}
            min="0"
          />
          <input
            type="number"
            className="w-1/2 px-3 py-2 border border-gray-300 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-blue-500"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => updateFilter('maxPrice', e.target.value)}
            min="0"
          />
        </div>
        <button className="w-full py-2 bg-blue-500 text-white rounded text-sm font-medium hover:bg-blue-600 transition-colors">
          Apply
        </button>
      </div>

      {brands.length > 0 && (
        <div className="mb-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">Brands</h3>
          <div className="flex flex-col gap-2 max-h-44 overflow-y-auto overflow-x-hidden">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer py-0.5">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                  className="w-4 h-4 accent-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-600 truncate">{brand}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={resetFilters}
        className="w-full py-2 bg-transparent text-gray-500 border border-gray-300 rounded text-sm hover:bg-gray-50 hover:text-gray-700 transition-colors"
      >
        Clear All Filters
      </button>
    </aside>
  );
}
