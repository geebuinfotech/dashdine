import { useState } from 'react';
import { 
  Search,
  Filter,
  Download,
  Plus,
  Upload,
  Package,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Edit,
  BarChart3,
  FileText,
  Settings
} from 'lucide-react';

interface ItemsIngredientsListProps {
  onNavigate: (screen: string) => void;
  onCreateItem: () => void;
  onEditItem: (itemId: number) => void;
}

export default function ItemsIngredientsList({ onNavigate, onCreateItem, onEditItem }: ItemsIngredientsListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedOutlet, setSelectedOutlet] = useState('all');
  const [batchFilter, setbatchFilter] = useState('all');
  const [reorderFilter, setReorderFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [vendorFilter, setVendorFilter] = useState('all');
  const [hasConversions, setHasConversions] = useState(false);

  // Mock items data
  const items = [
    { 
      id: 1, 
      code: 'ING-001', 
      name: 'Fresh Tomatoes', 
      type: 'Ingredient',
      category: 'Vegetables',
      baseUOM: 'kg',
      onHand: 25.5,
      avgCost: 3.20,
      value: 81.60,
      reorderLevel: 10,
      parLevel: 50,
      status: 'Active',
      stockStatus: 'OK',
      batchTracking: true,
      expiryTracking: true,
      expiryAlert: null,
      hasConversions: true,
      accountingMapped: true,
      vendor: 'Fresh Farms Ltd'
    },
    { 
      id: 2, 
      code: 'ING-002', 
      name: 'Chicken Breast', 
      type: 'Ingredient',
      category: 'Proteins',
      baseUOM: 'kg',
      onHand: 0,
      avgCost: 12.50,
      value: 0,
      reorderLevel: 25,
      parLevel: 100,
      status: 'Active',
      stockStatus: 'OOS',
      batchTracking: true,
      expiryTracking: true,
      expiryAlert: null,
      hasConversions: true,
      accountingMapped: true,
      vendor: 'Prime Meats Co'
    },
    { 
      id: 3, 
      code: 'ING-003', 
      name: 'Mozzarella Cheese', 
      type: 'Ingredient',
      category: 'Dairy',
      baseUOM: 'kg',
      onHand: 8.5,
      avgCost: 18.40,
      value: 156.40,
      reorderLevel: 15,
      parLevel: 40,
      status: 'Active',
      stockStatus: 'LOW',
      batchTracking: true,
      expiryTracking: true,
      expiryAlert: '3 days',
      hasConversions: true,
      accountingMapped: true,
      vendor: 'Dairy Best LLC'
    },
    { 
      id: 4, 
      code: 'PKG-001', 
      name: 'Pizza Box (12")', 
      type: 'Packaging',
      category: 'Packaging',
      baseUOM: 'pcs',
      onHand: 450,
      avgCost: 0.85,
      value: 382.50,
      reorderLevel: 200,
      parLevel: 800,
      status: 'Active',
      stockStatus: 'OK',
      batchTracking: false,
      expiryTracking: false,
      expiryAlert: null,
      hasConversions: true,
      accountingMapped: false,
      vendor: 'PackPro Supplies'
    },
    { 
      id: 5, 
      code: 'MEN-001', 
      name: 'Margherita Pizza', 
      type: 'Menu Item',
      category: 'Pizza',
      baseUOM: 'pcs',
      onHand: 0,
      avgCost: 8.50,
      value: 0,
      reorderLevel: 0,
      parLevel: 0,
      status: 'Active',
      stockStatus: 'N/A',
      batchTracking: false,
      expiryTracking: false,
      expiryAlert: null,
      hasConversions: false,
      accountingMapped: true,
      vendor: null
    },
    { 
      id: 6, 
      code: 'ING-004', 
      name: 'Olive Oil', 
      type: 'Ingredient',
      category: 'Oils & Fats',
      baseUOM: 'L',
      onHand: 3.2,
      avgCost: 15.80,
      value: 50.56,
      reorderLevel: 10,
      parLevel: 30,
      status: 'Active',
      stockStatus: 'LOW',
      batchTracking: false,
      expiryTracking: true,
      expiryAlert: null,
      hasConversions: true,
      accountingMapped: true,
      vendor: 'Mediterranean Imports'
    },
    { 
      id: 7, 
      code: 'CON-001', 
      name: 'Napkins (White)', 
      type: 'Consumable',
      category: 'Consumables',
      baseUOM: 'pcs',
      onHand: 2400,
      avgCost: 0.02,
      value: 48.00,
      reorderLevel: 500,
      parLevel: 5000,
      status: 'Active',
      stockStatus: 'OK',
      batchTracking: false,
      expiryTracking: false,
      expiryAlert: null,
      hasConversions: false,
      accountingMapped: false,
      vendor: 'Supplies Plus'
    },
    { 
      id: 8, 
      code: 'AST-001', 
      name: 'Commercial Oven', 
      type: 'Asset',
      category: 'Equipment',
      baseUOM: 'unit',
      onHand: 1,
      avgCost: 12500.00,
      value: 12500.00,
      reorderLevel: 0,
      parLevel: 0,
      status: 'Active',
      stockStatus: 'N/A',
      batchTracking: true,
      expiryTracking: false,
      expiryAlert: null,
      hasConversions: false,
      accountingMapped: true,
      vendor: 'Kitchen Equipment Co'
    }
  ];

  // KPI calculations
  const activeItems = items.filter(i => i.status === 'Active').length;
  const lowStockItems = items.filter(i => i.stockStatus === 'LOW').length;
  const nearExpiryItems = items.filter(i => i.expiryAlert !== null).length;
  const batchEnabledItems = items.filter(i => i.batchTracking).length;
  const missingRecipe = items.filter(i => i.type === 'Menu Item' && !i.hasConversions).length;
  const unmappedAccounting = items.filter(i => !i.accountingMapped).length;

  const getStockStatusColor = (status: string) => {
    switch (status) {
      case 'OK': return 'bg-green-100 text-green-700 border-green-200';
      case 'LOW': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'OOS': return 'bg-red-100 text-red-700 border-red-200';
      case 'N/A': return 'bg-gray-100 text-gray-500 border-gray-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'Ingredient': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Menu Item': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Packaging': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Consumable': return 'bg-cyan-100 text-cyan-700 border-cyan-200';
      case 'Asset': return 'bg-pink-100 text-pink-700 border-pink-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || item.type === selectedType;
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesBatch = batchFilter === 'all' || (batchFilter === 'yes' && item.batchTracking) || (batchFilter === 'no' && !item.batchTracking);
    const matchesReorder = reorderFilter === 'all' || (reorderFilter === 'below' && item.onHand < item.reorderLevel);
    const matchesStatus = statusFilter === 'all' || (statusFilter === 'active' && item.status === 'Active') || (statusFilter === 'inactive' && item.status === 'Inactive');
    const matchesConversions = !hasConversions || item.hasConversions;
    
    return matchesSearch && matchesType && matchesCategory && matchesBatch && matchesReorder && matchesStatus && matchesConversions;
  });

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 — Top Bar (72px) */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-black">Items & Ingredients</h1>
          <p className="text-xs text-gray-500 mt-0.5">Master data for all inventory items</p>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Upload className="w-4 h-4" />
            Import
          </button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Settings className="w-4 h-4" />
            Bulk Update
          </button>
          <button 
            onClick={onCreateItem}
            className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Item
          </button>
        </div>
      </div>

      {/* Row 1 — KPI chips (6) each col-span-2 */}
      <div className="grid grid-cols-2 xl:grid-cols-12 gap-4 px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50 md:grid-cols-3">
        <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{activeItems}</div>
              <div className="text-xs text-gray-500 mt-1">Active Items</div>
            </div>
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
        </div>
        
        <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-amber-600">{lowStockItems}</div>
              <div className="text-xs text-gray-500 mt-1">Low Stock</div>
            </div>
            <AlertTriangle className="w-8 h-8 text-amber-600" />
          </div>
        </div>
        
        <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-red-600">{nearExpiryItems}</div>
              <div className="text-xs text-gray-500 mt-1">Near Expiry</div>
            </div>
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
        </div>
        
        <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-blue-600">{batchEnabledItems}</div>
              <div className="text-xs text-gray-500 mt-1">Batch-Enabled</div>
            </div>
            <Package className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        
        <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-orange-600">{missingRecipe}</div>
              <div className="text-xs text-gray-500 mt-1">Missing Recipe</div>
            </div>
            <FileText className="w-8 h-8 text-orange-600" />
          </div>
        </div>
        
        <div className="xl:col-span-2 bg-white border border-gray-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-purple-600">{unmappedAccounting}</div>
              <div className="text-xs text-gray-500 mt-1">Unmapped GL</div>
            </div>
            <BarChart3 className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Row 2 — Filters (112px) */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50 flex-shrink-0">
        {/* Search bar */}
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1 relative min-w-0">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, SKU, barcode, or vendor code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            />
          </div>
        </div>

        {/* Filter dropdowns */}
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <select 
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="Ingredient">Ingredient</option>
            <option value="Menu Item">Menu Item (costed)</option>
            <option value="Packaging">Packaging</option>
            <option value="Consumable">Consumable</option>
            <option value="Asset">Asset</option>
          </select>

          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">All Categories</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Proteins">Proteins</option>
            <option value="Dairy">Dairy</option>
            <option value="Oils & Fats">Oils & Fats</option>
            <option value="Packaging">Packaging</option>
            <option value="Consumables">Consumables</option>
            <option value="Equipment">Equipment</option>
          </select>

          <select 
            value={selectedOutlet}
            onChange={(e) => setSelectedOutlet(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">All Outlets</option>
            <option value="main">Main Kitchen</option>
            <option value="outlet-1">Outlet 1</option>
            <option value="outlet-2">Outlet 2</option>
          </select>

          <select 
            value={batchFilter}
            onChange={(e) => setbatchFilter(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">Batch/Expiry: All</option>
            <option value="yes">With Batch/Expiry</option>
            <option value="no">Without Batch/Expiry</option>
          </select>

          <select 
            value={reorderFilter}
            onChange={(e) => setReorderFilter(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">Reorder: All</option>
            <option value="below">Below Par</option>
          </select>

          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">Status: All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <label className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="checkbox"
              checked={hasConversions}
              onChange={(e) => setHasConversions(e.target.checked)}
              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
            />
            <span className="text-sm text-gray-700">Has conversions</span>
          </label>

          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs text-gray-500">{filteredItems.length} items</span>
          </div>
        </div>
      </div>

      {/* Row 3 — Table */}
      <div className="flex-1 overflow-y-auto">
        <table className="w-full min-w-[900px]">
          <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
            <tr>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Item</th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">SKU / Code</th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Base UOM</th>
              <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">On Hand</th>
              <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Avg Cost</th>
              <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Value</th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Reorder Status</th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600">Expiry Alert</th>
              <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map(item => (
              <tr 
                key={item.id} 
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 sm:px-6 py-4">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-black">{item.name}</span>
                    </div>
                    <span className={`whitespace-nowrap inline-flex mt-1 px-2 py-0.5 text-xs font-medium rounded border ${getTypeBadgeColor(item.type)} w-fit`}>
                      {item.type}
                    </span>
                  </div>
                </td>
                <td className="px-4 sm:px-6 py-4 text-sm font-medium text-gray-900">{item.code}</td>
                <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">{item.baseUOM}</td>
                <td className="px-4 sm:px-6 py-4 text-sm text-gray-900 text-right font-medium">
                  {item.onHand} {item.baseUOM}
                </td>
                <td className="px-4 sm:px-6 py-4 text-sm text-gray-900 text-right">
                  AED {item.avgCost.toFixed(2)}
                </td>
                <td className="px-4 sm:px-6 py-4 text-sm text-gray-900 text-right font-medium">
                  AED {item.value.toFixed(2)}
                </td>
                <td className="px-4 sm:px-6 py-4">
                  <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded border ${getStockStatusColor(item.stockStatus)}`}>
                    {item.stockStatus}
                  </span>
                </td>
                <td className="px-4 sm:px-6 py-4">
                  {item.expiryAlert ? (
                    <span className="px-2 py-1 text-xs font-medium rounded border bg-red-100 text-red-700 border-red-200 flex items-center gap-1 w-fit whitespace-nowrap">
                      <AlertCircle className="w-3 h-3" />
                      {item.expiryAlert}
                    </span>
                  ) : (
                    <span className="text-xs text-gray-400">—</span>
                  )}
                </td>
                <td className="px-4 sm:px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => onNavigate('stock-on-hand')}
                      className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                      title="View Stock"
                    >
                      <Package className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onNavigate('movement-ledger')}
                      className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                      title="View Ledger"
                    >
                      <FileText className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onEditItem(item.id)}
                      className="p-1 text-gray-400 hover:text-[#F59E0B] transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
