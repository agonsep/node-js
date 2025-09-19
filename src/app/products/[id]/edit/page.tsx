'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Product } from '@/lib/productModel';
import Link from 'next/link';

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    cost: '',
    currency: 'USD',
    rating: '',
    manufacturer: '',
    manufactured_in: '',
    efficiency: '',
    lifetime: '',
    maintenance_cost: '',
    footprint: '',
    nevi_eligible: false,
    documents: ''
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/products/${params.id}`);
        if (!response.ok) {
          throw new Error('Product not found');
        }
        const productData = await response.json();
        setProduct(productData);
        
        // Populate form with product data
        setFormData({
          name: productData.name || '',
          cost: productData.cost?.toString() || '',
          currency: productData.currency || 'USD',
          rating: productData.rating?.toString() || '',
          manufacturer: productData.manufacturer || '',
          manufactured_in: productData.manufactured_in || '',
          efficiency: productData.efficiency?.toString() || '',
          lifetime: productData.lifetime?.toString() || '',
          maintenance_cost: productData.maintenance_cost?.toString() || '',
          footprint: productData.footprint || '',
          nevi_eligible: productData.nevi_eligible || false,
          documents: productData.documents || ''
        });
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setFormData(prev => ({
        ...prev,
        [name]: target.checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const response = await fetch(`/api/products/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          cost: parseFloat(formData.cost) || 0,
          currency: formData.currency,
          rating: parseFloat(formData.rating) || null,
          manufacturer: formData.manufacturer || null,
          manufactured_in: formData.manufactured_in || null,
          efficiency: parseFloat(formData.efficiency) || null,
          lifetime: parseInt(formData.lifetime) || null,
          maintenance_cost: parseFloat(formData.maintenance_cost) || null,
          footprint: formData.footprint || null,
          nevi_eligible: formData.nevi_eligible,
          documents: formData.documents || null,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update product');
      }

      router.push(`/products/${params.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update product');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading product...</div>
        </div>
      </div>
    );
  }

  if (error && !product) {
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
          <Link href={`/products/${params.id}`} className="text-indigo-600 hover:text-indigo-900 mb-4 inline-block">
            ← Back to Product Details
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Edit Product</h1>
          <p className="text-lg text-gray-600 mt-2">{product?.name}</p>
        </div>

        {/* Edit Form */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Product Information</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="px-6 py-6">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600">{error}</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Product Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="cost" className="block text-sm font-medium text-gray-700">
                  Cost *
                </label>
                <input
                  type="number"
                  id="cost"
                  name="cost"
                  required
                  step="0.01"
                  value={formData.cost}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="currency" className="block text-sm font-medium text-gray-700">
                  Currency
                </label>
                <select
                  id="currency"
                  name="currency"
                  value={formData.currency}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                >
                  <option value="USD">US Dollars</option>
                  <option value="EUR">Euros</option>
                  <option value="GBP">British Pounds</option>
                  <option value="CAD">Canadian Dollars</option>
                </select>
              </div>

              <div>
                <label htmlFor="rating" className="block text-sm font-medium text-gray-700">
                  Rating (kW)
                </label>
                <input
                  type="number"
                  id="rating"
                  name="rating"
                  step="0.1"
                  value={formData.rating}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="manufacturer" className="block text-sm font-medium text-gray-700">
                  Manufacturer
                </label>
                <input
                  type="text"
                  id="manufacturer"
                  name="manufacturer"
                  value={formData.manufacturer}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="manufactured_in" className="block text-sm font-medium text-gray-700">
                  Manufactured In
                </label>
                <input
                  type="text"
                  id="manufactured_in"
                  name="manufactured_in"
                  value={formData.manufactured_in}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="efficiency" className="block text-sm font-medium text-gray-700">
                  Efficiency (%)
                </label>
                <input
                  type="number"
                  id="efficiency"
                  name="efficiency"
                  step="0.1"
                  min="0"
                  max="100"
                  value={formData.efficiency}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="lifetime" className="block text-sm font-medium text-gray-700">
                  Lifetime (years)
                </label>
                <input
                  type="number"
                  id="lifetime"
                  name="lifetime"
                  value={formData.lifetime}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="maintenance_cost" className="block text-sm font-medium text-gray-700">
                  Maintenance Cost
                </label>
                <input
                  type="number"
                  id="maintenance_cost"
                  name="maintenance_cost"
                  step="0.01"
                  value={formData.maintenance_cost}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="footprint" className="block text-sm font-medium text-gray-700">
                  Footprint
                </label>
                <input
                  type="text"
                  id="footprint"
                  name="footprint"
                  value={formData.footprint}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="nevi_eligible"
                    name="nevi_eligible"
                    checked={formData.nevi_eligible}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <label htmlFor="nevi_eligible" className="ml-2 block text-sm text-gray-900">
                    NEVI Eligible
                  </label>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="documents" className="block text-sm font-medium text-gray-700">
                  Documents
                </label>
                <textarea
                  id="documents"
                  name="documents"
                  rows={3}
                  value={formData.documents}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="mt-8 flex justify-end space-x-4">
              <Link
                href={`/products/${params.id}`}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}