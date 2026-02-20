'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { ShoppingCart, Eye } from 'lucide-react';
import { formatPrice } from '@/utils/formatters';
import { animateProductCard, animateAddToCart } from '@/lib/gsapAnimations';

export default function ProductCard({ product }) {
  const cardRef = useRef(null);
  const { addToCart, isInCart } = useCart();

  useEffect(() => {
    if (cardRef.current) {
      animateProductCard(cardRef.current);
    }
  }, []);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCart(product);
    
    // Find cart icon
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon && cardRef.current) {
      animateAddToCart(cardRef.current, cartIcon);
    }
  };

  const inCart = isInCart(product.id);

  return (
    <Link href={`/products/${product.id}`}>
      <div
        ref={cardRef}
        className="card overflow-hidden cursor-pointer group h-full flex flex-col"
      >
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="product-image object-cover transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          
          {/* Featured Badge */}
          {product.featured && (
            <div className="absolute top-3 left-3 bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              Featured
            </div>
          )}

          {/* Stock Badge */}
          {product.stock < 10 && product.stock > 0 && (
            <div className="absolute top-3 right-3 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              Only {product.stock} left
            </div>
          )}

          {product.stock === 0 && (
            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              Out of Stock
            </div>
          )}

          {/* Quick Actions Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex items-center space-x-2">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="bg-white text-gray-900 p-3 rounded-full hover:bg-primary-600 hover:text-white transition-all transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Add to cart"
              >
                <ShoppingCart size={20} />
              </button>
              <div className="bg-white text-gray-900 p-3 rounded-full hover:bg-primary-600 hover:text-white transition-all transform hover:scale-110">
                <Eye size={20} />
              </div>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 flex-1 flex flex-col">
          <div className="text-xs text-primary-600 font-semibold uppercase tracking-wide mb-2">
            {product.category}
          </div>
          
          <h3 className="font-semibold text-gray-900 text-base md:text-lg mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
          
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-1">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </div>
            
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                inCart
                  ? 'bg-green-100 text-green-700 hover:bg-green-200'
                  : 'bg-primary-600 text-white hover:bg-primary-700 active:scale-95'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {product.stock === 0 ? 'Out of Stock' : inCart ? 'In Cart' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}