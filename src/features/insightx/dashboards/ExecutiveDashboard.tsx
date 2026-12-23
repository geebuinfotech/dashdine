import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Receipt,
  Percent,
  AlertCircle,
  Clock,
  CheckCircle,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Info,
  ChevronRight,
  X,
  Download,
  RefreshCw,
  Calendar,
  MapPin,
  Filter,
  Wifi,
  WifiOff,
  Users,
  AlertTriangle,
  FileText,
  CreditCard,
  Utensils,
  LayoutGrid,
  Activity
} from 'lucide-react';

interface DrillPanelData {
  title: string;
  metric: string;
  data: any;
}

export default function ExecutiveDashboard() {
  const [compareMode, setCompareMode] = useState('previous');
  const [selectedOrderTypes, setSelectedOrderTypes] = useState<string[]>(['all']);
  const [selectedPayments, setSelectedPayments] = useState<string[]>(['all']);
  const [selectedShift, setSelectedShift] = useState('all');
  const [selectedKPI, setSelectedKPI] = useState<string | null>(null);
  const [drillPanel, setDrillPanel] = useState<DrillPanelData | null>(null);
  const [showDefinition, setShowDefinition] = useState<string | null>(null);

  const handleKPIDrill = (kpiId: string, title: string, data: any) => {
    setSelectedKPI(kpiId);
    setDrillPanel({ title, metric: kpiId, data });
  };

  const kpis = [
    {
      id: 'net-sales',
      label: 'Net Sales',
      value: 'AED 45,280',
      change: '+12.5%',
      trend: 'up',
      sparkline: [42, 45, 43, 48, 52, 49, 55, 58],
      definition: 'Gross Sales - Discounts - Voids - Refunds',
      drillPath: 'Sales Dashboard → Orders List'
    },
    {
      id: 'gross-sales',
      label: 'Gross Sales',
      value: 'AED 52,840',
      change: '+10.2%',
      trend: 'up',
      sparkline: [48, 50, 47, 52, 56, 54, 60, 63],
      definition: 'Total of all item prices before any deductions',
      drillPath: 'Sales Dashboard → Discounts Breakdown'
    },
    {
      id: 'orders',
      label: 'Orders',
      value: '342',
      change: '+8.5%',
      trend: 'up',
      sparkline: [305, 315, 298, 325, 340, 330, 350, 342],
      definition: 'Total number of completed orders',
      drillPath: 'Order Mix → Orders List'
    },
    {
      id: 'avg-ticket',
      label: 'Avg Ticket',
      value: 'AED 132.50',
      change: '+3.8%',
      trend: 'up',
      sparkline: [125, 128, 127, 130, 135, 132, 138, 133],
      definition: 'Net Sales ÷ Number of Orders',
      drillPath: 'Sales Dashboard → Ticket Distribution'
    },
    {
      id: 'discount',
      label: 'Discount %',
      value: '14.3%',
      change: '-2.1%',
      trend: 'down',
      sparkline: [16, 15.5, 16.2, 15, 14.5, 14.8, 14.2, 14.3],
      definition: 'Total Discounts ÷ Gross Sales × 100',
      drillPath: 'Discounts & Promos → By Staff/Reason/Outlet'
    },
    {
      id: 'voids',
      label: 'Voids & Cancels',
      value: 'AED 1,250',
      change: '+15.2%',
      trend: 'up',
      sparkline: [1000, 1050, 980, 1100, 1200, 1150, 1280, 1250],
      definition: 'Total value of voided and cancelled items',
      drillPath: 'Staff & Control → Voids with Reasons'
    },
    {
      id: 'refunds',
      label: 'Refunds',
      value: 'AED 420',
      change: '+5.8%',
      trend: 'up',
      sparkline: [380, 390, 370, 400, 420, 410, 430, 420],
      definition: 'Total refunds and chargebacks processed',
      drillPath: 'Refunds → Payment-wise + Reasons'
    },
    {
      id: 'food-cost',
      label: 'Food Cost %',
      value: '28.5%',
      change: '-1.2%',
      trend: 'down',
      sparkline: [30, 29.5, 29.8, 29, 28.5, 28.8, 28.3, 28.5],
      definition: 'COGS ÷ Net Sales × 100',
      drillPath: 'Inventory → Theoretical vs Actual'
    }
  ];

  const salesTrendData = [
    { hour: '08:00', sales: 1200, compare: 1100, orders: 12 },
    { hour: '09:00', sales: 2400, compare: 2200, orders: 18 },
    { hour: '10:00', sales: 3100, compare: 2900, orders: 24 },
    { hour: '11:00', sales: 4200, compare: 3800, orders: 32 },
    { hour: '12:00', sales: 6800, compare: 6200, orders: 52 },
    { hour: '13:00', sales: 7200, compare: 6500, orders: 58 },
    { hour: '14:00', sales: 5400, compare: 5100, orders: 42 },
    { hour: '15:00', sales: 3200, compare: 3000, orders: 28 },
    { hour: '16:00', sales: 2800, compare: 2600, orders: 22 },
    { hour: '17:00', sales: 3600, compare: 3300, orders: 30 },
    { hour: '18:00', sales: 5200, compare: 4800, orders: 40 },
    { hour: '19:00', sales: 6400, compare: 5900, orders: 48 },
    { hour: '20:00', sales: 4800, compare: 4500, orders: 36 }
  ];

  const topItems = [
    { item: 'Chicken Biryani', qty: 85, net: 4250, gp: 72 },
    { item: 'Margherita Pizza', qty: 68, net: 3060, gp: 68 },
    { item: 'Caesar Salad', qty: 52, net: 1664, gp: 75 },
    { item: 'Chicken Burger', qty: 48, net: 1824, gp: 65 },
    { item: 'Pasta Carbonara', qty: 42, net: 1764, gp: 70 },
    { item: 'Grilled Steak', qty: 38, net: 2660, gp: 62 },
    { item: 'Fish & Chips', qty: 35, net: 1575, gp: 68 },
    { item: 'Chocolate Lava', qty: 32, net: 960, gp: 78 }
  ];

  const riskFlags = [
    { item: 'Grilled Salmon', issue: 'Low margin', value: '45%', severity: 'high' },
    { item: 'Terminal #3', issue: 'High void rate', value: '8.5%', severity: 'high' },
    { item: 'Caesar Salad', issue: 'High discount', value: '22%', severity: 'medium' },
    { item: 'Margherita Pizza', issue: 'Stockout 2:15 PM', value: '-AED 1,850', severity: 'high' }
  ];

  const staffPerformance = [
    { name: 'Ahmed K.', orders: 58, net: 7200, avgTicket: 124, discount: 12, voids: 2, badge: 'top' },
    { name: 'Sara M.', orders: 52, net: 6800, avgTicket: 131, discount: 15, voids: 1, badge: null },
    { name: 'John D.', orders: 48, net: 5900, avgTicket: 123, discount: 18, voids: 5, badge: 'void' },
    { name: 'Fatima A.', orders: 42, net: 5200, avgTicket: 124, discount: 22, voids: 3, badge: 'discount' }
  ];

  return (
    <div className="space-y-6">
      {/* Sticky Top Filter Bar */}
      <div className="sticky top-0 z-40 bg-white border border-[#E2E8F0] rounded-xl p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          {/* Outlet Switcher */}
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

          {/* Order Type Chips */}
          <div className="flex items-center gap-2 pl-3 border-l border-[#E2E8F0] max-2xl:flex-wrap">
            {['Dine-in', 'Takeaway', 'Delivery', 'Online'].map((type) => (
              <button
                key={type}
                className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedOrderTypes.includes('all') || selectedOrderTypes.includes(type.toLowerCase())
                    ? 'bg-[#0B1220] text-white'
                    : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:border-[#0B1220]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Payment Chips */}
          <div className="flex items-center gap-2 pl-3 border-l border-[#E2E8F0] max-2xl:flex-wrap">
            {['Cash', 'Card', 'Credit', 'Wallet'].map((payment) => (
              <button
                key={payment}
                className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedPayments.includes('all') || selectedPayments.includes(payment.toLowerCase())
                    ? 'bg-[#0B1220] text-white'
                    : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:border-[#0B1220]'
                }`}
              >
                {payment}
              </button>
            ))}
          </div>

          {/* Shift Selector */}
          <select 
            value={selectedShift}
            onChange={(e) => setSelectedShift(e.target.value)}
            className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Shifts</option>
            <option value="shift1">Shift 1 (8AM-4PM)</option>
            <option value="shift2">Shift 2 (4PM-12AM)</option>
            <option value="closed">Closed Sessions Only</option>
          </select>

          <div className="flex-1 min-w-0"></div>

          {/* Last Sync */}
          <div className="flex items-center gap-3 pl-3 border-l border-[#E2E8F0] max-2xl:flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-[#64748B]">Synced 2 min ago</span>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <RefreshCw className="w-4 h-4 text-[#64748B]" />
            </button>
            <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap">
              <Download className="w-4 h-4" />
              Export Daily Pack
            </button>
          </div>
        </div>
      </div>

      {/* Row 1: KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 2xl:grid-cols-8 gap-3">
        {kpis.map((kpi) => {
          const maxSparkline = Math.max(...kpi.sparkline);
          const isSelected = selectedKPI === kpi.id;
          
          return (
            <button
              key={kpi.id}
              onClick={() => handleKPIDrill(kpi.id, kpi.label, { value: kpi.value, trend: kpi.trend })}
              onMouseEnter={() => setShowDefinition(kpi.id)}
              onMouseLeave={() => setShowDefinition(null)}
              className={`bg-white rounded-lg border p-4 hover:shadow-lg transition-all text-left group relative ${
                isSelected ? 'border-[#F59E0B] shadow-md' : 'border-[#E2E8F0]'
              }`}
            >
              {/* Definition Tooltip */}
              {showDefinition === kpi.id && (
                <div className="absolute bottom-full left-0 mb-2 w-64 bg-[#0B1220] text-white p-3 rounded-lg shadow-xl z-50 text-xs">
                  <p className="font-semibold mb-1">{kpi.label}</p>
                  <p className="text-gray-300 mb-2">{kpi.definition}</p>
                  <p className="text-[#F59E0B] text-[10px]">Click to drill: {kpi.drillPath}</p>
                </div>
              )}

              <div className="flex items-start justify-between mb-2 max-sm:flex-wrap gap-y-2">
                <div className="flex items-center gap-1">
                  <span className="text-[10px] text-[#64748B] uppercase tracking-wide">{kpi.label}</span>
                  <Info className="w-3 h-3 text-[#64748B] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className={`text-[10px] font-medium flex items-center gap-0.5 ${
                  kpi.trend === 'up' 
                    ? kpi.label.includes('Void') || kpi.label.includes('Refund') 
                      ? 'text-red-600' 
                      : 'text-green-600'
                    : kpi.label.includes('Discount') || kpi.label.includes('Food Cost')
                      ? 'text-green-600'
                      : 'text-red-600'
                }`}>
                  {kpi.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {kpi.change}
                </span>
              </div>

              <div className="mb-3">
                <p className="text-xl font-bold text-[#0B1220]">{kpi.value}</p>
              </div>

              {/* Mini Sparkline */}
              <div className="flex items-end gap-0.5 h-8">
                {kpi.sparkline.map((val, idx) => (
                  <div
                    key={idx}
                    className="flex-1 bg-[#F59E0B] rounded-sm opacity-60 group-hover:opacity-100 transition-opacity min-w-0"
                    style={{ height: `${(val / maxSparkline) * 100}%` }}
                  />
                ))}
              </div>

              {isSelected && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#F59E0B] rounded-b-lg"></div>
              )}
            </button>
          );
        })}
      </div>

      {/* Row 2: Sales Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend Chart */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Sales Trend</h3>
              <p className="text-sm text-[#64748B]">Hourly breakdown with comparison</p>
            </div>
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <div className="flex gap-1 bg-gray-100 p-1 rounded-lg max-2xl:flex-wrap">
                <button className="px-3 py-1 bg-white rounded text-xs font-medium text-[#0B1220] shadow-sm whitespace-nowrap">Net</button>
                <button className="px-3 py-1 text-xs font-medium text-[#64748B] hover:text-[#0B1220] whitespace-nowrap">Gross</button>
                <button className="px-3 py-1 text-xs font-medium text-[#64748B] hover:text-[#0B1220] whitespace-nowrap">Orders</button>
                <button className="px-3 py-1 text-xs font-medium text-[#64748B] hover:text-[#0B1220] whitespace-nowrap">Avg</button>
              </div>
              <button className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs text-[#0B1220] hover:bg-gray-50 whitespace-nowrap">
                View Drivers
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {salesTrendData.map((data, idx) => {
              const maxSales = Math.max(...salesTrendData.map(d => d.sales));
              const widthPercent = (data.sales / maxSales) * 100;
              const compareWidth = (data.compare / maxSales) * 100;
              
              return (
                <button
                  key={idx}
                  onClick={() => handleKPIDrill('sales-hour', `Sales at ${data.hour}`, data)}
                  className="w-full flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors group"
                >
                  <span className="text-xs text-[#64748B] w-12 font-medium">{data.hour}</span>
                  <div className="flex-1 relative h-10">
                    {/* Compare (grey background) */}
                    <div 
                      className="absolute top-0 left-0 bg-gray-200 h-full rounded-full"
                      style={{ width: `${compareWidth}%` }}
                    />
                    {/* Actual (primary) */}
                    <div 
                      className="absolute top-0 left-0 bg-gradient-to-r from-[#0B1220] to-[#111C33] h-full rounded-full flex items-center justify-end pr-3 transition-all"
                      style={{ width: `${widthPercent}%` }}
                    >
                      <span className="text-xs text-white font-semibold">
                        AED {data.sales.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-[#64748B] w-16">{data.orders} orders</span>
                  <ChevronRight className="w-4 h-4 text-[#64748B] opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Order Mix */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Order Mix</h3>
              <p className="text-sm text-[#64748B]">Revenue by channel</p>
            </div>
            <div className="flex gap-2 max-2xl:flex-wrap">
              <button className="px-3 py-1.5 bg-[#0B1220] text-white rounded-lg text-xs whitespace-nowrap">Stacked</button>
              <button className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs text-[#64748B] whitespace-nowrap">Donut</button>
            </div>
          </div>

          {/* Stacked Bar Visualization */}
          <div className="space-y-6">
            <div className="relative h-64 flex items-end gap-4">
              {[
                { dineIn: 60, takeaway: 25, delivery: 10, online: 5, label: 'Mon' },
                { dineIn: 55, takeaway: 28, delivery: 12, online: 5, label: 'Tue' },
                { dineIn: 58, takeaway: 22, delivery: 15, online: 5, label: 'Wed' },
                { dineIn: 52, takeaway: 30, delivery: 13, online: 5, label: 'Thu' },
                { dineIn: 65, takeaway: 20, delivery: 10, online: 5, label: 'Fri' },
                { dineIn: 70, takeaway: 18, delivery: 8, online: 4, label: 'Sat' },
                { dineIn: 68, takeaway: 20, delivery: 9, online: 3, label: 'Sun' }
              ].map((day, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 min-w-0">
                  <div className="w-full h-48 flex flex-col-reverse rounded-lg overflow-hidden border border-[#E2E8F0]">
                    <div className="bg-[#0B1220]" style={{ height: `${day.dineIn}%` }} title="Dine-in"></div>
                    <div className="bg-[#F59E0B]" style={{ height: `${day.takeaway}%` }} title="Takeaway"></div>
                    <div className="bg-[#10B981]" style={{ height: `${day.delivery}%` }} title="Delivery"></div>
                    <div className="bg-[#8B5CF6]" style={{ height: `${day.online}%` }} title="Online"></div>
                  </div>
                  <span className="text-xs text-[#64748B] font-medium">{day.label}</span>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 max-2xl:flex-wrap">
              {[
                { label: 'Dine-in', color: '#0B1220', value: 'AED 18,500' },
                { label: 'Takeaway', color: '#F59E0B', value: 'AED 12,200' },
                { label: 'Delivery', color: '#10B981', value: 'AED 10,850' },
                { label: 'Online', color: '#8B5CF6', value: 'AED 3,730' }
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleKPIDrill('order-mix', item.label, item)}
                  className="flex items-center gap-2 hover:bg-gray-50 px-2 py-1 rounded transition-colors"
                >
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-xs text-[#0F172A] font-medium">{item.label}</span>
                  <span className="text-xs text-[#64748B]">{item.value}</span>
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
              <span className="text-[#64748B]">Delivery fees collected:</span>
              <span className="text-[#0B1220] font-semibold">AED 850</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Profit & Menu */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Contribution Margin */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <h3 className="text-sm text-[#0B1220] font-semibold">Contribution Margin</h3>
            <button className="text-xs text-[#F59E0B] hover:underline">View Full</button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#64748B]">Net Sales</span>
              <span className="text-lg font-bold text-[#0B1220]">AED 45,280</span>
            </div>
            <div className="h-px bg-[#E2E8F0]"></div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#64748B]">- COGS</span>
              <span className="text-sm text-red-600">-AED 12,905</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#64748B]">- Gateway Fees</span>
              <span className="text-sm text-red-600">-AED 680</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#64748B]">- Aggregator Comm.</span>
              <span className="text-sm text-red-600">-AED 1,625</span>
            </div>
            <div className="h-px bg-[#E2E8F0]"></div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm text-[#0B1220] font-semibold">Gross Profit</span>
              <span className="text-xl font-bold text-green-600">AED 30,070</span>
            </div>
            <div className="text-center py-2 bg-green-50 rounded-lg">
              <span className="text-sm text-green-700 font-semibold">66.4% Margin</span>
            </div>
          </div>
        </div>

        {/* Top Items */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <h3 className="text-sm text-[#0B1220] font-semibold">Top Items Today</h3>
            <button className="text-xs text-[#F59E0B] hover:underline">View All</button>
          </div>

          <div className="space-y-2">
            {topItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleKPIDrill('top-item', item.item, item)}
                className="w-full flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors text-left group"
              >
                <div className="w-6 h-6 bg-[#F59E0B] text-dd-navy rounded-lg flex items-center justify-center text-xs font-bold">
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#0B1220] font-medium truncate">{item.item}</p>
                  <p className="text-[10px] text-[#64748B]">{item.qty} sold</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#0B1220] font-semibold">AED {item.net}</p>
                  <p className="text-[10px] text-green-600">{item.gp}% GP</p>
                </div>
                <ChevronRight className="w-3 h-3 text-[#64748B] opacity-0 group-hover:opacity-100" />
              </button>
            ))}
          </div>
        </div>

        {/* Risk Flags */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <h3 className="text-sm text-[#0B1220] font-semibold">Needs Attention</h3>
            <button className="text-xs text-[#F59E0B] hover:underline">View All</button>
          </div>

          <div className="space-y-3">
            {riskFlags.map((flag, idx) => (
              <button
                key={idx}
                onClick={() => handleKPIDrill('risk-flag', flag.item, flag)}
                className={`w-full p-3 rounded-lg border text-left hover:shadow-md transition-all ${
                  flag.severity === 'high' 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-amber-50 border-amber-200'
                }`}
              >
                <div className="flex items-start gap-2 mb-2">
                  <AlertTriangle className={`w-4 h-4 flex-shrink-0 ${
                    flag.severity === 'high' ? 'text-red-600' : 'text-amber-600'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#0B1220] font-semibold">{flag.item}</p>
                    <p className="text-[10px] text-[#64748B]">{flag.issue}</p>
                  </div>
                  <span className={`text-xs font-bold ${
                    flag.severity === 'high' ? 'text-red-600' : 'text-amber-600'
                  }`}>
                    {flag.value}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Operations & Kitchen Health */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* KDS Speed */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#0B1220]" />
              <h3 className="text-sm text-[#0B1220] font-semibold">Kitchen Speed</h3>
            </div>
            <select className="px-2 py-1 bg-white border border-[#E2E8F0] rounded text-xs">
              <option>All Stations</option>
              <option>Hot Kitchen</option>
              <option>Cold/Salad</option>
              <option>Bar/Drinks</option>
              <option>Dessert</option>
            </select>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#64748B]">Avg KOT Time (P50)</span>
              <span className="text-xl sm:text-2xl font-bold text-[#0B1220]">12.5 min</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#64748B]">P90 (Slow Orders)</span>
              <span className="text-lg font-semibold text-amber-600">18.2 min</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#64748B]">Late Orders (&gt;20min)</span>
              <span className="text-lg font-bold text-red-600">8</span>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0]">
              <p className="text-xs text-[#64748B] mb-2">By Station</p>
              <div className="space-y-2">
                {[
                  { station: 'Hot Kitchen', time: 15, load: 85 },
                  { station: 'Cold/Salad', time: 8, load: 45 },
                  { station: 'Bar', time: 5, load: 60 }
                ].map((s, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-xs text-[#0B1220] w-24">{s.station}</span>
                    <div className="flex-1 bg-gray-100 h-6 rounded-full overflow-hidden min-w-0">
                      <div 
                        className={`h-full flex items-center justify-center text-[10px] font-semibold text-white ${
                          s.load > 80 ? 'bg-red-500' : s.load > 60 ? 'bg-amber-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${s.load}%` }}
                      >
                        {s.time}m
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full mt-4 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-[#0B1220] font-medium">
              View Late Orders →
            </button>
          </div>
        </div>

        {/* Floor Analytics */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-[#0B1220]" />
              <h3 className="text-sm text-[#0B1220] font-semibold">Floor Analytics</h3>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-[#64748B] mb-1">Table Utilization</p>
                <p className="text-xl sm:text-2xl font-bold text-[#0B1220]">68%</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-xs text-[#64748B] mb-1">Avg Turn Time</p>
                <p className="text-xl sm:text-2xl font-bold text-[#0B1220]">45m</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-[#64748B] mb-3">Occupancy Heatmap</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[80, 90, 95, 70, 75, 85, 88, 65, 60, 70, 75, 55, 45, 55, 60, 40].map((val, idx) => (
                  <div
                    key={idx}
                    className="aspect-square rounded flex items-center justify-center text-[10px] font-bold text-white"
                    style={{
                      backgroundColor: 
                        val > 85 ? '#EF4444' :
                        val > 70 ? '#F59E0B' :
                        val > 50 ? '#10B981' :
                        '#94A3B8'
                    }}
                  >
                    {val}%
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between mt-2 text-[10px] text-[#64748B]">
                <span>12PM</span>
                <span>3PM</span>
                <span>6PM</span>
                <span>9PM</span>
              </div>
            </div>

            <button className="w-full px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-[#0B1220] font-medium">
              View Floor Plan →
            </button>
          </div>
        </div>

        {/* Device & Sync Health */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#0B1220]" />
              <h3 className="text-sm text-[#0B1220] font-semibold">Device Health</h3>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { type: 'Printers', online: 8, offline: 1, total: 9 },
              { type: 'KDS Screens', online: 4, offline: 0, total: 4 },
              { type: 'Terminals', online: 6, offline: 1, total: 7 }
            ].map((device, idx) => (
              <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[#0B1220] font-medium">{device.type}</span>
                  <span className="text-xs text-[#64748B]">{device.online}/{device.total}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-white rounded-full h-2 overflow-hidden min-w-0">
                    <div 
                      className="bg-green-500 h-full"
                      style={{ width: `${(device.online / device.total) * 100}%` }}
                    />
                  </div>
                  {device.offline > 0 && (
                    <span className="text-xs text-red-600 font-semibold">{device.offline} offline</span>
                  )}
                </div>
              </div>
            ))}

            <div className="pt-4 border-t border-[#E2E8F0]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#64748B]">Sync Queue</span>
                <span className="text-sm font-semibold text-[#0B1220]">12 pending</span>
              </div>
              <div className="flex items-center gap-2">
                <Wifi className="w-4 h-4 text-green-600" />
                <span className="text-xs text-green-600">All systems operational</span>
              </div>
            </div>

            <button className="w-full px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-[#0B1220] font-medium">
              View Device Status →
            </button>
          </div>
        </div>
      </div>

      {/* Row 5: Staff & Control */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Staff Performance */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#0B1220]" />
              <h3 className="text-sm text-[#0B1220] font-semibold">Staff Performance</h3>
            </div>
            <button className="text-xs text-[#F59E0B] hover:underline">View All Staff</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[805px]">
              <thead className="border-b border-[#E2E8F0]">
                <tr>
                  <th className="text-left py-2 px-2 text-[10px] text-[#64748B] font-medium uppercase">Staff</th>
                  <th className="text-right py-2 px-2 text-[10px] text-[#64748B] font-medium uppercase">Orders</th>
                  <th className="text-right py-2 px-2 text-[10px] text-[#64748B] font-medium uppercase">Net</th>
                  <th className="text-right py-2 px-2 text-[10px] text-[#64748B] font-medium uppercase">Avg</th>
                  <th className="text-right py-2 px-2 text-[10px] text-[#64748B] font-medium uppercase">Disc%</th>
                  <th className="text-right py-2 px-2 text-[10px] text-[#64748B] font-medium uppercase">Voids</th>
                  <th className="py-2 px-2"></th>
                </tr>
              </thead>
              <tbody>
                {staffPerformance.map((staff, idx) => (
                  <tr key={idx} className="border-b border-[#E2E8F0] hover:bg-gray-50 cursor-pointer">
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#0B1220] rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {staff.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-xs text-[#0B1220] font-medium">{staff.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-right text-xs text-[#0B1220]">{staff.orders}</td>
                    <td className="py-3 px-2 text-right text-xs text-[#0B1220] font-semibold">
                      AED {staff.net.toLocaleString()}
                    </td>
                    <td className="py-3 px-2 text-right text-xs text-[#64748B]">AED {staff.avgTicket}</td>
                    <td className="py-3 px-2 text-right">
                      <span className={`text-xs font-medium ${
                        staff.discount > 20 ? 'text-red-600' : staff.discount > 15 ? 'text-amber-600' : 'text-green-600'
                      }`}>
                        {staff.discount}%
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <span className={`text-xs font-medium ${
                        staff.voids > 3 ? 'text-red-600' : 'text-[#64748B]'
                      }`}>
                        {staff.voids}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      {staff.badge === 'top' && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-[10px] font-semibold whitespace-nowrap">TOP</span>
                      )}
                      {staff.badge === 'void' && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-[10px] font-semibold whitespace-nowrap">HIGH VOID</span>
                      )}
                      {staff.badge === 'discount' && (
                        <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-[10px] font-semibold whitespace-nowrap">HIGH DISC</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Exceptions & Approvals */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#0B1220]" />
              <h3 className="text-sm text-[#0B1220] font-semibold">Exceptions & Approvals</h3>
            </div>
            <button className="text-xs text-[#F59E0B] hover:underline">View Audit Log</button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            {[
              { label: 'Price Overrides', count: 12, color: 'amber' },
              { label: 'Manager PIN', count: 28, color: 'blue' },
              { label: 'Void Approvals', count: 8, color: 'red' },
              { label: 'Refund Approvals', count: 3, color: 'purple' }
            ].map((item, idx) => (
              <div key={idx} className={`p-3 bg-${item.color}-50 rounded-lg`}>
                <p className="text-xs text-[#64748B] mb-1">{item.label}</p>
                <p className="text-xl sm:text-2xl font-bold text-[#0B1220]">{item.count}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs text-[#64748B] mb-3 font-medium">Top Void/Cancel Reasons</p>
            <div className="space-y-2">
              {[
                { reason: 'Item not available', count: 18 },
                { reason: 'Customer changed mind', count: 12 },
                { reason: 'Wrong order entry', count: 8 },
                { reason: 'Kitchen delay', count: 5 }
              ].map((reason, idx) => {
                const maxCount = 18;
                const percentage = (reason.count / maxCount) * 100;
                
                return (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#0B1220]">{reason.reason}</span>
                      <span className="text-xs text-[#64748B] font-semibold">{reason.count}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div 
                        className="bg-[#F59E0B] h-full rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Row 6: Finance & Reconciliation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Payment Mix & Cash Position */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#0B1220]" />
              <h3 className="text-sm text-[#0B1220] font-semibold">Cash Position</h3>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-xs text-[#64748B] mb-1">Cash In Hand</p>
              <p className="text-xl sm:text-2xl font-bold text-green-600">AED 18,420</p>
              <p className="text-[10px] text-[#64748B] mt-2">Expected: AED 18,450</p>
              <p className="text-xs text-amber-600 font-medium">Variance: -AED 30</p>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-[#64748B] font-medium">Breakdown</p>
              {[
                { label: 'Cash Sales', amount: 18450, type: 'in' },
                { label: 'Cash Receipts', amount: 1200, type: 'in' },
                { label: 'Cash Drops', amount: -850, type: 'out' },
                { label: 'Payouts', amount: -380, type: 'out' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">{item.label}</span>
                  <span className={`font-semibold ${
                    item.type === 'in' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {item.amount > 0 ? '+' : ''}AED {item.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <button className="w-full px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-[#0B1220] font-medium">
              View Cashbook →
            </button>
          </div>
        </div>

        {/* Settlement Reconciliation */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#0B1220]" />
              <h3 className="text-sm text-[#0B1220] font-semibold">Settlement</h3>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-xs text-[#64748B] mb-1">Approved</p>
                <p className="text-lg font-bold text-green-600">AED 22,660</p>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg">
                <p className="text-xs text-[#64748B] mb-1">Pending</p>
                <p className="text-lg font-bold text-amber-600">AED 1,050</p>
              </div>
            </div>

            <div className="p-3 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#64748B]">Failed</span>
                <span className="text-lg font-bold text-red-600">AED 180</span>
              </div>
              <p className="text-[10px] text-red-600 mt-1">3 transactions need attention</p>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0]">
              <p className="text-xs text-[#64748B] mb-2 font-medium">Mismatches</p>
              <div className="space-y-2">
                {[
                  { issue: 'Not settled', count: 2, amount: 340 },
                  { issue: 'Delayed', count: 4, amount: 710 },
                  { issue: 'Chargebacks', count: 1, amount: 180 }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-xs text-[#0B1220]">{item.issue}</span>
                    <div className="text-right">
                      <p className="text-xs text-red-600 font-semibold">AED {item.amount}</p>
                      <p className="text-[10px] text-[#64748B]">{item.count} txn</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-[#0B1220] font-medium">
              View Settlement Details →
            </button>
          </div>
        </div>

        {/* Tax Snapshot */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-[#0B1220]" />
              <h3 className="text-sm text-[#0B1220] font-semibold">Tax (VAT)</h3>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-xs text-[#64748B] mb-1">VAT Collected</p>
              <p className="text-xl sm:text-2xl font-bold text-[#0B1220]">AED 2,264</p>
              <p className="text-[10px] text-[#64748B] mt-2">5% on AED 45,280</p>
            </div>

            <div className="space-y-2">
              {[
                { label: 'Taxable Sales', amount: 45280 },
                { label: 'Zero-rated', amount: 0 },
                { label: 'Exempt', amount: 0 }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-xs text-[#64748B]">{item.label}</span>
                  <span className="text-xs text-[#0B1220] font-semibold">
                    AED {item.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E2E8F0]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#64748B]">Tax Rate</span>
                <span className="text-sm text-[#0B1220] font-semibold">5%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#64748B]">Filing Period</span>
                <span className="text-xs text-[#0B1220] font-medium">Jan 2026</span>
              </div>
            </div>

            <button className="w-full px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-[#0B1220] font-medium">
              Export VAT Report →
            </button>
          </div>
        </div>
      </div>

      {/* Right-side Drill Panel */}
      {drillPanel && (
        <>
          <div 
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setDrillPanel(null)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-[480px] bg-white shadow-2xl z-50 flex flex-col max-w-full">
            {/* Drawer Header */}
            <div className="p-4 sm:p-6 border-b border-[#E2E8F0] bg-[#0B1220]">
              <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                <h3 className="text-lg text-white font-semibold min-w-0">{drillPanel.title}</h3>
                <button
                  onClick={() => setDrillPanel(null)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#F59E0B] rounded-lg">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Selected Metric</p>
                  <p className="text-xl sm:text-2xl text-white font-bold">{drillPanel.data.value || 'N/A'}</p>
                </div>
              </div>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-[#64748B] mb-3 font-medium">Quick Filters</p>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs hover:border-[#0B1220] whitespace-nowrap">
                      Today
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs hover:border-[#0B1220] whitespace-nowrap">
                      This Week
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs hover:border-[#0B1220] whitespace-nowrap">
                      All Outlets
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-[#0B1220] font-semibold mb-2">Drill-down Path</p>
                  <p className="text-xs text-[#64748B]">
                    This metric drills to detailed source documents including orders, invoices, receipts, and audit logs.
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#64748B] mb-3 font-medium">Related Data</p>
                  <div className="space-y-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="p-3 bg-white border border-[#E2E8F0] rounded-lg hover:border-[#0B1220] transition-colors cursor-pointer">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[#0B1220]">Order #{10000 + i}</span>
                          <span className="text-sm text-[#64748B]">AED {(120 + i * 10).toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] bg-gray-50">
              <button className="w-full px-4 py-3 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg font-semibold transition-colors">
                Open Full Report
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}