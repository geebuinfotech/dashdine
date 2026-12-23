import { useState } from 'react';
import { 
  Search,
  Filter,
  Download,
  Plus,
  X,
  Package,
  Barcode,
  DollarSign,
  Warehouse,
  Calendar,
  TrendingUp,
  Clock,
  Users,
  AlertCircle,
  CheckCircle,
  Edit,
  Trash2
} from 'lucide-react';

interface ItemsIngredientsProps {
  onNavigate: (screen: string) => void;
}

export default function ItemsIngredients({ onNavigate }: ItemsIngredientsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStore, setSelectedStore] = useState('all');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Mock items data
  const items = [
    { 
      id: 1, 
      code: 'ING-001', 
      name: 'Fresh Tomatoes', 
      type: 'Ingredient',
      category: 'Vegetables',
      stockUnit: 'kg',
      purchaseUnit: 'kg',
      onHand: 25.5,
      avgCost: 3.20,
      value: 81.60,
      reorderLevel: 10,
      status: 'OK',
      batchTracking: true,
      expiryTracking: true,
      recipeIngredient: true,
      lastPurchase: '2 days ago',
      supplier: 'Fresh Farms Ltd'
    },
    { 
      id: 2, 
      code: 'ING-002', 
      name: 'Chicken Breast', 
      type: 'Ingredient',
      category: 'Proteins',
      stockUnit: 'kg',
      purchaseUnit: 'kg',
      onHand: 0,
      avgCost: 12.50,
      value: 0,
      reorderLevel: 25,
      status: 'OOS',
      batchTracking: true,
      expiryTracking: true,
      recipeIngredient: true,
      lastPurchase: '5 days ago',
      supplier: 'Prime Meats Co'
    },
    { 
      id: 3, 
      code: 'ING-003', 
      name: 'Mozzarella Cheese', 
      type: 'Ingredient',
      category: 'Dairy',
      stockUnit: 'kg',
      purchaseUnit: 'kg',
      onHand: 8.5,
      avgCost: 18.40,
      value: 156.40,
      reorderLevel: 15,
      status: 'LOW',
      batchTracking: true,
      expiryTracking: true,
      recipeIngredient: true,
      lastPurchase: '1 day ago',
      supplier: 'Dairy Best LLC'
    },
    { 
      id: 4, 
      code: 'PKG-001', 
      name: 'Pizza Box (12")', 
      type: 'Packaging',
      category: 'Packaging',
      stockUnit: 'pcs',
      purchaseUnit: 'carton',
      onHand: 450,
      avgCost: 0.85,
      value: 382.50,
      reorderLevel: 200,
      status: 'OK',
      batchTracking: false,
      expiryTracking: false,
      recipeIngredient: false,
      lastPurchase: '3 days ago',
      supplier: 'PackPro Supplies'
    },
    { 
      id: 5, 
      code: 'BEV-001', 
      name: 'Coca Cola (330ml)', 
      type: 'Beverage',
      category: 'Beverages',
      stockUnit: 'can',
      purchaseUnit: 'carton',
      onHand: 240,
      avgCost: 0.65,
      value: 156,
      reorderLevel: 100,
      status: 'OK',
      batchTracking: true,
      expiryTracking: true,
      recipeIngredient: false,
      lastPurchase: '1 day ago',
      supplier: 'Beverage Distributors'
    },
    { 
      id: 6, 
      code: 'ING-004', 
      name: 'Olive Oil', 
      type: 'Ingredient',
      category: 'Oils & Fats',
      stockUnit: 'L',
      purchaseUnit: 'L',
      onHand: 3.2,
      avgCost: 15.80,
      value: 50.56,
      reorderLevel: 10,
      status: 'LOW',
      batchTracking: false,
      expiryTracking: true,
      recipeIngredient: true,
      lastPurchase: '4 days ago',
      supplier: 'Mediterranean Imports'
    },
    { 
      id: 7, 
      code: 'ING-005', 
      name: 'Fresh Basil', 
      type: 'Ingredient',
      category: 'Herbs & Spices',
      stockUnit: 'kg',
      purchaseUnit: 'kg',
      onHand: 1.8,
      avgCost: 22.50,
      value: 40.50,
      reorderLevel: 2,
      status: 'OK',
      batchTracking: false,
      expiryTracking: true,
      recipeIngredient: true,
      lastPurchase: '1 day ago',
      supplier: 'Fresh Farms Ltd'
    },
    { 
      id: 8, 
      code: 'ING-006', 
      name: 'Pasta (Penne)', 
      type: 'Ingredient',
      category: 'Dry Goods',
      stockUnit: 'kg',
      purchaseUnit: 'kg',
      onHand: 45,
      avgCost: 3.80,
      value: 171,
      reorderLevel: 20,
      status: 'OK',
      batchTracking: false,
      expiryTracking: false,
      recipeIngredient: true,
      lastPurchase: '6 days ago',
      supplier: 'Italian Foods Co'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OK': return 'bg-green-100 text-green-700 border-green-200';
      case 'LOW': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'OOS': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || item.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-[#0B1220]">Items & Ingredients</h1>
          <p className="text-xs text-gray-500 mt-0.5">Master data for inventory items</p>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap">
            <Plus className="w-4 h-4" />
            New Item
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50 flex-shrink-0">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1 relative min-w-0">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by item name or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            />
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`whitespace-nowrap px-4 py-2 border text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
              showFilters 
                ? 'bg-[#F59E0B] text-dd-navy border-[#F59E0B]' 
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <select 
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="Ingredient">Ingredients</option>
            <option value="Packaging">Packaging</option>
            <option value="Beverage">Beverages</option>
            <option value="Non-food">Non-food</option>
          </select>
          <select 
            value={selectedStore}
            onChange={(e) => setSelectedStore(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">All Stores</option>
            <option value="main-kitchen">Main Kitchen</option>
            <option value="cold-storage">Cold Storage</option>
            <option value="bar">Bar Store</option>
            <option value="dry">Dry Store</option>
          </select>
          <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent">
            <option value="all">All Status</option>
            <option value="ok">In Stock</option>
            <option value="low">Low Stock</option>
            <option value="oos">Out of Stock</option>
          </select>
          <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent">
            <option value="all">All Categories</option>
            <option value="vegetables">Vegetables</option>
            <option value="proteins">Proteins</option>
            <option value="dairy">Dairy</option>
            <option value="herbs">Herbs & Spices</option>
          </select>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-gray-500">{filteredItems.length} items</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto xl:overflow-hidden flex flex-col xl:flex-row">
        {/* Items Table */}
        <div className={`${selectedItem ? 'flex-1' : 'w-full'} overflow-y-auto`}>
          <table className="w-full min-w-[900px]">
            <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
              <tr>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Code</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Item Name</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Type</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Category</th>
                <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">On Hand</th>
                <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Avg Cost</th>
                <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Value</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Status</th>
                <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map(item => (
                <tr 
                  key={item.id} 
                  className={`border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${
                    selectedItem?.id === item.id ? 'bg-[#FEF3C7]' : ''
                  }`}
                  onClick={() => setSelectedItem(item)}
                >
                  <td className="px-4 sm:px-6 py-4 text-sm font-medium text-gray-900">{item.code}</td>
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">{item.type}</td>
                  <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">{item.category}</td>
                  <td className="px-4 sm:px-6 py-4 text-sm text-gray-900 text-right font-medium">
                    {item.onHand} {item.stockUnit}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-sm text-gray-900 text-right">
                    ${item.avgCost.toFixed(2)}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-sm text-gray-900 text-right font-medium">
                    ${item.value.toFixed(2)}
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded-md border ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1 text-gray-400 hover:text-[#F59E0B] transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right Drawer - Item Details */}
        {selectedItem && (
          <div className="w-full xl:w-[480px] border-t xl:border-t-0 xl:border-l border-gray-200 bg-white flex flex-col flex-shrink-0">
            {/* Drawer Header */}
            <div className="min-h-16 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2 py-2">
              <h2 className="text-lg font-bold text-[#0B1220] min-w-0">Item Details</h2>
              <button 
                onClick={() => setSelectedItem(null)}
                className="text-gray-400 hover:text-gray-600 flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-6">
                {/* Basic Info */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                      <Package className="w-6 h-6 text-[#F59E0B]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0B1220]">{selectedItem.name}</h3>
                      <p className="text-sm text-gray-500">{selectedItem.code}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Type</div>
                      <div className="text-sm font-medium text-gray-900">{selectedItem.type}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-500 mb-1">Category</div>
                      <div className="text-sm font-medium text-gray-900">{selectedItem.category}</div>
                    </div>
                  </div>
                </div>

                {/* Stock Info */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Stock Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">On Hand</span>
                      <span className="text-sm font-bold text-[#0B1220]">{selectedItem.onHand} {selectedItem.stockUnit}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Stock Unit</span>
                      <span className="text-sm font-medium text-gray-900">{selectedItem.stockUnit}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Purchase Unit</span>
                      <span className="text-sm font-medium text-gray-900">{selectedItem.purchaseUnit}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Reorder Level</span>
                      <span className="text-sm font-medium text-gray-900">{selectedItem.reorderLevel} {selectedItem.stockUnit}</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-600">Status</span>
                      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded-md border ${getStatusColor(selectedItem.status)}`}>
                        {selectedItem.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Costing Info */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Costing & Valuation</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Avg Cost</span>
                      <span className="text-sm font-bold text-[#0B1220]">${selectedItem.avgCost.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-600">Total Value</span>
                      <span className="text-sm font-bold text-[#F59E0B]">${selectedItem.value.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Tracking Features */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Tracking Features</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-600">Batch Tracking</span>
                      {selectedItem.batchTracking ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300" />
                      )}
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-600">Expiry Tracking</span>
                      {selectedItem.expiryTracking ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300" />
                      )}
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-600">Recipe Ingredient</span>
                      {selectedItem.recipeIngredient ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Supplier Info */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Supplier Information</h4>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-900">{selectedItem.supplier}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-blue-700">
                      <Clock className="w-3 h-3" />
                      Last purchase: {selectedItem.lastPurchase}
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Quick Actions</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => onNavigate('movement-ledger')}
                      className="px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      View Ledger
                    </button>
                    <button 
                      onClick={() => onNavigate('recipe-mapping')}
                      className="px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Recipe Usage
                    </button>
                    <button 
                      onClick={() => onNavigate('stock-adjustments')}
                      className="px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      Adjust Stock
                    </button>
                    <button 
                      onClick={() => onNavigate('batch-tracker')}
                      className="px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                    >
                      View Batches
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="min-h-16 border-t border-gray-200 px-4 sm:px-6 flex items-center justify-end gap-3 bg-white flex-shrink-0 max-2xl:flex-wrap py-2">
              <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                Edit Item
              </button>
              <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors whitespace-nowrap">
                Create Reorder
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
