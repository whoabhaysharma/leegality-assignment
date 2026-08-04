import { Search, ShoppingCart, Clock, User, Menu } from 'lucide-react';
import { useFilters } from '../context/FilterContext';

export function Header() {
  const { filters, updateFilter } = useFilters();

  return (
    <header className="bg-gray-700 px-4 py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        <button className="text-white p-1 hover:bg-white/10 rounded-lg transition-colors" aria-label="Menu">
          <Menu size={24} />
        </button>

        <div className="flex-1 max-w-xl mx-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2.5 rounded-lg text-gray-700 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/30"
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <button className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors" aria-label="Cart">
            <ShoppingCart size={22} />
          </button>
          <button className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors" aria-label="Orders">
            <Clock size={22} />
          </button>
          <button className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors" aria-label="Account">
            <User size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
