import { Search, Plus } from 'lucide-react';
import { useState } from 'react';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  station: string;
  hasModifiers: boolean;
}

interface MenuPickerProps {
  onSelectItem: (item: MenuItem) => void;
}

export default function MenuPicker({ onSelectItem }: MenuPickerProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'starters', label: 'Starters' },
    { id: 'mains', label: 'Mains' },
    { id: 'beverages', label: 'Beverages' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'combos', label: 'Combos' }
  ];

  const menuItems: MenuItem[] = [
    { id: 'item-1', name: 'Margherita Pizza', price: 45.00, category: 'mains', station: 'Kitchen', hasModifiers: true },
    { id: 'item-2', name: 'Caesar Salad', price: 28.00, category: 'starters', station: 'Kitchen', hasModifiers: false },
    { id: 'item-3', name: 'Grilled Chicken', price: 65.00, category: 'mains', station: 'Kitchen', hasModifiers: true },
    { id: 'item-4', name: 'French Fries', price: 15.00, category: 'starters', station: 'Kitchen', hasModifiers: false },
    { id: 'item-5', name: 'Chocolate Cake', price: 32.00, category: 'desserts', station: 'Dessert', hasModifiers: false },
    { id: 'item-6', name: 'Fresh Orange Juice', price: 18.00, category: 'beverages', station: 'Bar', hasModifiers: true },
    { id: 'item-7', name: 'Pasta Carbonara', price: 55.00, category: 'mains', station: 'Kitchen', hasModifiers: true },
    { id: 'item-8', name: 'Bruschetta', price: 22.00, category: 'starters', station: 'Kitchen', hasModifiers: false },
    { id: 'item-9', name: 'Tiramisu', price: 35.00, category: 'desserts', station: 'Dessert', hasModifiers: false },
    { id: 'item-10', name: 'Mojito', price: 25.00, category: 'beverages', station: 'Bar', hasModifiers: true },
    { id: 'item-11', name: 'Beef Burger', price: 48.00, category: 'mains', station: 'Kitchen', hasModifiers: true },
    { id: 'item-12', name: 'Garlic Bread', price: 12.00, category: 'starters', station: 'Kitchen', hasModifiers: false }
  ];

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStationColor = (station: string) => {
    switch (station) {
      case 'Kitchen':
        return 'bg-dd-info/10 text-dd-info';
      case 'Bar':
        return 'bg-dd-warning/10 text-dd-warning';
      case 'Dessert':
        return 'bg-dd-teal/10 text-dd-teal';
      default:
        return 'bg-gray-100 text-dd-muted';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
      {/* Card/SearchAndCategories */}
      <div className="p-4 border-b border-dd-border">
        {/* F/Search MenuSearch */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, code, or barcode..."
            className="w-full pl-10 pr-3 py-3 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
          />
        </div>

        {/* Row/CategoryChips */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-dd-saffron text-dd-navy'
                  : 'bg-gray-100 text-dd-text hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Card/ItemsGrid */}
      <div className="p-4" style={{ maxHeight: '400px', overflowY: 'auto' }}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="bg-white border-2 border-dd-border rounded-xl p-3 hover:border-dd-saffron hover:shadow-md transition-all text-left group"
              style={{ minHeight: '120px' }}
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h4 className="text-sm text-dd-text font-medium mb-2 line-clamp-2">
                    {item.name}
                  </h4>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`whitespace-nowrap px-2 py-0.5 rounded text-xs font-medium ${getStationColor(item.station)}`}>
                      {item.station}
                    </span>
                    {item.hasModifiers && (
                      <span className="px-2 py-0.5 bg-dd-saffron/10 text-dd-saffron rounded text-xs font-medium whitespace-nowrap">
                        Options
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dd-text font-semibold">AED {item.price.toFixed(2)}</span>
                  <div className="w-8 h-8 bg-dd-saffron/10 rounded-lg flex items-center justify-center group-hover:bg-dd-saffron transition-colors">
                    <Plus className="w-4 h-4 text-dd-saffron group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-dd-muted mx-auto mb-3 opacity-50" />
            <p className="text-dd-muted">No items found</p>
            <p className="text-sm text-dd-muted mt-1">Try a different search or category</p>
          </div>
        )}
      </div>
    </div>
  );
}