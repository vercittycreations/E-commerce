'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/customer/Navbar';
import Hero from '@/components/customer/Hero';
import CategoryList from '@/components/customer/CategoryList';
import ProductGrid from '@/components/customer/ProductGrid';
import Footer from '@/components/customer/Footer';
import CartDrawer from '@/components/customer/CartDrawer';
import { getAllProducts } from '@/lib/firebase';
import { scrollRevealElements } from '@/lib/gsapAnimations';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  useEffect(() => {
    if (!loading) {
      scrollRevealElements('.scroll-reveal');
    }
  }, [loading]);

  const loadFeaturedProducts = async () => {
    const result = await getAllProducts({ featured: true, limit: 8 });
    if (result.success) {
      setFeaturedProducts(result.data);
    }
    setLoading(false);
  };

  const handleWhatsAppContact = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';
    const message = encodeURIComponent('Hi! I want to know more about your products.');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <>
      <Navbar />
      <CartDrawer />
      
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Categories Section */}
        <CategoryList />

        {/* Featured Products Section */}
        <section className="py-12 md:py-16 scroll-reveal">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  Featured Products
                </h2>
                <p className="text-gray-600">
                  Handpicked items just for you
                </p>
              </div>
              <Link
                href="/products"
                className="hidden md:flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
              >
                <span>View All</span>
                <ArrowRight size={20} />
              </Link>
            </div>

            <ProductGrid products={featuredProducts} loading={loading} />

            <div className="mt-8 text-center md:hidden">
              <Link href="/products" className="btn-primary inline-flex items-center space-x-2">
                <span>View All Products</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 md:py-16 bg-gray-50 scroll-reveal">
          <div className="container-custom">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-primary-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Products</h3>
                <p className="text-gray-600">
                  Handpicked items from trusted brands ensuring top quality
                </p>
              </div>

              {/* Feature 2 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-primary-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Delivery</h3>
                <p className="text-gray-600">
                  Quick delivery right to your doorstep within 24-48 hours
                </p>
              </div>

              {/* Feature 3 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-primary-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Secure Payment</h3>
                <p className="text-gray-600">
                  Multiple payment options with 100% secure transactions
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WhatsApp Contact Section */}
        <section className="py-12 md:py-16 scroll-reveal">
          <div className="container-custom">
            <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
              </div>

              <div className="relative z-10">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="text-green-600" size={40} />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Need Help? Contact Us on WhatsApp
                </h2>
                <p className="text-lg md:text-xl mb-8 opacity-90">
                  Have questions? Our team is ready to assist you instantly
                </p>
                <button
                  onClick={handleWhatsAppContact}
                  className="inline-flex items-center space-x-3 bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
                >
                  <MessageCircle size={24} />
                  <span className="text-lg">Chat on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16 scroll-reveal">
          <div className="container-custom">
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 md:p-12 text-center text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Start Shopping?
              </h2>
              <p className="text-lg md:text-xl mb-8 opacity-90">
                Browse our collection and find exactly what you need
              </p>
              <Link href="/products" className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all">
                <span>Explore Products</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}