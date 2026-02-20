'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { formatPrice } from '@/utils/formatters';
import { openCartDrawer, closeCartDrawer } from '@/lib/gsapAnimations';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
    getCartTotal,
  } = useCart();

  const drawerRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (isCartOpen) {
      openCartDrawer(drawerRef.current, overlayRef.current);
    } else if (drawerRef.current && overlayRef.current) {
      closeCartDrawer(drawerRef.current, overlayRef.current);
    }
  }, [isCartOpen]);

  const handleClose = () => {
    closeCart();
  };

  const handleRemove = (productId) => {
    removeFromCart(productId);
  };

  const handleIncrement = (productId) => {
    incrementQuantity(productId);
  };

  const handleDecrement = (productId) => {
    const item = cart.find((item) => item.id === productId);
    if (item && item.quantity === 1) {
      removeFromCart(productId);
    } else {
      decrementQuantity(productId);
    }
  };

  const total = getCartTotal();

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="cart-overlay hidden"
        onClick={handleClose}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="fixed top-0 right-0 bottom-0 w-full sm:w-96 bg-white shadow-2xl z-50 hidden flex-col"
        style={{ transform: 'translateX(100%)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center space-x-2">
            <ShoppingBag size={24} />
            <span>Your Cart ({cart.length})</span>
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag size={48} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Your cart is empty</h3>
              <p className="text-gray-600 mb-6">Add some products to get started!</p>
              <Link href="/products" onClick={handleClose} className="btn-primary">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex space-x-4 bg-gray-50 rounded-lg p-3 md:p-4">
                  {/* Product Image */}
                  <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-white">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 text-sm md:text-base mb-1 line-clamp-2">
                      {item.name}
                    </h4>
                    <p className="text-primary-600 font-bold text-base md:text-lg mb-2">
                      {formatPrice(item.price)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() => handleDecrement(item.id)}
                          className="p-1.5 hover:bg-gray-100 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => handleIncrement(item.id)}
                          className="p-1.5 hover:bg-gray-100 transition-colors"
                          aria-label="Increase quantity"
                          disabled={item.quantity >= item.stock}
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <button
                        onClick={() => handleRemove(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        aria-label="Remove from cart"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t p-4 md:p-6 bg-white">
            {/* Total */}
            <div className="flex items-center justify-between text-lg md:text-xl font-bold mb-4">
              <span>Total:</span>
              <span className="text-primary-600">{formatPrice(total)}</span>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3">
              <Link
                href="/checkout"
                onClick={handleClose}
                className="btn-primary w-full text-center py-3"
              >
                Proceed to Checkout
              </Link>

              <Link
                href="/products"
                onClick={handleClose}
                className="btn-secondary w-full text-center py-3"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}