'use client';

import { useEffect, useState, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import CartDrawer from '@/components/customer/CartDrawer';
import { getOrder } from '@/lib/firebase';
import { openWhatsApp } from '@/utils/whatsapp';
import { formatPrice, formatDate } from '@/utils/formatters';
import { CheckCircle, Package, Truck, Phone, Home, MessageCircle } from 'lucide-react';
import { fadeInPage } from '@/lib/gsapAnimations';

export default function SuccessPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pageRef = useRef(null);
  
  const orderId = searchParams.get('orderId');
  const orderNumber = searchParams.get('orderNumber');

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) {
      router.push('/');
      return;
    }
    loadOrder();
  }, [orderId, router]);

  useEffect(() => {
    if (!loading) {
      fadeInPage(pageRef.current);
    }
  }, [loading]);

  const loadOrder = async () => {
    setLoading(true);
    const result = await getOrder(orderId);
    if (result.success) {
      setOrder(result.data);
    }
    setLoading(false);
  };

  const handleWhatsAppContact = () => {
    if (order) {
      openWhatsApp(order);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="spinner" />
        </main>
        <Footer />
      </>
    );
  }

  if (!order) {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Order not found</h1>
            <Link href="/" className="btn-primary">
              Go to Home
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main ref={pageRef} className="min-h-screen bg-gray-50">
        <div className="container-custom py-12">
          {/* Success Message */}
          <div className="max-w-3xl mx-auto">
            {/* Success Icon */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
                <CheckCircle className="text-green-600" size={48} />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Order Placed Successfully!
              </h1>
              <p className="text-lg text-gray-600">
                Thank you for your order. We'll contact you shortly.
              </p>
            </div>

            {/* Order Details Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-6">
              <div className="flex items-center justify-between pb-6 border-b mb-6">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Order Number</div>
                  <div className="text-2xl font-bold text-gray-900">{order.orderNumber}</div>
                </div>
                <div className="badge-success text-base px-4 py-2">
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </div>
              </div>

              {/* Customer Info */}
              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <Package className="text-gray-400 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <div className="text-sm text-gray-600">Customer Name</div>
                    <div className="font-semibold text-gray-900">{order.customerName}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="text-gray-400 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <div className="text-sm text-gray-600">Phone Number</div>
                    <div className="font-semibold text-gray-900">{order.phone}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Home className="text-gray-400 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <div className="text-sm text-gray-600">Delivery Address</div>
                    <div className="font-semibold text-gray-900">{order.address}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Truck className="text-gray-400 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <div className="text-sm text-gray-600">Payment Method</div>
                    <div className="font-semibold text-gray-900">{order.paymentMethod}</div>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="border-t pt-6">
                <h3 className="font-bold text-gray-900 mb-4">Order Items</h3>
                <div className="space-y-3">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <div>
                        <div className="font-semibold text-gray-900">{item.name}</div>
                        <div className="text-sm text-gray-600">
                          Qty: {item.quantity} × {formatPrice(item.price)}
                        </div>
                      </div>
                      <div className="font-semibold text-gray-900">
                        {formatPrice(item.quantity * item.price)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="border-t mt-6 pt-6">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total Amount</span>
                  <span className="text-primary-600">{formatPrice(order.totalAmount)}</span>
                </div>
              </div>

              {/* Order Date */}
              <div className="mt-6 text-sm text-gray-600">
                Order placed on: {formatDate(order.createdAt)}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <button
                onClick={handleWhatsAppContact}
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <MessageCircle size={20} />
                <span>Contact via WhatsApp</span>
              </button>
              <Link
                href="/products"
                className="btn-secondary flex items-center justify-center space-x-2"
              >
                <Package size={20} />
                <span>Continue Shopping</span>
              </Link>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
              <h3 className="font-bold text-gray-900 mb-2">What happens next?</h3>
              <p className="text-gray-600 text-sm">
                We'll contact you shortly via phone or WhatsApp to confirm your order. You can also reach out to us directly using the WhatsApp button above.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}