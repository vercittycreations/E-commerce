'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/customer/Navbar';
import SearchBar from '@/components/customer/SearchBar';
import FilterSidebar from '@/components/customer/FilterSidebar';
import ProductGrid from '@/components/customer/ProductGrid';
import Footer from '@/components/customer/Footer';
import CartDrawer from '@/components/customer/CartDrawer';
import { getAllProducts, searchProducts } from '@/lib/firebase';
import { filterProducts } from '@/utils/formatters';
import { SlidersHorizontal } from 'lucide-react';
import { fadeInPage } from '@/lib/gsapAnimations';

export default function ProductsPageContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    category: categoryParam || 'all',
    minPrice: undefined,
    maxPrice: undefined,
    sortBy: 'newest',
  });

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (categoryParam) {
      setFilters((prev) => ({ ...prev, category: categoryParam }));
    }
  }, [categoryParam]);

  useEffect(() => {
    if (!loading) {
      applyFilters();
    }
  }, [filters, products, loading]);

  useEffect(() => {
    if (!loading) {
      const mainElement = document.querySelector('main');
      if (mainElement) {
        fadeInPage(mainElement);
      }
    }
  }, [loading]);

  const loadProducts = async () => {
    setLoading(true);
    const result = await getAllProducts();
    if (result.success) {
      setProducts(result.data);
    }
    setLoading(false);
  };

  const applyFilters = () => {
    const filtered = filterProducts(products, filters);
    setFilteredProducts(filtered);
  };

  const handleSearch = async (searchTerm) => {
    setFilters((prev) => ({ ...prev, search: searchTerm }));

    if (searchTerm.trim() === '') {
      return;
    }

    setLoading(true);
    const result = await searchProducts(searchTerm);
    if (result.success) {
      setProducts(result.data);
    }
    setLoading(false);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const toggleMobileFilters = () => {
    setShowMobileFilters(!showMobileFilters);
    document.body.style.overflow = !showMobileFilters ? 'hidden' : 'unset';
  };

  const closeMobileFilters = () => {
    setShowMobileFilters(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="min-h-screen bg-gray-50">
        <div className="container-custom py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              All Products
            </h1>
            <p className="text-gray-600">
              Showing {filteredProducts.length} products
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <SearchBar onSearch={handleSearch} initialValue={filters.search} />
          </div>

          {/* Mobile Filter Button */}
          <div className="lg:hidden mb-6">
            <button
              onClick={toggleMobileFilters}
              className="btn-secondary w-full flex items-center justify-center space-x-2"
            >
              <SlidersHorizontal size={20} />
              <span>Filters & Sort</span>
            </button>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block">
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                isMobile={false}
              />
            </div>

            {/* Product Grid */}
            <div className="lg:col-span-3">
              <ProductGrid products={filteredProducts} loading={loading} />
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Filter Overlay */}
      {showMobileFilters && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={closeMobileFilters}
          />
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClose={closeMobileFilters}
            isMobile={true}
          />
        </>
      )}

      <Footer />
    </>
  );
}