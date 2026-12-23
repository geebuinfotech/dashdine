import React, { useState } from 'react';
import { Plus, Settings, Edit, Trash2, ChevronDown, ChevronRight } from 'lucide-react';

interface ModifierGroup {
  id: string;
  name: string;
  type: 'radio' | 'checkbox';
  min: number;
  max: number;
  modifiers: { name: string; price: number }[];
  appliesTo: string[];
}

export default function ModifierGroupsTab() {
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['1', '2']);
  
  const [modifierGroups] = useState<ModifierGroup[]>([
    {
      id: '1',
      name: 'Cooking Preferences',
      type: 'radio',
      min: 1,
      max: 1,
      modifiers: [
        { name: 'Well Done', price: 0 },
        { name: 'Medium', price: 0 },
        { name: 'Rare', price: 0 },
      ],
      appliesTo: ['Steak', 'Burger', 'Chicken Breast']
    },
    {
      id: '2',
      name: 'Pizza Toppings',
      type: 'checkbox',
      min: 0,
      max: 5,
      modifiers: [
        { name: 'Extra Cheese', price: 5 },
        { name: 'Pepperoni', price: 8 },
        { name: 'Mushrooms', price: 6 },
        { name: 'Olives', price: 4 },
        { name: 'Bell Peppers', price: 5 },
      ],
      appliesTo: ['Margherita Pizza', 'Veggie Pizza']
    },
    {
      id: '3',
      name: 'Spice Level',
      type: 'radio',
      min: 1,
      max: 1,
      modifiers: [
        { name: 'Mild', price: 0 },
        { name: 'Medium', price: 0 },
        { name: 'Hot', price: 0 },
        { name: 'Extra Hot', price: 2 },
      ],
      appliesTo: ['Chicken Biryani', 'Curry', 'Thai Noodles']
    },
  ]);

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev =>
      prev.includes(groupId)
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
      <div className="mb-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div>
          <h2 className="text-xl text-dd-text">Modifier Groups</h2>
          <p className="text-sm text-dd-muted mt-1">Manage customization options for menu items</p>
        </div>
        <button className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors flex items-center gap-2 whitespace-nowrap">
          <Plus className="w-4 h-4" />
          New Modifier Group
        </button>
      </div>

      <div className="space-y-4">
        {modifierGroups.map((group) => (
          <div key={group.id} className="bg-white rounded-xl border border-dd-border overflow-hidden">
            <div 
              onClick={() => toggleGroup(group.id)}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors max-2xl:flex-wrap gap-x-4 gap-y-2"
            >
              <div className="flex items-center gap-3">
                {expandedGroups.includes(group.id) ? (
                  <ChevronDown className="w-5 h-5 text-dd-muted" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-dd-muted" />
                )}
                <div>
                  <h3 className="text-dd-text font-semibold">{group.name}</h3>
                  <div className="flex items-center gap-3 mt-1 max-sm:flex-wrap">
                    <span className={`whitespace-nowrap text-xs px-2 py-1 rounded ${
                      group.type === 'radio' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {group.type === 'radio' ? 'Single Choice' : 'Multiple Choice'}
                    </span>
                    <span className="text-xs text-dd-muted">
                      {group.min === group.max 
                        ? `Required: ${group.min}` 
                        : `Range: ${group.min}-${group.max}`}
                    </span>
                    <span className="text-xs text-dd-muted">
                      {group.modifiers.length} options
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <button 
                  onClick={(e) => { e.stopPropagation(); }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Edit className="w-4 h-4 text-dd-muted" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); }}
                  className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-dd-danger" />
                </button>
              </div>
            </div>

            {expandedGroups.includes(group.id) && (
              <div className="border-t border-dd-border bg-gray-50">
                <div className="p-4">
                  <h4 className="text-sm text-dd-muted mb-3">Modifier Options</h4>
                  <div className="bg-white rounded-lg border border-dd-border overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-left px-4 py-2 text-xs text-dd-muted">Option Name</th>
                          <th className="text-right px-4 py-2 text-xs text-dd-muted">Price</th>
                        </tr>
                      </thead>
                      <tbody>
                        {group.modifiers.map((mod, idx) => (
                          <tr key={idx} className="border-t border-dd-border">
                            <td className="px-4 py-2 text-sm text-dd-text">{mod.name}</td>
                            <td className="px-4 py-2 text-sm text-right">
                              {mod.price === 0 ? (
                                <span className="text-dd-muted">Free</span>
                              ) : (
                                <span className="text-dd-success">+AED {mod.price.toFixed(2)}</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="p-4 border-t border-dd-border">
                  <h4 className="text-sm text-dd-muted mb-3">Applied to Items</h4>
                  <div className="flex flex-wrap gap-2">
                    {group.appliesTo.map((item, idx) => (
                      <span key={idx} className="px-3 py-1 bg-dd-saffron/10 text-dd-saffron text-xs rounded-lg whitespace-nowrap">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
