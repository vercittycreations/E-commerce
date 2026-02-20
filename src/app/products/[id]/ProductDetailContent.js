'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import CartDrawer from '@/components/customer/CartDrawer';
import ProductGrid from '@/components/customer/ProductGrid';
import { getProduct, getAllProducts } from '@/lib/firebase';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/formatters';
import { ShoppingCart, Minus, Plus, ArrowLeft, Check, Package, Truck, Shield } from 'lucide-react';
import { fadeInPage, animateAddToCart } from '@/lib/gsapAnimations';

export default function ProductDetailContent() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, isInCart, getItemQuantity, openCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const productRef = useRef(null);

  useEffect(() => {
    if (params.id) {
      loadProduct();
    }
  }, [params.id]);

  useEffect(() => {
    if (!loading && product) {
      fadeInPage(productRef.current);
      loadRelatedProducts();
    }
  }, [loading, product]);

  const loadProduct = async () => {
    setLoading(true);
    const result = await getProduct(params.id);
    if (result.success) {
      setProduct(result.data);
    } else {
      router.push('/products');
    }
    setLoading(false);
  };

  const loadRelatedProducts = async () => {
    if (!product) return;
    
    const result = await getAllProducts({ 
      category: product.category, 
      limit: 4 
    });
    
    if (result.success) {
      const filtered = result.data.filter((p) => p.id !== product.id);
      setRelatedProducts(filtered.slice(0, 4));
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon && productRef.current) {
      animateAddToCart(productRef.current, cartIcon);
    }
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    openCart();
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="min-h-screen bg-gray-50">
          <div className="container-custom py-8">
            <div className="animate-pulse">
              <div className="h-8 w-32 bg-gray-200 rounded mb-8" />
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="aspect-square bg-gray-200 rounded-lg" />
                  <div className="grid grid-cols-4 gap-2">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="aspect-square bg-gray-200 rounded-lg" />
                    ))}
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="h-10 bg-gray-200 rounded w-3/4" />
                  <div className="h-6 bg-gray-200 rounded w-1/4" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                  <div className="h-4 bg-gray-200 rounded w-5/6" />
                  <div className="h-12 bg-gray-200 rounded w-full" />
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!product) {
    return null;
  }

  const inCart = isInCart(product.id);
  const cartQuantity = getItemQuantity(product.id);

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main ref={productRef} className="min-h-screen bg-gray-50">
        <div className="container-custom py-8">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back to Products</span>
          </button>

          {/* Product Details */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16">
            {/* Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square bg-white rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {product.featured && (
                  <div className="absolute top-4 left-4 bg-primary-600 text-white text-sm font-bold px-4 py-2 rounded-full">
                    Featured
                  </div>
                )}
              </div>

              {/* Thumbnail Images */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative aspect-square rounded-lg overflow-hidden ${
                        selectedImage === index
                          ? 'ring-2 ring-primary-600'
                          : 'ring-1 ring-gray-200 hover:ring-gray-300'
                      } transition-all`}
                    >
                      <Image
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="100px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Category */}
              <div className="text-sm text-primary-600 font-semibold uppercase tracking-wide">
                {product.category}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-center space-x-4">
                <div className="text-4xl font-bold text-gray-900">
                  {formatPrice(product.price)}
                </div>
                {product.stock < 10 && product.stock > 0 && (
                  <span className="badge-warning">Only {product.stock} left</span>
                )}
                {product.stock === 0 && (
                  <span className="badge-danger">Out of Stock</span>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 text-lg leading-relaxed">
                {product.description}
              </p>

              {/* Quantity Selector */}
              {product.stock > 0 && (
                <div className="space-y-3">
                  <label className="font-semibold text-gray-900">Quantity:</label>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border-2 border-gray-300 rounded-lg">
                      <button
                        onClick={decrementQuantity}
                        className="p-3 hover:bg-gray-100 transition-colors"
                        disabled={quantity === 1}
                      >
                        <Minus size={20} />
                      </button>
                      <span className="px-6 text-lg font-semibold">{quantity}</span>
                      <button
                        onClick={incrementQuantity}
                        className="p-3 hover:bg-gray-100 transition-colors"
                        disabled={quantity >= product.stock}
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                    <span className="text-sm text-gray-600">
                      {product.stock} available
                    </span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 rounded-lg font-semibold text-lg transition-all ${
                    inCart
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-primary-600 text-white hover:bg-primary-700 active:scale-95'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {inCart ? (
                    <>
                      <Check size={24} />
                      <span>In Cart ({cartQuantity})</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={24} />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  className="flex-1 btn-outline px-6 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Buy Now
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Package className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">Quality Product</div>
                    <div className="text-xs text-gray-600">Verified & Tested</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Truck className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">Fast Delivery</div>
                    <div className="text-xs text-gray-600">24-48 Hours</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">Secure Payment</div>
                    <div className="text-xs text-gray-600">100% Protected</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Related Products
              </h2>
              <ProductGrid products={relatedProducts} loading={false} />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}