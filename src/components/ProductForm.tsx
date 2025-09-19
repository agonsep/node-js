'use client';

import React, { useState } from 'react';
import { Product } from '@/lib/productModel';

interface ProductFormProps {
  product?: Product;
  onSubmit: (productData: {
    name: string;
    cost: number;
    currency?: string;
    rating?: string;
    manufacturer?: string;
    manufactured_in?: string;
    efficiency?: string;
    lifetime?: string;
    maintenance_cost?: number;
    footprint?: string;
    nevi_eligible?: boolean;
    documents?: string;
  }) => void;
  onCancel?: () => void;
}

export default function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const [name, setName] = useState(product?.name || '');
  const [cost, setCost] = useState(product?.cost?.toString() || '');
  const [currency, setCurrency] = useState(product?.currency || 'US Dollars');
  const [rating, setRating] = useState(product?.rating || '');
  const [manufacturer, setManufacturer] = useState(product?.manufacturer || '');
  const [manufacturedIn, setManufacturedIn] = useState(product?.manufactured_in || '');
  const [efficiency, setEfficiency] = useState(product?.efficiency || '');
  const [lifetime, setLifetime] = useState(product?.lifetime || '');
  const [maintenanceCost, setMaintenanceCost] = useState(product?.maintenance_cost?.toString() || '');
  const [footprint, setFootprint] = useState(product?.footprint || '');
  const [neviEligible, setNeviEligible] = useState(product?.nevi_eligible || false);
  const [documents, setDocuments] = useState(product?.documents || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !cost) return;

    const costNum = parseFloat(cost);
    const maintenanceCostNum = maintenanceCost ? parseFloat(maintenanceCost) : undefined;

    if (isNaN(costNum) || costNum < 0) {
      alert('Please enter a valid cost');
      return;
    }

    if (maintenanceCostNum !== undefined && (isNaN(maintenanceCostNum) || maintenanceCostNum < 0)) {
      alert('Please enter a valid maintenance cost');
      return;
    }

    setIsSubmitting(true);
    await onSubmit({
      name: name.trim(),
      cost: costNum,
      currency: currency.trim() || undefined,
      rating: rating.trim() || undefined,
      manufacturer: manufacturer.trim() || undefined,
      manufactured_in: manufacturedIn.trim() || undefined,
      efficiency: efficiency.trim() || undefined,
      lifetime: lifetime.trim() || undefined,
      maintenance_cost: maintenanceCostNum,
      footprint: footprint.trim() || undefined,
      nevi_eligible: neviEligible,
      documents: documents.trim() || undefined,
    });
    setIsSubmitting(false);

    if (!product) {
      // Reset form for new product creation
      setName('');
      setCost('');
      setCurrency('US Dollars');
      setRating('');
      setManufacturer('');
      setManufacturedIn('');
      setEfficiency('');
      setLifetime('');
      setMaintenanceCost('');
      setFootprint('');
      setNeviEligible(false);
      setDocuments('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Product Name *
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
          placeholder="Enter product name"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cost" className="block text-sm font-medium text-gray-700">
            Cost ($) *
          </label>
          <input
            type="number"
            id="cost"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            required
            min="0"
            step="0.01"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
            placeholder="0.00"
          />
        </div>

        <div>
          <label htmlFor="currency" className="block text-sm font-medium text-gray-700">
            Currency
          </label>
          <select
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
          >
            <option value="US Dollars">US Dollars</option>
            <option value="Euros">Euros</option>
            <option value="British Pounds">British Pounds</option>
            <option value="Canadian Dollars">Canadian Dollars</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rating" className="block text-sm font-medium text-gray-700">
            Rating
          </label>
          <input
            type="text"
            id="rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
            placeholder="e.g., 180kW"
          />
        </div>

        <div>
          <label htmlFor="manufacturer" className="block text-sm font-medium text-gray-700">
            Manufacturer
          </label>
          <input
            type="text"
            id="manufacturer"
            value={manufacturer}
            onChange={(e) => setManufacturer(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
            placeholder="Enter manufacturer"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="manufactured_in" className="block text-sm font-medium text-gray-700">
            Manufactured In
          </label>
          <input
            type="text"
            id="manufactured_in"
            value={manufacturedIn}
            onChange={(e) => setManufacturedIn(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
            placeholder="Enter country"
          />
        </div>

        <div>
          <label htmlFor="efficiency" className="block text-sm font-medium text-gray-700">
            Efficiency
          </label>
          <input
            type="text"
            id="efficiency"
            value={efficiency}
            onChange={(e) => setEfficiency(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
            placeholder="e.g., 96.2%"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="lifetime" className="block text-sm font-medium text-gray-700">
            Lifetime
          </label>
          <input
            type="text"
            id="lifetime"
            value={lifetime}
            onChange={(e) => setLifetime(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
            placeholder="e.g., 15 years"
          />
        </div>

        <div>
          <label htmlFor="maintenance_cost" className="block text-sm font-medium text-gray-700">
            Maintenance Cost ($)
          </label>
          <input
            type="number"
            id="maintenance_cost"
            value={maintenanceCost}
            onChange={(e) => setMaintenanceCost(e.target.value)}
            min="0"
            step="0.01"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
            placeholder="0.00"
          />
        </div>
      </div>

      <div>
        <label htmlFor="footprint" className="block text-sm font-medium text-gray-700">
          Footprint
        </label>
        <input
          type="text"
          id="footprint"
          value={footprint}
          onChange={(e) => setFootprint(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
          placeholder="Enter footprint details"
        />
      </div>

      <div>
        <label htmlFor="documents" className="block text-sm font-medium text-gray-700">
          Documents
        </label>
        <input
          type="text"
          id="documents"
          value={documents}
          onChange={(e) => setDocuments(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
          placeholder="Document links or names"
        />
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="nevi_eligible"
          checked={neviEligible}
          onChange={(e) => setNeviEligible(e.target.checked)}
          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        />
        <label htmlFor="nevi_eligible" className="ml-2 block text-sm text-gray-700">
          NEVI Eligible
        </label>
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSubmitting || !name.trim() || !cost}
          className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Saving...' : (product ? 'Update Product' : 'Create Product')}
        </button>
        
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex justify-center rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}