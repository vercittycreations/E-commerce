'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { animateHero } from '@/lib/gsapAnimations';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    animateHero(heroRef.current);
  }, []);

  return (
    <section ref={heroRef} className="relative bg-gradient-to-br from-primary-50 via-orange-50 to-yellow-50 overflow-hidden">
      <div className="container-custom py-12 md:py-20 lg:py-24">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            <h1 className="hero-title text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Shop Quality Products from Your
              <span className="text-primary-600"> Local Store</span>
            </h1>
            
            <p className="hero-subtitle text-lg md:text-xl text-gray-600 leading-relaxed">
              Discover amazing deals on everyday essentials. Fast delivery, easy returns, and unbeatable prices right at your doorstep.
            </p>

            <div className="hero-cta flex flex-col sm:flex-row gap-4">
              <Link href="/products" className="btn-primary inline-flex items-center justify-center space-x-2">
                <ShoppingBag size={20} />
                <span>Shop Now</span>
                <ArrowRight size={20} />
              </Link>
              <Link href="/products" className="btn-outline inline-flex items-center justify-center space-x-2">
                <span>Browse Categories</span>
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 md:pt-8">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary-600">500+</div>
                <div className="text-sm text-gray-600 mt-1">Products</div>
              </div>
              <div className="text-center border-l border-r border-gray-300">
                <div className="text-2xl md:text-3xl font-bold text-primary-600">1000+</div>
                <div className="text-sm text-gray-600 mt-1">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary-600">Fast</div>
                <div className="text-sm text-gray-600 mt-1">Delivery</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="hero-image relative">
            <div className="relative aspect-square md:aspect-auto md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400/20 to-primary-600/20" />
              <img
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80"
                alt="Shopping"
                className="w-full h-full object-cover"
              />
              
              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white rounded-xl shadow-xl p-4 backdrop-blur-sm bg-opacity-95">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <ShoppingBag className="text-green-600" size={24} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Limited Time Offer</div>
                    <div className="text-xs text-gray-600">Get up to 30% off on selected items</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-200 rounded-full blur-3xl opacity-50" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-yellow-200 rounded-full blur-3xl opacity-50" />
          </div>
        </div>
      </div>

      {/* Wave Shape */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="rgb(249 250 251)"
          />
        </svg>
      </div>
    </section>
  );
}