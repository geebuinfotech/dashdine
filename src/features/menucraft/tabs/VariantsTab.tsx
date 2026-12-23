import React, { useState } from 'react';
import { Plus, Sliders, Edit, Trash2, Copy } from 'lucide-react';

interface Variant {
  id: string;
  baseItem: string;
  variantName: string;
  attributes: {
    size?: string;
    flavor?: string;
    temperature?: string;
  };
  price: number;
  sku: string;
  stock: number;
  status: 'active' | 'out-of-stock' | 'draft';
}

export default function VariantsTab() {
  const [variants] = useState<Variant[]>([
    {
      id: '1',
      baseItem: 'Coffee',
      variantName: 'Small Hot Latte',
      attributes: { size: 'Small', flavor: 'Latte', temperature: 'Hot' },
      price: 12.00,
      sku: 'COF-LAT-SM-HOT',
      stock: 150,
      status: 'active'
    },
    {
      id: '2',
      baseItem: 'Coffee',
      variantName: 'Large Iced Cappuccino',
      attributes: { size: 'Large', flavor: 'Cappuccino', temperature: 'Iced' },
      price: 18.00,
      sku: 'COF-CAP-LG-ICE',
      stock: 85,
      status: 'active'
    },
    {
      id: '3',
      baseItem: 'Pizza',
      variantName: 'Medium Margherita',
      attributes: { size: 'Medium' },
      price: 45.00,
      sku: 'PIZ-MAR-MD',
      stock: 0,
      status: 'out-of-stock'
    },
    {
      id: '4',
      baseItem: 'Pizza',
      variantName: 'Large Pepperoni',
      attributes: { size: 'Large' },
      price: 65.00,
      sku: 'PIZ-PEP-LG',
      stock: 45,
      status: 'active'
    },
    {
      id: '5',
      baseItem: 'Burger',
      variantName: 'Classic Beef Burger',
      attributes: { size: 'Regular' },
      price: 35.00,
      sku: 'BUR-CLB-RG',
      stock: 120,
      status: 'active'
    },
  ]);

  const groupedVariants = variants.reduce((acc, variant) => {
    if (!acc[variant.baseItem]) {
      acc[variant.baseItem] = [];
    }
    acc[variant.baseItem].push(variant);
    return acc;
  }, {} as Record<string, Variant[]>);

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
      <div className="mb-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div>
          <h2 className="text-xl text-dd-text">Variants</h2>
          <p className="text-sm text-dd-muted mt-1">Manage size, flavor, and other product variations</p>
        </div>
        <button className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors flex items-center gap-2 whitespace-nowrap">
          <Plus className="w-4 h-4" />
          Add Variant
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Variants</span>
            <Sliders className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-xl sm:text-2xl text-blue-700 font-bold">{variants.length}</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Active</span>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          </div>
          <p className="text-xl sm:text-2xl text-green-700 font-bold">
            {variants.filter(v => v.status === 'active').length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-red-50 to-rose-50 p-4 rounded-xl border border-red-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Out of Stock</span>
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          </div>
          <p className="text-xl sm:text-2xl text-red-700 font-bold">
            {variants.filter(v => v.status === 'out-of-stock').length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-xl border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Base Items</span>
            <Copy className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-xl sm:text-2xl text-purple-700 font-bold">
            {Object.keys(groupedVariants).length}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedVariants).map(([baseItem, itemVariants]) => (
          <div key={baseItem} className="bg-white rounded-xl border border-dd-border overflow-hidden">
            <div className="bg-gray-50 px-5 py-3 border-b border-dd-border">
              <div className="flex items-center justify-between">
                <h3 className="text-dd-text font-semibold">{baseItem}</h3>
                <span className="text-xs text-dd-muted">{itemVariants.length} variants</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[805px]">
                <thead className="bg-gray-50 border-b border-dd-border">
                  <tr>
                    <th className="text-left px-5 py-3 text-xs text-dd-muted">Variant Name</th>
                    <th className="text-left px-5 py-3 text-xs text-dd-muted">Attributes</th>
                    <th className="text-left px-5 py-3 text-xs text-dd-muted">SKU</th>
                    <th className="text-right px-5 py-3 text-xs text-dd-muted">Price</th>
                    <th className="text-right px-5 py-3 text-xs text-dd-muted">Stock</th>
                    <th className="text-center px-5 py-3 text-xs text-dd-muted">Status</th>
                    <th className="text-right px-5 py-3 text-xs text-dd-muted">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {itemVariants.map((variant) => (
                    <tr key={variant.id} className="border-t border-dd-border hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 text-sm text-dd-text font-medium">{variant.variantName}</td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1">
                          {Object.entries(variant.attributes).map(([key, value]) => (
                            <span key={key} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs whitespace-nowrap">
                              {value}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-dd-muted font-mono">{variant.sku}</td>
                      <td className="px-5 py-4 text-sm text-right text-dd-text font-semibold">
                        AED {variant.price.toFixed(2)}
                      </td>
                      <td className="px-5 py-4 text-sm text-right">
                        <span className={`${
                          variant.stock === 0 ? 'text-dd-danger' : 
                          variant.stock < 50 ? 'text-dd-warning' : 
                          'text-dd-success'
                        }`}>
                          {variant.stock}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className={`whitespace-nowrap px-2 py-1 rounded text-xs ${
                          variant.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : variant.status === 'out-of-stock'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {variant.status === 'active' && 'Active'}
                          {variant.status === 'out-of-stock' && 'Out of Stock'}
                          {variant.status === 'draft' && 'Draft'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                            <Edit className="w-4 h-4 text-dd-muted" />
                          </button>
                          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                            <Copy className="w-4 h-4 text-dd-muted" />
                          </button>
                          <button className="p-1.5 hover:bg-red-50 rounded transition-colors">
                            <Trash2 className="w-4 h-4 text-dd-danger" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {variants.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-dd-border">
          <Sliders className="w-16 h-16 text-dd-muted mx-auto mb-4 opacity-30" />
          <h3 className="text-lg text-dd-text mb-2">No Variants</h3>
          <p className="text-sm text-dd-muted mb-6">Create size, flavor, or other variations for your items</p>
          <button className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors whitespace-nowrap">
            Create Your First Variant
          </button>
        </div>
      )}
    </div>
  );
}
