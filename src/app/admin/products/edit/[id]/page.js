'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProductForm from '@/components/admin/ProductForm';
import { getProduct, updateProduct } from '@/lib/firebase';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      loadProduct();
    }
  }, [params.id]);

  const loadProduct = async () => {
    setFetchLoading(true);
    const result = await getProduct(params.id);

    if (result.success) {
      setProduct(result.data);
    } else {
      alert('Product not found');
      router.push('/admin/products');
    }

    setFetchLoading(false);
  };

  const handleSubmit = async (productData) => {
    setLoading(true);

    const result = await updateProduct(params.id, productData);

    if (result.success) {
      alert('Product updated successfully!');
      router.push('/admin/products');
    } else {
      alert('Failed to update product. Please try again.');
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="container-custom py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4" />
          <div className="max-w-4xl">
            <div className="bg-white rounded-xl shadow-sm p-8 space-y-6">
              <div className="h-10 bg-gray-200 rounded" />
              <div className="h-32 bg-gray-200 rounded" />
              <div className="grid md:grid-cols-2 gap-6">
                <div className="h-10 bg-gray-200 rounded" />
                <div className="h-10 bg-gray-200 rounded" />
              </div>
              <div className="h-10 bg-gray-200 rounded" />
              <div className="h-32 bg-gray-200 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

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
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Edit Product</h1>
        <p className="text-gray-600">Update product details</p>
      </div>

      {/* Form */}
      <div className="max-w-4xl">
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
          <ProductForm initialData={product} onSubmit={handleSubmit} loading={loading} />
        </div>
      </div>
    </div>
  );
}