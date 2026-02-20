'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import CartDrawer from '@/components/customer/CartDrawer';
import { useCart } from '@/context/CartContext';
import { addOrder, updateProduct, getProduct } from '@/lib/firebase';
import { formatPrice, validatePhone } from '@/utils/formatters';
import { fadeInPage } from '@/lib/gsapAnimations';
import { CreditCard, Smartphone, Banknote, Package, User, Phone, MapPin } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const pageRef = useRef(null);
  const { cart, getCartTotal, clearCart } = useCart();

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    address: '',
    paymentMethod: 'COD',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (cart.length === 0) {
      router.push('/products');
      return;
    }
    fadeInPage(pageRef.current);
  }, [cart, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const updateProductStock = async (productId, quantityOrdered) => {
    try {
      const productResult = await getProduct(productId);
      if (productResult.success) {
        const product = productResult.data;
        const newStock = Math.max(0, product.stock - quantityOrdered);
        await updateProduct(productId, { stock: newStock });
      }
    } catch (error) {
      console.error('Error updating stock:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        customerName: formData.customerName.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        items: cart.map((item) => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        totalAmount: getCartTotal(),
        paymentMethod: formData.paymentMethod,
      };

      const result = await addOrder(orderData);

      if (result.success) {
        // Update stock for each product
        for (const item of cart) {
          await updateProductStock(item.id, item.quantity);
        }

        clearCart();
        router.push(`/success?orderId=${result.id}&orderNumber=${result.orderNumber}`);
      } else {
        alert('Failed to place order. Please try again.');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const total = getCartTotal();
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    return null;
  }

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main ref={pageRef} className="min-h-screen bg-gray-50">
        <div className="container-custom py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Checkout</h1>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column - Forms */}
              <div className="lg:col-span-2 space-y-6">
                {/* Customer Information */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                    <User size={24} className="text-primary-600" />
                    <span>Customer Information</span>
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={`input-field ${errors.customerName ? 'border-red-500' : ''}`}
                      />
                      {errors.customerName && (
                        <p className="mt-1 text-sm text-red-600">{errors.customerName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="10-digit mobile number"
                          className={`input-field pl-12 ${errors.phone ? 'border-red-500' : ''}`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Delivery Address *
                      </label>
                      <div className="relative">
                        <MapPin size={20} className="absolute left-3 top-3 text-gray-400" />
                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="Enter complete delivery address with landmark"
                          rows="4"
                          className={`input-field pl-12 resize-none ${errors.address ? 'border-red-500' : ''}`}
                        />
                      </div>
                      {errors.address && (
                        <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                    <CreditCard size={24} className="text-primary-600" />
                    <span>Payment Method</span>
                  </h2>

                  <div className="space-y-3">
                    {/* COD */}
                    <label className="flex items-center space-x-4 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="COD"
                        checked={formData.paymentMethod === 'COD'}
                        onChange={handleChange}
                        className="w-5 h-5 text-primary-600 focus:ring-primary-500"
                      />
                      <Banknote className="text-gray-600" size={24} />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">Cash on Delivery</div>
                        <div className="text-sm text-gray-600">Pay when you receive</div>
                      </div>
                    </label>

                    {/* UPI */}
                    <label className="flex items-center space-x-4 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="UPI"
                        checked={formData.paymentMethod === 'UPI'}
                        onChange={handleChange}
                        className="w-5 h-5 text-primary-600 focus:ring-primary-500"
                      />
                      <Smartphone className="text-gray-600" size={24} />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">UPI Payment</div>
                        <div className="text-sm text-gray-600">Google Pay, PhonePe, Paytm</div>
                      </div>
                    </label>

                    {/* Online */}
                    <label className="flex items-center space-x-4 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="Online"
                        checked={formData.paymentMethod === 'Online'}
                        onChange={handleChange}
                        className="w-5 h-5 text-primary-600 focus:ring-primary-500"
                      />
                      <CreditCard className="text-gray-600" size={24} />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">Online Payment</div>
                        <div className="text-sm text-gray-600">Credit/Debit Card, Net Banking</div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Right Column - Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                    <Package size={24} className="text-primary-600" />
                    <span>Order Summary</span>
                  </h2>

                  {/* Order Items */}
                  <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                    {cart.map((item) => (
                      <div key={item.id} className="flex space-x-3">
                        <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-gray-900 line-clamp-2">
                            {item.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {item.quantity} × {formatPrice(item.price)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pricing */}
                  <div className="space-y-3 border-t pt-4">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal ({itemCount} items)</span>
                      <span className="font-semibold">{formatPrice(total)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Delivery Fee</span>
                      <span className="font-semibold text-green-600">FREE</span>
                    </div>
                    <div className="border-t pt-3">
                      <div className="flex justify-between text-xl font-bold">
                        <span>Total</span>
                        <span className="text-primary-600">{formatPrice(total)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Place Order Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full mt-6"
                  >
                    {loading ? 'Placing Order...' : 'Place Order'}
                  </button>

                  <p className="text-xs text-gray-500 text-center mt-4">
                    By placing this order, you agree to our terms and conditions
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}