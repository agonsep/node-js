'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Product } from '@/lib/productModel';
import Link from 'next/link';
import DeleteConfirmationDialog from '@/components/DeleteConfirmationDialog';

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/products/${params.id}`);
        if (!response.ok) {
          throw new Error('Product not found');
        }
        const productData = await response.json();
        setProduct(productData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchProduct();
    }
  }, [params.id]);

  const handleDeleteProduct = async () => {
    if (!product) return;
    
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/products/${product.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete product');
      }

      // Redirect to products list after successful deletion
      router.push('/products');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete product');
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading product details...</div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-red-600">Error: {error}</p>
            <Link href="/products" className="text-indigo-600 hover:text-indigo-900 mt-4 inline-block">
              ← Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/products" className="text-indigo-600 hover:text-indigo-900 mb-4 inline-block">
            ← Back to Products
          </Link>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
              <p className="text-lg text-gray-600 mt-2">Product Details</p>
            </div>
            <div className="flex space-x-3">
              <Link
                href={`/products/${product.id}/edit`}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Edit Product
              </Link>
              <button
                onClick={() => setShowDeleteDialog(true)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Product Information</h2>
          </div>
          
          <div className="px-6 py-6">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <dt className="text-sm font-medium text-gray-500">Cost</dt>
                <dd className="mt-1 text-lg font-semibold text-gray-900">{formatPrice(product.cost)}</dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Currency</dt>
                <dd className="mt-1 text-sm text-gray-900">{product.currency || 'USD'}</dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Rating</dt>
                <dd className="mt-1 text-sm text-gray-900">{product.rating ? `${product.rating} kW` : 'N/A'}</dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Manufacturer</dt>
                <dd className="mt-1 text-sm text-gray-900">{product.manufacturer || 'N/A'}</dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Manufactured In</dt>
                <dd className="mt-1 text-sm text-gray-900">{product.manufactured_in || 'N/A'}</dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Efficiency</dt>
                <dd className="mt-1 text-sm text-gray-900">{product.efficiency ? `${product.efficiency}%` : 'N/A'}</dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Lifetime</dt>
                <dd className="mt-1 text-sm text-gray-900">{product.lifetime ? `${product.lifetime} years` : 'N/A'}</dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Maintenance Cost</dt>
                <dd className="mt-1 text-sm text-gray-900">{product.maintenance_cost ? formatPrice(product.maintenance_cost) : 'N/A'}</dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Footprint</dt>
                <dd className="mt-1 text-sm text-gray-900">{product.footprint || 'N/A'}</dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">NEVI Eligible</dt>
                <dd className="mt-1">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    product.nevi_eligible 
                      ? 'text-green-600 bg-green-100' 
                      : 'text-gray-600 bg-gray-100'
                  }`}>
                    {product.nevi_eligible ? 'Yes' : 'No'}
                  </span>
                </dd>
              </div>

              {product.documents && (
                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500">Documents</dt>
                  <dd className="mt-1 text-sm text-gray-900">{product.documents}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        {/* Delete Confirmation Dialog */}
        <DeleteConfirmationDialog
          isOpen={showDeleteDialog}
          onClose={() => setShowDeleteDialog(false)}
          onConfirm={handleDeleteProduct}
          productName={product.name}
          isDeleting={isDeleting}
        />
      </div>
    </div>
  );
}