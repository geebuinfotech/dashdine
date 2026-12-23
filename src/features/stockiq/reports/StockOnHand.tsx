import { useState } from 'react';
import { 
  Search,
  Filter,
  Download,
  Package,
  Warehouse,
  Building2,
  Eye,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

interface StockOnHandProps {
  onNavigate: (screen: string) => void;
}

export default function StockOnHand({ onNavigate }: StockOnHandProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'quantity' | 'value'>('quantity');
  const [selectedOutlet, setSelectedOutlet] = useState('all');
  const [selectedStore, setSelectedStore] = useState('all');

  // Mock stock data
  const stockData = [
    { 
      id: 1, 
      item: 'Fresh Tomatoes', 
      code: 'ING-001',
      category: 'Vegetables',
      mainKitchen: { qty: 12.5, value: 40.00, status: 'LOW' },
      coldStorage: { qty: 13.0, value: 41.60, status: 'OK' },
      barStore: { qty: 0, value: 0, status: 'OOS' },
      dryStore: { qty: 0, value: 0, status: 'N/A' },
      total: { qty: 25.5, value: 81.60 },
      unit: 'kg',
      avgCost: 3.20
    },
    { 
      id: 2, 
      item: 'Chicken Breast', 
      code: 'ING-002',
      category: 'Proteins',
      mainKitchen: { qty: 0, value: 0, status: 'OOS' },
      coldStorage: { qty: 0, value: 0, status: 'OOS' },
      barStore: { qty: 0, value: 0, status: 'N/A' },
      dryStore: { qty: 0, value: 0, status: 'N/A' },
      total: { qty: 0, value: 0 },
      unit: 'kg',
      avgCost: 12.50
    },
    { 
      id: 3, 
      item: 'Mozzarella Cheese', 
      code: 'ING-003',
      category: 'Dairy',
      mainKitchen: { qty: 3.5, value: 64.40, status: 'LOW' },
      coldStorage: { qty: 5.0, value: 92.00, status: 'OK' },
      barStore: { qty: 0, value: 0, status: 'N/A' },
      dryStore: { qty: 0, value: 0, status: 'N/A' },
      total: { qty: 8.5, value: 156.40 },
      unit: 'kg',
      avgCost: 18.40
    },
    { 
      id: 4, 
      item: 'Olive Oil', 
      code: 'ING-004',
      category: 'Oils & Fats',
      mainKitchen: { qty: 2.2, value: 34.76, status: 'LOW' },
      coldStorage: { qty: 0, value: 0, status: 'N/A' },
      barStore: { qty: 1.0, value: 15.80, status: 'LOW' },
      dryStore: { qty: 0, value: 0, status: 'N/A' },
      total: { qty: 3.2, value: 50.56 },
      unit: 'L',
      avgCost: 15.80
    },
    { 
      id: 5, 
      item: 'Pasta (Penne)', 
      code: 'ING-006',
      category: 'Dry Goods',
      mainKitchen: { qty: 15, value: 57.00, status: 'OK' },
      coldStorage: { qty: 0, value: 0, status: 'N/A' },
      barStore: { qty: 0, value: 0, status: 'N/A' },
      dryStore: { qty: 30, value: 114.00, status: 'OK' },
      total: { qty: 45, value: 171.00 },
      unit: 'kg',
      avgCost: 3.80
    },
    { 
      id: 6, 
      item: 'Coca Cola (330ml)', 
      code: 'BEV-001',
      category: 'Beverages',
      mainKitchen: { qty: 0, value: 0, status: 'N/A' },
      coldStorage: { qty: 120, value: 78.00, status: 'OK' },
      barStore: { qty: 120, value: 78.00, status: 'OK' },
      dryStore: { qty: 0, value: 0, status: 'N/A' },
      total: { qty: 240, value: 156.00 },
      unit: 'can',
      avgCost: 0.65
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OK': return 'bg-green-100 text-green-700 border-green-200';
      case 'LOW': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'OOS': return 'bg-red-100 text-red-700 border-red-200';
      case 'N/A': return 'bg-gray-50 text-gray-400 border-gray-100';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const filteredStock = stockData.filter(item =>
    item.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalStockValue = filteredStock.reduce((sum, item) => sum + item.total.value, 0);

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-[#0B1220]">Stock on Hand</h1>
          <p className="text-xs text-gray-500 mt-0.5">Real-time inventory by location</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
            <span className="text-xs text-blue-700 font-medium">Total Stock Value:</span>
            <span className="text-sm font-bold text-blue-900">${totalStockValue.toLocaleString()}</span>
          </div>
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50 flex-shrink-0">
        <div className="flex items-center gap-3 mb-3 max-2xl:flex-wrap">
          <div className="flex-1 relative max-sm:basis-full min-w-0">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by item name or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1 max-2xl:flex-wrap">
            <button
              onClick={() => setViewMode('quantity')}
              className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                viewMode === 'quantity'
                  ? 'bg-[#F59E0B] text-dd-navy'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Quantity
            </button>
            <button
              onClick={() => setViewMode('value')}
              className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                viewMode === 'value'
                  ? 'bg-[#F59E0B] text-dd-navy'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Value
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <select 
            value={selectedOutlet}
            onChange={(e) => setSelectedOutlet(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          >
            <option value="all">All Outlets</option>
            <option value="downtown">Downtown Branch</option>
            <option value="marina">Marina Outlet</option>
            <option value="airport">Airport Branch</option>
          </select>
          <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent">
            <option value="all">All Categories</option>
            <option value="vegetables">Vegetables</option>
            <option value="proteins">Proteins</option>
            <option value="dairy">Dairy</option>
            <option value="beverages">Beverages</option>
            <option value="dry-goods">Dry Goods</option>
          </select>
          <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent">
            <option value="all">All Status</option>
            <option value="ok">In Stock</option>
            <option value="low">Low Stock</option>
            <option value="oos">Out of Stock</option>
          </select>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-gray-500">{filteredStock.length} items</span>
          </div>
        </div>
      </div>

      {/* Stock Table */}
      <div className="flex-1 overflow-y-auto">
        <table className="w-full min-w-[920px]">
          <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
            <tr>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 w-[200px]">Item</th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 w-[100px]">Code</th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 w-[120px]">Category</th>
              <th className="px-4 sm:px-6 py-3 text-center text-xs font-semibold text-gray-600 bg-blue-50 border-l border-r border-gray-200">
                <div className="flex items-center justify-center gap-1">
                  <Warehouse className="w-3 h-3" />
                  Main Kitchen
                </div>
              </th>
              <th className="px-4 sm:px-6 py-3 text-center text-xs font-semibold text-gray-600 bg-blue-50 border-r border-gray-200">
                <div className="flex items-center justify-center gap-1">
                  <Warehouse className="w-3 h-3" />
                  Cold Storage
                </div>
              </th>
              <th className="px-4 sm:px-6 py-3 text-center text-xs font-semibold text-gray-600 bg-blue-50 border-r border-gray-200">
                <div className="flex items-center justify-center gap-1">
                  <Warehouse className="w-3 h-3" />
                  Bar Store
                </div>
              </th>
              <th className="px-4 sm:px-6 py-3 text-center text-xs font-semibold text-gray-600 bg-blue-50 border-r border-gray-200">
                <div className="flex items-center justify-center gap-1">
                  <Warehouse className="w-3 h-3" />
                  Dry Store
                </div>
              </th>
              <th className="px-4 sm:px-6 py-3 text-center text-xs font-semibold text-gray-600 bg-amber-50 border-l border-gray-200">Total</th>
            </tr>
          </thead>
          <tbody>
            {filteredStock.map(item => (
              <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-4 sm:px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-900">{item.item}</span>
                  </div>
                </td>
                <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">{item.code}</td>
                <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">{item.category}</td>
                
                {/* Main Kitchen */}
                <td className="px-4 sm:px-6 py-4 bg-blue-50 border-l border-r border-gray-100">
                  <div className="text-center">
                    {item.mainKitchen.status !== 'N/A' ? (
                      <>
                        <div className="text-sm font-medium text-gray-900">
                          {viewMode === 'quantity' 
                            ? `${item.mainKitchen.qty} ${item.unit}`
                            : `$${item.mainKitchen.value.toFixed(2)}`
                          }
                        </div>
                        <span className={`whitespace-nowrap inline-block mt-1 px-2 py-0.5 text-xs font-medium rounded-md border ${getStatusColor(item.mainKitchen.status)}`}>
                          {item.mainKitchen.status}
                        </span>
                      </>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </div>
                </td>

                {/* Cold Storage */}
                <td className="px-4 sm:px-6 py-4 bg-blue-50 border-r border-gray-100">
                  <div className="text-center">
                    {item.coldStorage.status !== 'N/A' ? (
                      <>
                        <div className="text-sm font-medium text-gray-900">
                          {viewMode === 'quantity' 
                            ? `${item.coldStorage.qty} ${item.unit}`
                            : `$${item.coldStorage.value.toFixed(2)}`
                          }
                        </div>
                        <span className={`whitespace-nowrap inline-block mt-1 px-2 py-0.5 text-xs font-medium rounded-md border ${getStatusColor(item.coldStorage.status)}`}>
                          {item.coldStorage.status}
                        </span>
                      </>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </div>
                </td>

                {/* Bar Store */}
                <td className="px-4 sm:px-6 py-4 bg-blue-50 border-r border-gray-100">
                  <div className="text-center">
                    {item.barStore.status !== 'N/A' ? (
                      <>
                        <div className="text-sm font-medium text-gray-900">
                          {viewMode === 'quantity' 
                            ? `${item.barStore.qty} ${item.unit}`
                            : `$${item.barStore.value.toFixed(2)}`
                          }
                        </div>
                        <span className={`whitespace-nowrap inline-block mt-1 px-2 py-0.5 text-xs font-medium rounded-md border ${getStatusColor(item.barStore.status)}`}>
                          {item.barStore.status}
                        </span>
                      </>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </div>
                </td>

                {/* Dry Store */}
                <td className="px-4 sm:px-6 py-4 bg-blue-50 border-r border-gray-100">
                  <div className="text-center">
                    {item.dryStore.status !== 'N/A' ? (
                      <>
                        <div className="text-sm font-medium text-gray-900">
                          {viewMode === 'quantity' 
                            ? `${item.dryStore.qty} ${item.unit}`
                            : `$${item.dryStore.value.toFixed(2)}`
                          }
                        </div>
                        <span className={`whitespace-nowrap inline-block mt-1 px-2 py-0.5 text-xs font-medium rounded-md border ${getStatusColor(item.dryStore.status)}`}>
                          {item.dryStore.status}
                        </span>
                      </>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </div>
                </td>

                {/* Total */}
                <td className="px-4 sm:px-6 py-4 bg-amber-50 border-l border-gray-100">
                  <div className="text-center">
                    <div className="text-sm font-bold text-[#0B1220]">
                      {viewMode === 'quantity' 
                        ? `${item.total.qty} ${item.unit}`
                        : `$${item.total.value.toFixed(2)}`
                      }
                    </div>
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
