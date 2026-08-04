import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FilterProvider } from './context/FilterContext';
import { Header } from './components/Header';
import { ProductListing } from './pages/ProductListing';
import { ProductDetail } from './pages/ProductDetail';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  return (
    <BrowserRouter>
      <FilterProvider>
        <div className="min-h-screen bg-gray-100">
          <Header onMenuToggle={handleMenuToggle} isSidebarOpen={isSidebarOpen} />
          <Routes>
            <Route path="/" element={<ProductListing isSidebarOpen={isSidebarOpen} onSidebarClose={handleSidebarClose} />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </div>
      </FilterProvider>
    </BrowserRouter>
  );
}

export default App;
