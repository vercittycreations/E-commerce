'use client';

import { useState, useEffect } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import { getAllCategories } from '@/lib/firebase';

export default function FilterSidebar({ filters, onFilterChange, onClose, isMobile }) {
  const [categories, setCategories] = useState([]);
  const [localFilters, setLocalFilters] = useState(filters);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const result = await getAllCategories();
    if (result.success) {
      setCategories(result.data);
    } else {
      setCategories([
        { id: '1', name: 'Electronics', slug: 'electronics' },
        { id: '2', name: 'Fashion', slug: 'fashion' },
        { id: '3', name: 'Home', slug: 'home' },
        { id: '4', name: 'Food', slug: 'food' },
        { id: '5', name: 'Sports', slug: 'sports' },
        { id: '6', name: 'Books', slug: 'books' },
        { id: '7', name: 'Beauty', slug: 'beauty' },
      ]);
    }
  };

  const handleCategoryChange = (category) => {
    const newCategory = localFilters.category === category ? 'all' : category;
    const newFilters = { ...localFilters, category: newCategory };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceChange = (field, value) => {
    const newFilters = { ...localFilters, [field]: value ? parseInt(value) : undefined };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSortChange = (sortBy) => {
    const newFilters = { ...localFilters, sortBy };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      category: 'all',
      minPrice: undefined,
      maxPrice: undefined,
      sortBy: 'newest',
    };
    setLocalFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const content = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b">
        <h3 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
          <SlidersHorizontal size={20} />
          <span>Filters</span>
        </h3>
        {isMobile && (
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Categories */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Categories</h4>
        <div className="space-y-2">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name="category"
              checked={localFilters.category === 'all'}
              onChange={() => handleCategoryChange('all')}
              className="w-4 h-4 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-gray-700">All Categories</span>
          </label>
          {categories.map((category) => (
            <label key={category.id} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={localFilters.category === category.name}
                onChange={() => handleCategoryChange(category.name)}
                className="w-4 h-4 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-gray-700">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Price Range</h4>
        <div className="space-y-3">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Min Price</label>
            <input
              type="number"
              value={localFilters.minPrice || ''}
              onChange={(e) => handlePriceChange('minPrice', e.target.value)}
              placeholder="₹0"
              className="input-field text-sm"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Max Price</label>
            <input
              type="number"
              value={localFilters.maxPrice || ''}
              onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
              placeholder="₹10000"
              className="input-field text-sm"
            />
          </div>
        </div>
      </div>

      {/* Sort By */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Sort By</h4>
        <select
          value={localFilters.sortBy || 'newest'}
          onChange={(e) => handleSortChange(e.target.value)}
          className="input-field text-sm"
        >
          <option value="newest">Newest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>

      {/* Reset Button */}
      <button onClick={handleReset} className="btn-secondary w-full">
        Reset Filters
      </button>
    </div>
  );

  if (isMobile) {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <div className="container-custom py-6">{content}</div>
      </div>
    );
  }

  return <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">{content}</div>;
}