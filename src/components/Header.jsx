import { useState, useEffect } from 'react';
import { Search, ShoppingCart, Clock, User, Menu, X } from 'lucide-react';
import { useFilters } from '../context/FilterContext';

export function Header({ onMenuToggle, isSidebarOpen }) {
  const { filters, updateFilter } = useFilters();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const showCloseIcon = isMobile && isSidebarOpen;

  return (
    <header className="bg-gray-700 px-3 py-2.5 sm:px-4 sm:py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center gap-2 sm:gap-4">
        <button
          onClick={isMobile ? onMenuToggle : undefined}
          className={`text-white p-1.5 rounded-lg transition-colors ${isMobile ? 'hover:bg-white/10 cursor-pointer' : 'cursor-default'}`}
          aria-label={showCloseIcon ? 'Close menu' : 'Open menu'}
        >
          {showCloseIcon ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className="flex-1 max-w-xl mx-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            className="w-full pl-9 pr-3 py-2 sm:pl-10 sm:pr-4 sm:py-2.5 rounded-lg text-sm sm:text-base text-gray-700 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/30"
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
          />
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <button className="text-white p-1.5 sm:p-2 hover:bg-white/10 rounded-lg transition-colors" aria-label="Cart">
            <ShoppingCart size={20} />
          </button>
          <button className="text-white p-1.5 sm:p-2 hover:bg-white/10 rounded-lg transition-colors hidden sm:block" aria-label="Orders">
            <Clock size={20} />
          </button>
          <button className="text-white p-1.5 sm:p-2 hover:bg-white/10 rounded-lg transition-colors" aria-label="Account">
            <User size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
