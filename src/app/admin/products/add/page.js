'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ProductForm from '@/components/admin/ProductForm';
import { addProduct } from '@/lib/firebase';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (productData) => {
    setLoading(true);

    const result = await addProduct(productData);

    if (result.success) {
      alert('Product added successfully!');
      router.push('/admin/products');
    } else {
      alert('Failed to add product. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="container-custom py-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/admin/products"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Products</span>
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Add New Product</h1>
        <p className="text-gray-600">Fill in the details to create a new product</p>
      </div>

      {/* Form */}
      <div className="max-w-4xl">
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
          <ProductForm onSubmit={handleSubmit} loading={loading} />
        </div>
      </div>
    </div>
  );
}