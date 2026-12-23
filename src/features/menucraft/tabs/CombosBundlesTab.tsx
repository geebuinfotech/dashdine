import React, { useState } from 'react';
import { Plus, Package, Edit, Trash2, Tag } from 'lucide-react';

interface Combo {
  id: string;
  name: string;
  type: 'combo' | 'bundle';
  price: number;
  savings: number;
  items: string[];
  status: 'active' | 'draft';
}

export default function CombosBundlesTab() {
  const [combos] = useState<Combo[]>([
    {
      id: '1',
      name: 'Family Meal Deal',
      type: 'combo',
      price: 89.99,
      savings: 25.01,
      items: ['2x Chicken Biryani', '2x Naan', '1x Raita', '4x Soft Drinks'],
      status: 'active'
    },
    {
      id: '2',
      name: 'Lunch Special',
      type: 'combo',
      price: 35.00,
      savings: 10.00,
      items: ['1x Main Course', '1x Side', '1x Beverage'],
      status: 'active'
    },
    {
      id: '3',
      name: 'Pizza Party Bundle',
      type: 'bundle',
      price: 125.00,
      savings: 30.00,
      items: ['3x Large Pizza', '1x Garlic Bread', '2L Soft Drink'],
      status: 'active'
    },
    {
      id: '4',
      name: 'Breakfast Combo',
      type: 'combo',
      price: 25.00,
      savings: 8.00,
      items: ['1x Eggs', '1x Toast', '1x Coffee', '1x Juice'],
      status: 'draft'
    },
  ]);

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
      <div className="mb-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div>
          <h2 className="text-xl text-dd-text">Combos & Bundles</h2>
          <p className="text-sm text-dd-muted mt-1">Create value meal combinations and bundled offers</p>
        </div>
        <div className="flex items-center gap-2 max-2xl:flex-wrap">
          <button className="px-4 py-2 bg-white border border-dd-border text-dd-text rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Package className="w-4 h-4" />
            New Bundle
          </button>
          <button className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Plus className="w-4 h-4" />
            New Combo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {combos.map((combo) => (
          <div key={combo.id} className="bg-white rounded-xl border border-dd-border overflow-hidden hover:shadow-lg transition-all">
            <div className="p-5">
              <div className="flex items-start justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg text-dd-text font-semibold">{combo.name}</h3>
                    <span className={`whitespace-nowrap px-2 py-0.5 rounded text-xs ${
                      combo.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {combo.status}
                    </span>
                  </div>
                  <span className={`whitespace-nowrap inline-block px-2 py-1 rounded text-xs ${
                    combo.type === 'combo'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-purple-100 text-purple-700'
                  }`}>
                    {combo.type === 'combo' ? 'Combo' : 'Bundle'}
                  </span>
                </div>
                <div className="flex items-center gap-1 max-2xl:flex-wrap">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Edit className="w-4 h-4 text-dd-muted" />
                  </button>
                  <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-dd-danger" />
                  </button>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-xl sm:text-2xl text-dd-text font-bold">AED {combo.price.toFixed(2)}</span>
                  <span className="text-sm text-dd-muted line-through">
                    AED {(combo.price + combo.savings).toFixed(2)}
                  </span>
                </div>
                <div className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 rounded-lg text-xs">
                  <Tag className="w-3 h-3" />
                  Save AED {combo.savings.toFixed(2)} ({((combo.savings / (combo.price + combo.savings)) * 100).toFixed(0)}%)
                </div>
              </div>

              <div className="border-t border-dd-border pt-4">
                <h4 className="text-xs text-dd-muted mb-2">Includes:</h4>
                <ul className="space-y-1">
                  {combo.items.map((item, idx) => (
                    <li key={idx} className="text-sm text-dd-text flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-dd-saffron rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-gray-50 px-5 py-3 border-t border-dd-border flex items-center justify-between">
              <span className="text-xs text-dd-muted">Last updated: 2 days ago</span>
              <button className="text-xs text-dd-saffron hover:underline">View Details</button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {combos.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-dd-border">
          <Package className="w-16 h-16 text-dd-muted mx-auto mb-4 opacity-30" />
          <h3 className="text-lg text-dd-text mb-2">No Combos or Bundles</h3>
          <p className="text-sm text-dd-muted mb-6">Create value meals to increase average order value</p>
          <button className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors whitespace-nowrap">
            Create Your First Combo
          </button>
        </div>
      )}
    </div>
  );
}
