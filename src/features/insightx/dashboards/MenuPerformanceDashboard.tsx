import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Receipt,
  Percent,
  AlertTriangle,
  Star,
  Package,
  Search,
  Filter,
  Download,
  Save,
  Calendar,
  ChevronDown,
  MoreVertical,
  X,
  Eye,
  Columns,
  RefreshCw,
  BarChart3,
  PieChart,
  Grid3x3,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight
} from 'lucide-react';
import MenuEngineering from './MenuEngineering';

interface ItemDetail {
  id: string;
  name: string;
  category: string;
  sales: number;
  qty: number;
  avgPrice: number;
  margin: number;
}

type TabType = 'items' | 'categories' | 'modifiers' | 'combos' | 'engineering' | 'promos' | 'pricing';

export default function MenuPerformanceDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('items');
  const [selectedItem, setSelectedItem] = useState<ItemDetail | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [compareMode, setCompareMode] = useState('previous');

  const tabs = [
    { id: 'items', label: 'Items' },
    { id: 'categories', label: 'Categories' },
    { id: 'modifiers', label: 'Modifiers' },
    { id: 'combos', label: 'Combos' },
    { id: 'engineering', label: 'Menu Engineering' },
    { id: 'promos', label: 'Promos' },
    { id: 'pricing', label: 'Price Sense' }
  ];

  const kpiTiles = [
    {
      label: 'Net Sales',
      value: 'AED 285,420',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign
    },
    {
      label: 'Items Sold',
      value: '2,845',
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingBag
    },
    {
      label: 'Orders',
      value: '1,248',
      change: '+6.8%',
      trend: 'up',
      icon: Receipt
    },
    {
      label: 'Avg Price',
      value: 'AED 100.25',
      change: '+4.1%',
      trend: 'up',
      icon: DollarSign
    },
    {
      label: 'Discount %',
      value: '8.5%',
      change: '-1.2%',
      trend: 'down',
      icon: Percent
    },
    {
      label: 'Void %',
      value: '2.8%',
      change: '+0.5%',
      trend: 'up',
      icon: AlertTriangle
    },
    {
      label: 'Contribution Margin',
      value: '68.5%',
      change: '+2.3%',
      trend: 'up',
      icon: TrendingUp
    },
    {
      label: 'Top 10 Share',
      value: '45.2%',
      change: '-1.5%',
      trend: 'down',
      icon: Star
    }
  ];

  const topItems = [
    { name: 'Chicken Biryani', sales: 24500, qty: 285, share: 15.2, cumulative: 15.2 },
    { name: 'Margherita Pizza', sales: 22800, qty: 268, share: 14.1, cumulative: 29.3 },
    { name: 'Caesar Salad', sales: 18600, qty: 245, share: 11.5, cumulative: 40.8 },
    { name: 'Beef Burger', sales: 16200, qty: 225, share: 10.0, cumulative: 50.8 },
    { name: 'Grilled Salmon', sales: 15800, qty: 198, share: 9.8, cumulative: 60.6 },
    { name: 'Pasta Carbonara', sales: 14200, qty: 185, share: 8.8, cumulative: 69.4 },
    { name: 'Tom Yum Soup', sales: 12800, qty: 168, share: 7.9, cumulative: 77.3 },
    { name: 'Chocolate Lava', sales: 10500, qty: 152, share: 6.5, cumulative: 83.8 },
    { name: 'Fish & Chips', sales: 9200, qty: 142, share: 5.7, cumulative: 89.5 },
    { name: 'Tiramisu', sales: 7800, qty: 128, share: 4.8, cumulative: 94.3 }
  ];

  const menuItemsData = [
    { 
      id: '1',
      name: 'Chicken Biryani', 
      category: 'Mains', 
      sales: 24500, 
      qty: 285, 
      orders: 245,
      avgPrice: 86.00, 
      margin: 72.5,
      discount: 8.2,
      voidRate: 1.2,
      quadrant: 'Star'
    },
    { 
      id: '2',
      name: 'Margherita Pizza', 
      category: 'Pizza', 
      sales: 22800, 
      qty: 268, 
      orders: 225,
      avgPrice: 85.00, 
      margin: 68.5,
      discount: 12.5,
      voidRate: 2.1,
      quadrant: 'Star'
    },
    { 
      id: '3',
      name: 'Caesar Salad', 
      category: 'Salads', 
      sales: 18600, 
      qty: 245, 
      orders: 198,
      avgPrice: 76.00, 
      margin: 75.2,
      discount: 5.8,
      voidRate: 0.8,
      quadrant: 'Star'
    },
    { 
      id: '4',
      name: 'Beef Burger', 
      category: 'Burgers', 
      sales: 16200, 
      qty: 225, 
      orders: 185,
      avgPrice: 72.00, 
      margin: 65.0,
      discount: 15.2,
      voidRate: 3.5,
      quadrant: 'Plowhorse'
    },
    { 
      id: '5',
      name: 'Grilled Salmon', 
      category: 'Seafood', 
      sales: 15800, 
      qty: 198, 
      orders: 168,
      avgPrice: 79.80, 
      margin: 58.5,
      discount: 6.2,
      voidRate: 1.8,
      quadrant: 'Puzzle'
    },
    { 
      id: '6',
      name: 'Pasta Carbonara', 
      category: 'Pasta', 
      sales: 14200, 
      qty: 185, 
      orders: 152,
      avgPrice: 76.75, 
      margin: 70.2,
      discount: 9.5,
      voidRate: 2.2,
      quadrant: 'Star'
    },
    { 
      id: '7',
      name: 'Tom Yum Soup', 
      category: 'Soups', 
      sales: 12800, 
      qty: 168, 
      orders: 142,
      avgPrice: 76.20, 
      margin: 78.5,
      discount: 4.2,
      voidRate: 0.5,
      quadrant: 'Plowhorse'
    },
    { 
      id: '8',
      name: 'Chocolate Lava', 
      category: 'Desserts', 
      sales: 10500, 
      qty: 152, 
      orders: 128,
      avgPrice: 69.00, 
      margin: 82.5,
      discount: 3.8,
      voidRate: 0.3,
      quadrant: 'Plowhorse'
    }
  ];

  const exceptions = [
    { item: 'Grilled Salmon', issue: 'Low margin', value: '58.5%', severity: 'high' },
    { item: 'Beef Burger', issue: 'High void rate', value: '3.5%', severity: 'high' },
    { item: 'Margherita Pizza', issue: 'High discount', value: '12.5%', severity: 'medium' },
    { item: 'Seafood Platter', issue: 'Stockout today', value: '-AED 2,850', severity: 'high' },
    { item: 'Club Sandwich', issue: 'Declining trend', value: '-18.5%', severity: 'medium' }
  ];

  const handleItemClick = (item: any) => {
    setSelectedItem(item);
    setDrawerOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* Row 0: Sticky Filter Bar */}
      <div className="sticky top-0 z-40 bg-white border border-[#E2E8F0] rounded-2xl p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          {/* Outlet Selector */}
          <select className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Outlets</option>
            <option>Dubai Marina</option>
            <option>Downtown</option>
            <option>JBR</option>
          </select>

          {/* Date Range */}
          <select className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Today</option>
            <option>Yesterday</option>
            <option>This Week</option>
            <option>This Month</option>
            <option>Custom Range</option>
          </select>

          {/* Compare */}
          <select 
            value={compareMode}
            onChange={(e) => setCompareMode(e.target.value)}
            className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="none">No Comparison</option>
            <option value="previous">vs Previous Period</option>
            <option value="lastweek">vs Same Day Last Week</option>
            <option value="avg4weeks">vs Avg of Last 4 Same Weekdays</option>
          </select>

          {/* Menu Structure */}
          <select className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Categories</option>
            <option>Mains</option>
            <option>Appetizers</option>
            <option>Desserts</option>
            <option>Beverages</option>
          </select>

          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-sm:basis-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
            <input
              type="text"
              placeholder="Search items..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="flex-1 min-w-0"></div>

          {/* Actions */}
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <RefreshCw className="w-4 h-4 text-[#64748B]" />
          </button>
          <button className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Save className="w-4 h-4" />
            Save View
          </button>
          <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Row 1: Tabs */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-2">
        <div className="flex gap-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-[#0B1220] text-white'
                  : 'text-[#64748B] hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Render Menu Engineering when tab is active */}
      {activeTab === 'engineering' && (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl">
          <MenuEngineering />
        </div>
      )}

      {/* Items Tab Content */}
      {activeTab === 'items' && (
        <div className="space-y-4">
          {/* Row 2: KPI Tiles - 12 column grid */}
          <div className="grid grid-cols-12 gap-4">
            {kpiTiles.map((kpi, idx) => {
              const Icon = kpi.icon;
              const isNegativeTrend = 
                kpi.label.includes('Discount') || 
                kpi.label.includes('Void') ||
                (kpi.label === 'Top 10 Share' && kpi.trend === 'down');
              
              return (
                <div
                  key={idx}
                  className="col-span-6 md:col-span-6 lg:col-span-3 bg-white rounded-2xl border border-[#E2E8F0] p-4 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-3 max-sm:flex-wrap gap-y-2">
                    <div className="p-2 bg-[#F59E0B]/10 rounded-lg">
                      <Icon className="w-5 h-5 text-[#F59E0B]" />
                    </div>
                    <span className={`text-xs font-semibold flex items-center gap-1 ${
                      kpi.trend === 'up'
                        ? isNegativeTrend ? 'text-red-600' : 'text-green-600'
                        : isNegativeTrend ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {kpi.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {kpi.change}
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] mb-1">{kpi.label}</p>
                  <p className="text-xl sm:text-2xl font-bold text-[#0B1220]">{kpi.value}</p>
                </div>
              );
            })}
          </div>

          {/* Row 3: Core Charts */}
          <div className="grid grid-cols-12 gap-4">
            {/* Sales Pareto Chart */}
            <div className="col-span-12 lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="text-lg text-[#0B1220] font-semibold">Top Items (80/20 Rule)</h3>
                  <p className="text-sm text-[#64748B]">Cumulative sales contribution</p>
                </div>
                <button className="text-xs text-[#F59E0B] hover:underline">View All</button>
              </div>

              <div className="space-y-2">
                {topItems.map((item, idx) => {
                  const maxSales = topItems[0].sales;
                  const barWidth = (item.sales / maxSales) * 100;
                  const is80Percent = item.cumulative >= 80;
                  
                  return (
                    <button
                      key={idx}
                      onClick={() => handleItemClick(item)}
                      className="w-full group hover:bg-gray-50 p-2 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-xs text-[#64748B] w-4">{idx + 1}</span>
                        <span className="text-sm text-[#0B1220] font-medium flex-1 text-left min-w-0">{item.name}</span>
                        <span className="text-xs text-[#64748B]">{item.qty} sold</span>
                        <span className="text-sm text-[#0B1220] font-semibold w-24 text-right">
                          AED {item.sales.toLocaleString()}
                        </span>
                        <span className={`text-xs font-semibold w-16 text-right ${
                          is80Percent ? 'text-[#F59E0B]' : 'text-[#64748B]'
                        }`}>
                          {item.cumulative.toFixed(1)}%
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#64748B] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="flex items-center gap-3 ml-7">
                        <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden min-w-0">
                          <div
                            className={`h-full ${is80Percent ? 'bg-[#F59E0B]' : 'bg-[#0B1220]'}`}
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                      </div>
                      {idx === 6 && (
                        <div className="mt-2 pt-2 border-t border-[#F59E0B]/30">
                          <p className="text-xs text-[#F59E0B] font-semibold">← 80% of sales from top 7 items</p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Item Trend Chart */}
            <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="text-lg text-[#0B1220] font-semibold">Item Trend</h3>
                  <p className="text-sm text-[#64748B]">Last 7 days</p>
                </div>
                <select className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs">
                  <option>Chicken Biryani</option>
                  <option>Margherita Pizza</option>
                  <option>Caesar Salad</option>
                </select>
              </div>

              <div className="space-y-3">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
                  const values = [3200, 3600, 3400, 3800, 4200, 4500, 4100];
                  const maxValue = Math.max(...values);
                  const value = values[idx];
                  const widthPercent = (value / maxValue) * 100;
                  
                  return (
                    <div key={idx} className="flex items-center gap-3">
                      <span className="text-xs text-[#64748B] w-8">{day}</span>
                      <div className="flex-1 relative h-10 bg-gray-50 rounded-lg overflow-hidden min-w-0">
                        <div
                          className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#0B1220] to-[#111C33] flex items-center justify-end pr-3"
                          style={{ width: `${widthPercent}%` }}
                        >
                          <span className="text-xs text-white font-semibold">
                            AED {value.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs text-[#64748B] w-12 text-right">
                        {Math.round(value / 86)} qty
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                <span className="text-[#64748B]">Avg Daily Sales:</span>
                <span className="text-[#0B1220] font-bold">AED 3,828</span>
              </div>
            </div>
          </div>

          {/* Row 4: Deep Insights */}
          <div className="grid grid-cols-12 gap-4">
            {/* Menu Mix Heatmap */}
            <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg text-[#0B1220] font-semibold">Menu Mix Heatmap</h3>
                  <p className="text-sm text-[#64748B]">Hour × Day performance</p>
                </div>
              </div>

              <div className="space-y-2">
                {['Breakfast', 'Brunch', 'Lunch', 'Tea', 'Dinner', 'Late Night'].map((period, rowIdx) => (
                  <div key={rowIdx} className="flex items-center gap-2">
                    <span className="text-xs text-[#64748B] w-20">{period}</span>
                    <div className="flex-1 flex gap-1 min-w-0">
                      {[45, 60, 75, 85, 95, 90, 80].map((intensity, colIdx) => (
                        <div
                          key={colIdx}
                          className="flex-1 aspect-square rounded flex items-center justify-center text-[10px] font-bold text-white min-w-0"
                          style={{
                            backgroundColor:
                              intensity >= 85 ? '#F59E0B' :
                              intensity >= 70 ? '#0B1220' :
                              intensity >= 50 ? '#64748B' :
                              '#CBD5E1'
                          }}
                        >
                          {intensity}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex items-center gap-2 mt-2">
                  <span className="w-20"></span>
                  <div className="flex-1 flex justify-between text-[10px] text-[#64748B] min-w-0">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                      <span key={day}>{day}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-4 text-xs max-2xl:flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#F59E0B] rounded"></div>
                  <span className="text-[#64748B]">Peak (≥85%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#0B1220] rounded"></div>
                  <span className="text-[#64748B]">High (70-84%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#64748B] rounded"></div>
                  <span className="text-[#64748B]">Medium (50-69%)</span>
                </div>
              </div>
            </div>

            {/* Price vs Volume Scatter */}
            <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg text-[#0B1220] font-semibold">Price vs Volume</h3>
                  <p className="text-sm text-[#64748B]">Positioning analysis</p>
                </div>
              </div>

              <div className="relative h-64 bg-gray-50 rounded-lg p-4">
                {/* Axes */}
                <div className="absolute left-0 bottom-0 top-0 w-px bg-[#E2E8F0]"></div>
                <div className="absolute left-0 bottom-0 right-0 h-px bg-[#E2E8F0]"></div>
                
                {/* Quadrant labels */}
                <div className="absolute top-2 left-2 text-[10px] text-[#64748B]">High Price, Low Vol</div>
                <div className="absolute top-2 right-2 text-[10px] text-[#64748B]">High Price, High Vol</div>
                <div className="absolute bottom-2 left-2 text-[10px] text-[#64748B]">Low Price, Low Vol</div>
                <div className="absolute bottom-2 right-2 text-[10px] text-[#64748B]">Low Price, High Vol</div>

                {/* Data points */}
                {[
                  { x: 75, y: 30, size: 8, label: 'Biryani', color: '#F59E0B' },
                  { x: 70, y: 35, size: 7, label: 'Pizza', color: '#F59E0B' },
                  { x: 65, y: 50, size: 6, label: 'Burger', color: '#0B1220' },
                  { x: 80, y: 25, size: 5, label: 'Salmon', color: '#64748B' },
                  { x: 55, y: 40, size: 4, label: 'Pasta', color: '#0B1220' }
                ].map((point, idx) => (
                  <div
                    key={idx}
                    className="absolute rounded-full cursor-pointer hover:scale-110 transition-transform"
                    style={{
                      left: `${point.x}%`,
                      bottom: `${point.y}%`,
                      width: `${point.size * 4}px`,
                      height: `${point.size * 4}px`,
                      backgroundColor: point.color,
                      transform: 'translate(-50%, 50%)'
                    }}
                    title={point.label}
                  />
                ))}
              </div>

              <div className="mt-4 text-xs text-[#64748B]">
                <p className="flex items-center justify-between">
                  <span>X-axis: Volume (qty)</span>
                  <span>Y-axis: Price (AED)</span>
                </p>
              </div>
            </div>

            {/* Exceptions List */}
            <div className="col-span-12 lg:col-span-3 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg text-[#0B1220] font-semibold">Needs Attention</h3>
                  <p className="text-sm text-[#64748B]">{exceptions.length} issues</p>
                </div>
              </div>

              <div className="space-y-3">
                {exceptions.map((exc, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleItemClick({ id: String(idx), name: exc.item, category: '', sales: 0, qty: 0, avgPrice: 0, margin: 0 })}
                    className={`w-full p-3 rounded-lg border text-left hover:shadow-md transition-all ${
                      exc.severity === 'high'
                        ? 'bg-red-50 border-red-200'
                        : 'bg-amber-50 border-amber-200'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        exc.severity === 'high' ? 'text-red-600' : 'text-amber-600'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[#0B1220] font-semibold truncate">{exc.item}</p>
                        <p className="text-[10px] text-[#64748B] mt-0.5">{exc.issue}</p>
                      </div>
                      <span className={`text-xs font-bold flex-shrink-0 ${
                        exc.severity === 'high' ? 'text-red-600' : 'text-amber-600'
                      }`}>
                        {exc.value}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <button className="w-full mt-4 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-[#0B1220] font-medium">
                View All Exceptions →
              </button>
            </div>
          </div>

          {/* Row 5: Items Table */}
          <div className="col-span-12 bg-white rounded-2xl border border-[#E2E8F0]">
            <div className="p-4 border-b border-[#E2E8F0] flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div>
                <h3 className="text-lg text-[#0B1220] font-semibold">All Items</h3>
                <p className="text-sm text-[#64748B]">{menuItemsData.length} items</p>
              </div>
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Columns className="w-4 h-4 text-[#64748B]" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Filter className="w-4 h-4 text-[#64748B]" />
                </button>
                <button className="px-3 py-1.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg text-xs font-medium whitespace-nowrap">
                  Export Selected
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1200px]">
                <thead className="bg-gray-50 border-b border-[#E2E8F0]">
                  <tr>
                    <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">
                      <input type="checkbox" className="rounded" />
                    </th>
                    <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Item</th>
                    <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Category</th>
                    <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Sales</th>
                    <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Qty</th>
                    <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Orders</th>
                    <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Avg Price</th>
                    <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Margin %</th>
                    <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Disc %</th>
                    <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Void %</th>
                    <th className="text-center py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Quadrant</th>
                    <th className="py-3 px-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {menuItemsData.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-[#E2E8F0] hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleItemClick(item)}
                    >
                      <td className="py-3 px-4">
                        <input
                          type="checkbox"
                          className="rounded"
                          onClick={(e) => e.stopPropagation()}
                        />
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-[#0B1220] font-medium">{item.name}</p>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs text-[#64748B]">{item.category}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="text-sm text-[#0B1220] font-semibold">
                          AED {item.sales.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="text-sm text-[#64748B]">{item.qty}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="text-sm text-[#64748B]">{item.orders}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="text-sm text-[#0B1220]">AED {item.avgPrice.toFixed(2)}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className={`text-sm font-medium ${
                          item.margin >= 70 ? 'text-green-600' : item.margin >= 60 ? 'text-amber-600' : 'text-red-600'
                        }`}>
                          {item.margin.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className={`text-sm font-medium ${
                          item.discount > 10 ? 'text-red-600' : 'text-[#64748B]'
                        }`}>
                          {item.discount.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className={`text-sm font-medium ${
                          item.voidRate > 2 ? 'text-red-600' : 'text-[#64748B]'
                        }`}>
                          {item.voidRate.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`whitespace-nowrap px-2 py-1 rounded-lg text-xs font-semibold ${
                          item.quadrant === 'Star' ? 'bg-green-100 text-green-700' :
                          item.quadrant === 'Plowhorse' ? 'bg-blue-100 text-blue-700' :
                          item.quadrant === 'Puzzle' ? 'bg-amber-100 text-amber-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {item.quadrant}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                          <MoreVertical className="w-4 h-4 text-[#64748B]" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-[#E2E8F0] flex items-center justify-between max-2xl:flex-wrap gap-y-2">
              <span className="text-sm text-[#64748B]">
                Showing {menuItemsData.length} of {menuItemsData.length} items
              </span>
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <button className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-sm hover:bg-gray-50 whitespace-nowrap">
                  Previous
                </button>
                <button className="px-3 py-1.5 bg-[#0B1220] text-white rounded-lg text-sm whitespace-nowrap">
                  1
                </button>
                <button className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-sm hover:bg-gray-50 whitespace-nowrap">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Placeholder for other tabs */}
      {activeTab !== 'items' && activeTab !== 'engineering' && (
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-12 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-[#F59E0B]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-[#F59E0B]" />
            </div>
            <h3 className="text-xl text-[#0B1220] font-semibold mb-2">
              {tabs.find(t => t.id === activeTab)?.label} Coming Soon
            </h3>
            <p className="text-[#64748B]">
              This view is under development and will be available soon.
            </p>
          </div>
        </div>
      )}

      {/* Right Drawer */}
      {drawerOpen && selectedItem && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-[480px] bg-white shadow-2xl z-50 flex flex-col max-w-full">
            {/* Drawer Header */}
            <div className="p-4 sm:p-6 border-b border-[#E2E8F0] bg-[#0B1220]">
              <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                <h3 className="text-lg text-white font-semibold min-w-0">Item Details</h3>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
              <div>
                <p className="text-xl sm:text-2xl text-white font-bold mb-1">{selectedItem.name}</p>
                <p className="text-sm text-gray-300">{selectedItem.category}</p>
              </div>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-6">
                {/* KPIs */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Total Sales</p>
                    <p className="text-xl font-bold text-[#0B1220]">
                      AED {selectedItem.sales?.toLocaleString() || '0'}
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Quantity Sold</p>
                    <p className="text-xl font-bold text-[#0B1220]">{selectedItem.qty || 0}</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Avg Price</p>
                    <p className="text-xl font-bold text-[#0B1220]">
                      AED {selectedItem.avgPrice?.toFixed(2) || '0.00'}
                    </p>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Margin</p>
                    <p className="text-xl font-bold text-green-600">{selectedItem.margin?.toFixed(1) || '0'}%</p>
                  </div>
                </div>

                {/* Trend */}
                <div>
                  <p className="text-sm text-[#0B1220] font-semibold mb-3">7-Day Trend</p>
                  <div className="h-32 bg-gray-50 rounded-lg flex items-end gap-2 p-4">
                    {[42, 48, 45, 52, 58, 55, 62].map((height, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1 min-w-0">
                        <div
                          className="w-full bg-[#F59E0B] rounded-t"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Profitability */}
                <div>
                  <p className="text-sm text-[#0B1220] font-semibold mb-3">Profitability</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-xs text-[#64748B]">Revenue</span>
                      <span className="text-xs text-[#0B1220] font-semibold">AED {selectedItem.sales?.toLocaleString() || '0'}</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-xs text-[#64748B]">COGS</span>
                      <span className="text-xs text-red-600">-AED {Math.round((selectedItem.sales || 0) * 0.3).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                      <span className="text-xs text-[#0B1220] font-semibold">Contribution</span>
                      <span className="text-sm text-green-600 font-bold">AED {Math.round((selectedItem.sales || 0) * 0.7).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Outlet Split */}
                <div>
                  <p className="text-sm text-[#0B1220] font-semibold mb-3">Outlet Performance</p>
                  <div className="space-y-2">
                    {['Dubai Marina', 'Downtown', 'JBR'].map((outlet, idx) => {
                      const values = [45, 35, 20];
                      const value = values[idx];
                      return (
                        <div key={idx}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-[#64748B]">{outlet}</span>
                            <span className="text-xs text-[#0B1220] font-semibold">{value}%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2">
                            <div
                              className="bg-[#0B1220] h-full rounded-full"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] bg-gray-50">
              <div className="flex gap-3 max-sm:flex-wrap">
                <button className="flex-1 px-4 py-3 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Compare
                </button>
                <button className="flex-1 px-4 py-3 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg font-semibold transition-colors whitespace-nowrap">
                  Export Report
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}