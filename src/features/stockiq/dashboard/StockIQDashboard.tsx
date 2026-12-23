import { 
  DollarSign,
  AlertTriangle,
  XCircle,
  Calendar,
  Trash2,
  TrendingDown,
  ArrowRight,
  Package,
  TruckIcon,
  ClipboardList,
  FileText,
  CheckCircle,
  Clock,
  Download
} from 'lucide-react';

interface StockIQDashboardProps {
  onNavigate: (screen: string) => void;
}

export default function StockIQDashboard({ onNavigate }: StockIQDashboardProps) {
  // Mock KPI data
  const kpiData = {
    stockValue: 1245680,
    lowStockItems: 23,
    outOfStockItems: 8,
    expiringIn7Days: 12,
    wastageMTD: 8540,
    consumptionVariance: 3.2
  };

  // Mock stock health alerts
  const stockAlerts = [
    { id: 1, item: 'Fresh Tomatoes', location: 'Main Kitchen', status: 'LOW', qty: '2.5 kg', reorder: '25 kg', action: 'Reorder' },
    { id: 2, item: 'Chicken Breast', location: 'Freezer', status: 'OOS', qty: '0 kg', reorder: '50 kg', action: 'Urgent' },
    { id: 3, item: 'Mozzarella Cheese', location: 'Cold Storage', status: 'EXPIRING', qty: '8 kg', expiry: 'Jan 14', action: 'Use First' },
    { id: 4, item: 'Olive Oil', location: 'Main Store', status: 'LOW', qty: '3 L', reorder: '20 L', action: 'Reorder' },
    { id: 5, item: 'Fresh Basil', location: 'Main Kitchen', status: 'EXPIRING', qty: '1.2 kg', expiry: 'Jan 12', action: 'Use First' }
  ];

  // Mock movement data
  const movements = [
    { type: 'GRN', doc: 'GRN-2025-0142', supplier: 'Fresh Farms Ltd', items: 12, value: 8540, time: '2 hours ago', status: 'Posted' },
    { type: 'Transfer', doc: 'TRF-2025-0089', from: 'Main Store', to: 'Bar Store', items: 5, value: 1240, time: '4 hours ago', status: 'Received' },
    { type: 'Adjustment', doc: 'ADJ-2025-0023', reason: 'Damaged', items: 2, value: -320, time: '5 hours ago', status: 'Approved' },
    { type: 'Wastage', doc: 'WST-2025-0067', reason: 'Expired', items: 3, value: -580, time: 'Yesterday', status: 'Posted' }
  ];

  // Mock top consumed
  const topConsumed = [
    { item: 'Chicken Breast', consumed: '125 kg', value: 15620, trend: -2.3 },
    { item: 'Fresh Tomatoes', consumed: '85 kg', value: 1870, trend: 5.1 },
    { item: 'Mozzarella Cheese', consumed: '42 kg', value: 8940, trend: -1.2 },
    { item: 'Olive Oil', consumed: '28 L', value: 3360, trend: 0.8 },
    { item: 'Pasta', consumed: '65 kg', value: 1950, trend: 3.5 }
  ];

  // Mock wastage
  const topWastage = [
    { item: 'Fresh Herbs', qty: '3.2 kg', value: 420, reason: 'Expired' },
    { item: 'Milk', qty: '8 L', value: 280, reason: 'Expired' },
    { item: 'Lettuce', qty: '5 kg', value: 320, reason: 'Damaged' },
    { item: 'Bread Rolls', qty: '120 pcs', value: 180, reason: 'Stale' },
    { item: 'Tomatoes', qty: '4.5 kg', value: 225, reason: 'Overripe' }
  ];

  // Mock tasks
  const tasks = [
    { type: 'GRN', title: 'GRN-2025-0143 - Approval Pending', outlet: 'Downtown Branch', value: 12340, priority: 'high' },
    { type: 'Count', title: 'Monthly Count - Kitchen Store', outlet: 'Downtown Branch', status: 'In Progress', priority: 'medium' },
    { type: 'Adjustment', title: 'ADJ-2025-0024 - Variance Review', outlet: 'Marina Outlet', value: 1580, priority: 'high' },
    { type: 'Transfer', title: 'TRF-2025-0090 - Awaiting Receipt', from: 'Central Kitchen', priority: 'low' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OK': return 'bg-green-100 text-green-700 border-green-200';
      case 'LOW': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'OOS': return 'bg-red-100 text-red-700 border-red-200';
      case 'EXPIRING': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'IN_TRANSIT': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-[72px] border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div>
          <h1 className="text-xl font-bold text-[#0B1220]">StockIQ Overview</h1>
          <p className="text-xs text-gray-500 mt-0.5">Real-time inventory management & control</p>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent">
            <option>All Outlets</option>
            <option>Downtown Branch</option>
            <option>Marina Outlet</option>
            <option>Airport Branch</option>
          </select>
          <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent">
            <option>All Stores</option>
            <option>Main Kitchen</option>
            <option>Cold Storage</option>
            <option>Bar Store</option>
            <option>Dry Store</option>
          </select>
          <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent">
            <option>Today</option>
            <option>Yesterday</option>
            <option>Last 7 Days</option>
            <option>This Month</option>
            <option>Last Month</option>
          </select>
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#DC8A0A] transition-colors flex items-center gap-2 whitespace-nowrap">
              <Package className="w-4 h-4" />
              New
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6">
          {/* Grid Container */}
          <div className="grid grid-cols-2 xl:grid-cols-12 gap-6 md:grid-cols-3">
            {/* Row 1: KPI Tiles (6 tiles, each col-span-2) */}
            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-[#0B1220] mb-1">
                  ${(kpiData.stockValue / 1000).toFixed(0)}K
                </div>
                <div className="text-xs text-gray-500">Stock Value (Closing)</div>
              </div>
            </div>

            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate('stock-on-hand')}>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-[#F59E0B]" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-[#F59E0B] mb-1">
                  {kpiData.lowStockItems}
                </div>
                <div className="text-xs text-gray-500">Items Low Stock</div>
              </div>
            </div>

            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate('stock-on-hand')}>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-red-600" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-red-600 mb-1">
                  {kpiData.outOfStockItems}
                </div>
                <div className="text-xs text-gray-500">Items Out of Stock</div>
              </div>
            </div>

            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate('expiry-dashboard')}>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-orange-600 mb-1">
                  {kpiData.expiringIn7Days}
                </div>
                <div className="text-xs text-gray-500">Expiring in 7 Days</div>
              </div>
            </div>

            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate('wastage-report')}>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-red-600 mb-1">
                  ${(kpiData.wastageMTD / 1000).toFixed(1)}K
                </div>
                <div className="text-xs text-gray-500">Wastage Value (MTD)</div>
              </div>
            </div>

            <div className="xl:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate('variance')}>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                    <TrendingDown className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-green-600 mb-1">
                  {kpiData.consumptionVariance}%
                </div>
                <div className="text-xs text-gray-500">Consumption Variance</div>
              </div>
            </div>

            {/* Row 2: Stock Health + Movement Snapshot */}
            <div className="xl:col-span-7 col-span-full">
              <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 h-[380px] flex flex-col">
                <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-base font-bold text-[#0B1220]">Stock Health Alerts</h3>
                  <button 
                    onClick={() => onNavigate('stock-on-hand')}
                    className="text-sm text-[#F59E0B] hover:text-[#DC8A0A] font-medium flex items-center gap-1"
                  >
                    View All
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto">
                  <table className="w-full min-w-[575px]">
                    <thead className="sticky top-0 bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Item</th>
                        <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Location</th>
                        <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Status</th>
                        <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600">On Hand</th>
                        <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stockAlerts.map(alert => (
                        <tr key={alert.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-3 py-3 text-sm font-medium text-gray-900">{alert.item}</td>
                          <td className="px-3 py-3 text-sm text-gray-600">{alert.location}</td>
                          <td className="px-3 py-3">
                            <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded-md border ${getStatusColor(alert.status)}`}>
                              {alert.status}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-sm text-gray-900 text-right font-medium">{alert.qty}</td>
                          <td className="px-3 py-3 text-right">
                            <button className="text-xs text-[#F59E0B] hover:text-[#DC8A0A] font-medium">
                              {alert.action}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="xl:col-span-5 col-span-full">
              <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 h-[380px] flex flex-col">
                <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-base font-bold text-[#0B1220]">Recent Movements</h3>
                  <button 
                    onClick={() => onNavigate('movement-ledger')}
                    className="text-sm text-[#F59E0B] hover:text-[#DC8A0A] font-medium flex items-center gap-1"
                  >
                    View All
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto space-y-3">
                  {movements.map((mov, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-[#0B1220]">{mov.doc}</span>
                          <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-medium rounded-md ${
                            mov.status === 'Posted' ? 'bg-green-100 text-green-700' :
                            mov.status === 'Received' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {mov.status}
                          </span>
                        </div>
                        <div className="text-xs text-gray-600">
                          {mov.type === 'GRN' && `${mov.supplier} • ${mov.items} items`}
                          {mov.type === 'Transfer' && `${mov.from} → ${mov.to}`}
                          {mov.type === 'Adjustment' && `${mov.reason} • ${mov.items} items`}
                          {mov.type === 'Wastage' && `${mov.reason} • ${mov.items} items`}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{mov.time}</div>
                      </div>
                      <div className={`text-sm font-bold ${mov.value > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ${Math.abs(mov.value).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 3: Top Consumed + Top Wastage */}
            <div className="xl:col-span-6 col-span-full">
              <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 h-[420px] flex flex-col">
                <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-base font-bold text-[#0B1220]">Top Consumed Ingredients</h3>
                  <button 
                    onClick={() => onNavigate('consumption')}
                    className="text-sm text-[#F59E0B] hover:text-[#DC8A0A] font-medium flex items-center gap-1"
                  >
                    View All
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto space-y-3">
                  {topConsumed.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-[#0B1220] mb-1">{item.item}</div>
                        <div className="text-xs text-gray-600">{item.consumed}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-[#0B1220] mb-1">${item.value.toLocaleString()}</div>
                        <div className={`text-xs font-medium ${item.trend >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                          {item.trend >= 0 ? '+' : ''}{item.trend}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="xl:col-span-6 col-span-full">
              <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 h-[420px] flex flex-col">
                <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-base font-bold text-[#0B1220]">Top Wastage Items</h3>
                  <button 
                    onClick={() => onNavigate('wastage-report')}
                    className="text-sm text-[#F59E0B] hover:text-[#DC8A0A] font-medium flex items-center gap-1"
                  >
                    View All
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto space-y-3">
                  {topWastage.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-red-50 border border-red-100 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-[#0B1220] mb-1">{item.item}</div>
                        <div className="text-xs text-gray-600">{item.qty} • {item.reason}</div>
                      </div>
                      <div className="text-sm font-bold text-red-600">
                        ${item.value.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 4: Tasks & Approvals */}
            <div className="xl:col-span-12 col-span-full">
              <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-base font-bold text-[#0B1220]">Tasks & Approvals</h3>
                  <button className="text-sm text-[#F59E0B] hover:text-[#DC8A0A] font-medium flex items-center gap-1">
                    View All
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {tasks.map((task, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          task.type === 'GRN' ? 'bg-blue-50' :
                          task.type === 'Count' ? 'bg-purple-50' :
                          task.type === 'Adjustment' ? 'bg-orange-50' :
                          'bg-green-50'
                        }`}>
                          {task.type === 'GRN' && <FileText className="w-4 h-4 text-blue-600" />}
                          {task.type === 'Count' && <ClipboardList className="w-4 h-4 text-purple-600" />}
                          {task.type === 'Adjustment' && <AlertTriangle className="w-4 h-4 text-orange-600" />}
                          {task.type === 'Transfer' && <TruckIcon className="w-4 h-4 text-green-600" />}
                        </div>
                        {task.priority === 'high' && (
                          <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded whitespace-nowrap">
                            High
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-semibold text-[#0B1220] mb-2 line-clamp-2">
                        {task.title}
                      </div>
                      <div className="text-xs text-gray-600">
                        {task.outlet || task.from}
                      </div>
                      {task.value && (
                        <div className="text-sm font-bold text-[#F59E0B] mt-2">
                          ${task.value.toLocaleString()}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
