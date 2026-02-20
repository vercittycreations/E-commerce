'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getAllCategories } from '@/lib/firebase';
import { animateCategoryScroll } from '@/lib/gsapAnimations';
import { Smartphone, Shirt, Home as HomeIcon, Utensils, Dumbbell, Book, Tv, Sparkles } from 'lucide-react';

const iconMap = {
  Electronics: Smartphone,
  Fashion: Shirt,
  Home: HomeIcon,
  Food: Utensils,
  Sports: Dumbbell,
  Books: Book,
  Entertainment: Tv,
  Beauty: Sparkles,
};

export default function CategoryList() {
  const containerRef = useRef(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (categories.length > 0 && containerRef.current) {
      animateCategoryScroll(containerRef.current);
    }
  }, [categories]);

  const loadCategories = async () => {
    const result = await getAllCategories();
    if (result.success) {
      setCategories(result.data);
    } else {
      // Fallback categories if none in database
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
    setLoading(false);
  };

  if (loading) {
    return (
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Shop by Category</h2>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-24 md:w-32 h-24 md:h-32 bg-gray-200 rounded-xl animate-pulse"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 md:py-12 bg-gray-50">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Shop by Category</h2>
          <Link
            href="/products"
            className="text-primary-600 hover:text-primary-700 font-semibold text-sm md:text-base transition-colors"
          >
            View All →
          </Link>
        </div>

        <div
          ref={containerRef}
          className="flex gap-4 md:gap-6 overflow-x-auto hide-scrollbar pb-4"
        >
          {categories.map((category) => {
            const Icon = iconMap[category.name] || Sparkles;
            return (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="category-item flex-shrink-0 group"
              >
                <div className="w-24 md:w-32 text-center">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-xl shadow-sm group-hover:shadow-xl transition-all duration-300 flex items-center justify-center mb-3 group-hover:scale-105 group-hover:bg-primary-50">
                    <Icon className="text-primary-600 group-hover:text-primary-700 transition-colors" size={36} />
                  </div>
                  <p className="font-semibold text-gray-900 text-sm md:text-base group-hover:text-primary-600 transition-colors">
                    {category.name}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}