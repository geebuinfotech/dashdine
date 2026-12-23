import React, { useState } from 'react';
import {
  Users,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Percent,
  AlertTriangle,
  AlertCircle,
  CreditCard,
  Clock,
  Award,
  TrendingDown as ArrowDown,
  TrendingUp as ArrowUp,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Filter,
  Download,
  Save,
  Calendar,
  RefreshCw,
  ChevronRight,
  X,
  Eye,
  Columns,
  MoreVertical,
  CheckCircle,
  XCircle,
  Shield,
  FileText,
  Printer,
  Banknote
} from 'lucide-react';

interface StaffMember {
  id: string;
  name: string;
  role: string;
  netSales: number;
  orders: number;
  avgTicket: number;
  discount: number;
  voidRate: number;
  refunds: number;
  tips: number;
  variance: number;
  approvals: number;
  status: 'active' | 'inactive';
  lastActivity: string;
}

export default function StaffPerformanceDashboard() {
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [compareMode, setCompareMode] = useState('previous');
  const [selectedShift, setSelectedShift] = useState('all');
  const [selectedRole, setSelectedRole] = useState('all');
  const [rankingMetric, setRankingMetric] = useState('net');
  const [rankingView, setRankingView] = useState<'top' | 'bottom'>('top');

  const kpiTiles = [
    {
      label: 'Net Sales',
      value: 'AED 285,420',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign
    },
    {
      label: 'Orders',
      value: '1,845',
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingCart
    },
    {
      label: 'Avg Ticket',
      value: 'AED 154.70',
      change: '+4.1%',
      trend: 'up',
      icon: TrendingUp
    },
    {
      label: 'Discount %',
      value: '12.5%',
      change: '-1.2%',
      trend: 'down',
      icon: Percent
    },
    {
      label: 'Void/Cancel Rate',
      value: '3.8%',
      change: '+0.5%',
      trend: 'up',
      icon: AlertTriangle
    },
    {
      label: 'Refunds',
      value: 'AED 4,250',
      change: '+2.1%',
      trend: 'up',
      icon: XCircle
    },
    {
      label: 'Tips Collected',
      value: 'AED 12,850',
      change: '+15.3%',
      trend: 'up',
      icon: Award
    },
    {
      label: 'Cash Variance',
      value: 'AED -185',
      change: '-45.2%',
      trend: 'down',
      icon: AlertCircle
    }
  ];

  const staffData: StaffMember[] = [
    {
      id: '1',
      name: 'Ahmed Khan',
      role: 'Senior Waiter',
      netSales: 42500,
      orders: 285,
      avgTicket: 149.12,
      discount: 8.5,
      voidRate: 1.2,
      refunds: 380,
      tips: 2850,
      variance: -15,
      approvals: 12,
      status: 'active',
      lastActivity: '10 min ago'
    },
    {
      id: '2',
      name: 'Sara Martinez',
      role: 'Waiter',
      netSales: 38200,
      orders: 268,
      avgTicket: 142.54,
      discount: 12.5,
      voidRate: 2.8,
      refunds: 520,
      tips: 2420,
      variance: 0,
      approvals: 8,
      status: 'active',
      lastActivity: '5 min ago'
    },
    {
      id: '3',
      name: 'John Davis',
      role: 'Cashier',
      netSales: 35800,
      orders: 245,
      avgTicket: 146.12,
      discount: 15.2,
      voidRate: 4.5,
      refunds: 850,
      tips: 0,
      variance: -125,
      approvals: 22,
      status: 'active',
      lastActivity: '2 min ago'
    },
    {
      id: '4',
      name: 'Fatima Al-Rashid',
      role: 'Senior Waiter',
      netSales: 34200,
      orders: 228,
      avgTicket: 150.00,
      discount: 9.2,
      voidRate: 1.8,
      refunds: 280,
      tips: 2650,
      variance: 0,
      approvals: 6,
      status: 'active',
      lastActivity: '15 min ago'
    },
    {
      id: '5',
      name: 'Michael Chen',
      role: 'Waiter',
      netSales: 32100,
      orders: 215,
      avgTicket: 149.30,
      discount: 18.5,
      voidRate: 5.2,
      refunds: 920,
      tips: 1850,
      variance: 0,
      approvals: 18,
      status: 'active',
      lastActivity: '8 min ago'
    },
    {
      id: '6',
      name: 'Layla Hassan',
      role: 'Cashier',
      netSales: 28600,
      orders: 198,
      avgTicket: 144.44,
      discount: 11.2,
      voidRate: 2.5,
      refunds: 450,
      tips: 0,
      variance: -45,
      approvals: 14,
      status: 'active',
      lastActivity: '20 min ago'
    },
    {
      id: '7',
      name: 'Omar Ibrahim',
      role: 'Waiter',
      netSales: 26400,
      orders: 182,
      avgTicket: 145.05,
      discount: 10.8,
      voidRate: 2.2,
      refunds: 320,
      tips: 1980,
      variance: 0,
      approvals: 9,
      status: 'active',
      lastActivity: '30 min ago'
    },
    {
      id: '8',
      name: 'Emma Wilson',
      role: 'Supervisor',
      netSales: 24800,
      orders: 168,
      avgTicket: 147.62,
      discount: 7.5,
      voidRate: 1.5,
      refunds: 180,
      tips: 1650,
      variance: 0,
      approvals: 35,
      status: 'active',
      lastActivity: '12 min ago'
    }
  ];

  const topStaff = [...staffData].sort((a, b) => {
    switch (rankingMetric) {
      case 'net': return b.netSales - a.netSales;
      case 'orders': return b.orders - a.orders;
      case 'avgTicket': return b.avgTicket - a.avgTicket;
      case 'tips': return b.tips - a.tips;
      case 'discount': return a.discount - b.discount;
      case 'void': return a.voidRate - b.voidRate;
      default: return b.netSales - a.netSales;
    }
  }).slice(0, 10);

  const bottomStaff = [...staffData].sort((a, b) => {
    switch (rankingMetric) {
      case 'net': return a.netSales - b.netSales;
      case 'orders': return a.orders - b.orders;
      case 'avgTicket': return a.avgTicket - b.avgTicket;
      case 'tips': return a.tips - b.tips;
      case 'discount': return b.discount - a.discount;
      case 'void': return b.voidRate - a.voidRate;
      default: return a.netSales - b.netSales;
    }
  }).slice(0, 10);

  const voidReasons = [
    { reason: 'Item not available', count: 42, amount: 2850 },
    { reason: 'Customer changed mind', count: 28, amount: 1920 },
    { reason: 'Wrong order entry', count: 18, amount: 1240 },
    { reason: 'Kitchen delay', count: 12, amount: 850 },
    { reason: 'Price dispute', count: 8, amount: 680 }
  ];

  const handleStaffClick = (staff: StaffMember) => {
    setSelectedStaff(staff);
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

          {/* Shift/Session */}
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

          {/* Role Filter */}
          <select 
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Roles</option>
            <option value="waiter">Waiter</option>
            <option value="cashier">Cashier</option>
            <option value="supervisor">Supervisor</option>
            <option value="manager">Manager</option>
          </select>

          {/* Staff Selector */}
          <select className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Staff</option>
            <option>Ahmed Khan</option>
            <option>Sara Martinez</option>
            <option>John Davis</option>
          </select>

          {/* Order Type Chips */}
          <div className="flex items-center gap-2 pl-3 border-l border-[#E2E8F0] max-2xl:flex-wrap">
            {['Dine-in', 'Takeaway', 'Delivery', 'Online'].map((type) => (
              <button
                key={type}
                className="px-3 py-1.5 bg-white border border-[#E2E8F0] text-[#64748B] rounded-lg text-xs font-medium hover:border-[#0B1220] transition-all whitespace-nowrap"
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
                className="px-3 py-1.5 bg-white border border-[#E2E8F0] text-[#64748B] rounded-lg text-xs font-medium hover:border-[#0B1220] transition-all whitespace-nowrap"
              >
                {payment}
              </button>
            ))}
          </div>

          <div className="flex-1 min-w-0"></div>

          {/* Toggles */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded" defaultChecked />
            <span className="text-xs text-[#64748B]">Include Voids</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded" defaultChecked />
            <span className="text-xs text-[#64748B]">Include Discounts</span>
          </label>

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

      {/* Row 1: KPI Tiles */}
      <div className="grid grid-cols-12 gap-4">
        {kpiTiles.map((kpi, idx) => {
          const Icon = kpi.icon;
          const isNegativeTrend = 
            kpi.label.includes('Discount') || 
            kpi.label.includes('Void') ||
            kpi.label.includes('Refund') ||
            (kpi.label.includes('Variance') && kpi.trend === 'up');
          
          return (
            <div
              key={idx}
              className="col-span-6 md:col-span-6 lg:col-span-3 bg-white rounded-2xl border border-[#E2E8F0] p-4 hover:shadow-lg transition-all cursor-pointer"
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

      {/* Row 2: Ranking + Trend */}
      <div className="grid grid-cols-12 gap-4">
        {/* Staff Ranking */}
        <div className="col-span-12 lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Staff Ranking</h3>
              <p className="text-sm text-[#64748B]">Performance leaderboard</p>
            </div>
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <select
                value={rankingMetric}
                onChange={(e) => setRankingMetric(e.target.value)}
                className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs"
              >
                <option value="net">Net Sales</option>
                <option value="orders">Orders</option>
                <option value="avgTicket">Avg Ticket</option>
                <option value="tips">Tips</option>
                <option value="discount">Discount %</option>
                <option value="void">Void %</option>
              </select>
              <div className="flex gap-1 bg-gray-100 p-1 rounded-lg max-2xl:flex-wrap">
                <button
                  onClick={() => setRankingView('top')}
                  className={`whitespace-nowrap px-3 py-1 rounded text-xs font-medium ${
                    rankingView === 'top' ? 'bg-white shadow-sm text-[#0B1220]' : 'text-[#64748B]'
                  }`}
                >
                  Top 10
                </button>
                <button
                  onClick={() => setRankingView('bottom')}
                  className={`whitespace-nowrap px-3 py-1 rounded text-xs font-medium ${
                    rankingView === 'bottom' ? 'bg-white shadow-sm text-[#0B1220]' : 'text-[#64748B]'
                  }`}
                >
                  Bottom 10
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {(rankingView === 'top' ? topStaff : bottomStaff).map((staff, idx) => {
              const maxValue = rankingView === 'top' ? topStaff[0].netSales : bottomStaff[bottomStaff.length - 1].netSales;
              const currentValue = rankingMetric === 'net' ? staff.netSales :
                                   rankingMetric === 'orders' ? staff.orders * 100 :
                                   rankingMetric === 'avgTicket' ? staff.avgTicket * 100 :
                                   rankingMetric === 'tips' ? staff.tips :
                                   rankingMetric === 'discount' ? staff.discount * 1000 :
                                   staff.voidRate * 1000;
              
              const barWidth = (currentValue / maxValue) * 100;
              
              return (
                <button
                  key={staff.id}
                  onClick={() => handleStaffClick(staff)}
                  className="w-full group hover:bg-gray-50 p-2 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3 mb-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                      idx === 0 && rankingView === 'top' ? 'bg-[#F59E0B]' :
                      idx === 1 && rankingView === 'top' ? 'bg-[#64748B]' :
                      idx === 2 && rankingView === 'top' ? 'bg-[#CD7F32]' :
                      'bg-[#0B1220]'
                    }`}>
                      {idx + 1}
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <p className="text-sm text-[#0B1220] font-medium">{staff.name}</p>
                      <p className="text-xs text-[#64748B]">{staff.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#0B1220] font-bold">
                        {rankingMetric === 'net' ? `AED ${staff.netSales.toLocaleString()}` :
                         rankingMetric === 'orders' ? `${staff.orders} orders` :
                         rankingMetric === 'avgTicket' ? `AED ${staff.avgTicket.toFixed(2)}` :
                         rankingMetric === 'tips' ? `AED ${staff.tips.toLocaleString()}` :
                         rankingMetric === 'discount' ? `${staff.discount}%` :
                         `${staff.voidRate}%`}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#64748B] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex items-center gap-3 ml-11">
                    <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden min-w-0">
                      <div
                        className={`h-full ${
                          idx === 0 && rankingView === 'top' ? 'bg-[#F59E0B]' : 'bg-[#0B1220]'
                        }`}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Staff Trend */}
        <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Staff Trend</h3>
              <p className="text-sm text-[#64748B]">Top 5 performers over time</p>
            </div>
            <select className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs">
              <option>Net Sales</option>
              <option>Orders</option>
              <option>Avg Ticket</option>
            </select>
          </div>

          <div className="space-y-4">
            {topStaff.slice(0, 5).map((staff, staffIdx) => {
              const colors = ['#F59E0B', '#0B1220', '#64748B', '#10B981', '#8B5CF6'];
              const trendData = [4200, 4500, 4300, 4800, 5200, 4900, 5400];
              
              return (
                <div key={staff.id}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: colors[staffIdx] }}
                      />
                      <span className="text-xs text-[#0B1220] font-medium">{staff.name}</span>
                    </div>
                    <span className="text-xs text-[#64748B]">AED {staff.netSales.toLocaleString()}</span>
                  </div>
                  <div className="flex items-end gap-1 h-16">
                    {trendData.map((value, idx) => {
                      const maxValue = Math.max(...trendData);
                      const height = (value / maxValue) * 100;
                      return (
                        <div
                          key={idx}
                          className="flex-1 rounded-t cursor-pointer hover:opacity-80 transition-opacity min-w-0"
                          style={{ 
                            height: `${height}%`,
                            backgroundColor: colors[staffIdx]
                          }}
                          title={`Day ${idx + 1}: AED ${value}`}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>
      </div>

      {/* Row 3: Controls & Risk */}
      <div className="grid grid-cols-12 gap-4">
        {/* Discount Behavior */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Discount Behavior</h3>
              <p className="text-sm text-[#64748B]">By type & staff</p>
            </div>
          </div>

          <div className="space-y-3">
            {staffData.slice(0, 6).map((staff, idx) => (
              <div key={staff.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-[#0B1220]">{staff.name}</span>
                  <span className="text-xs text-[#64748B] font-semibold">{staff.discount}%</span>
                </div>
                <div className="flex h-6 rounded-full overflow-hidden bg-gray-100">
                  <div
                    className="bg-[#F59E0B] flex items-center justify-center"
                    style={{ width: `${(staff.discount / 3)}%` }}
                    title="Manual"
                  >
                    <span className="text-[10px] text-white font-semibold">M</span>
                  </div>
                  <div
                    className="bg-[#0B1220] flex items-center justify-center"
                    style={{ width: `${(staff.discount / 3)}%` }}
                    title="Promo"
                  >
                    <span className="text-[10px] text-white font-semibold">P</span>
                  </div>
                  <div
                    className="bg-[#64748B] flex items-center justify-center"
                    style={{ width: `${(staff.discount / 3)}%` }}
                    title="Coupon"
                  >
                    <span className="text-[10px] text-white font-semibold">C</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center gap-4 text-xs max-2xl:flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#F59E0B] rounded"></div>
              <span className="text-[#64748B]">Manual</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#0B1220] rounded"></div>
              <span className="text-[#64748B]">Promo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#64748B] rounded"></div>
              <span className="text-[#64748B]">Coupon</span>
            </div>
          </div>
        </div>

        {/* Voids & Cancellations */}
        <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Voids & Cancellations</h3>
              <p className="text-sm text-[#64748B]">By staff & reason</p>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {staffData.slice(0, 5).map((staff) => {
              const voidItems = Math.round(staff.voidRate * 10);
              const cancelOrders = Math.round(staff.voidRate * 5);
              const total = voidItems + cancelOrders;
              
              return (
                <div key={staff.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#0B1220]">{staff.name}</span>
                    <span className="text-xs text-[#64748B]">{total} items</span>
                  </div>
                  <div className="flex h-8 rounded-lg overflow-hidden">
                    <div
                      className="bg-red-500 flex items-center justify-center"
                      style={{ width: `${(voidItems / total) * 100}%` }}
                    >
                      <span className="text-xs text-white font-semibold">{voidItems}</span>
                    </div>
                    <div
                      className="bg-orange-500 flex items-center justify-center"
                      style={{ width: `${(cancelOrders / total) * 100}%` }}
                    >
                      <span className="text-xs text-white font-semibold">{cancelOrders}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#E2E8F0]">
            <p className="text-xs text-[#64748B] font-medium mb-2">Top Reasons</p>
            <div className="space-y-2">
              {voidReasons.map((reason, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs max-sm:flex-wrap gap-y-2">
                  <span className="text-[#0B1220]">{reason.reason}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#64748B]">{reason.count}</span>
                    <span className="text-red-600 font-semibold">AED {reason.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Approvals & Manager PIN */}
        <div className="col-span-12 lg:col-span-3 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Approvals</h3>
              <p className="text-sm text-[#64748B]">Manager actions</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Price Override', count: 24, icon: DollarSign, color: 'amber' },
              { label: 'Void Approval', count: 18, icon: XCircle, color: 'red' },
              { label: 'Refund Approval', count: 12, icon: AlertCircle, color: 'orange' },
              { label: 'Reprint Receipt', count: 8, icon: Printer, color: 'blue' }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className={`p-3 bg-${item.color}-50 rounded-lg border border-${item.color}-200`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-4 h-4 text-${item.color}-600`} />
                    <span className="text-xs text-[#0B1220] font-medium">{item.label}</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-[#0B1220]">{item.count}</p>
                </div>
              );
            })}
          </div>

          <button className="w-full mt-4 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-[#0B1220] font-medium">
            View Audit Log →
          </button>
        </div>
      </div>

      {/* Row 4: Payments + Shifts */}
      <div className="grid grid-cols-12 gap-4">
        {/* Cashier Payment Mix */}
        <div className="col-span-12 lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Payment Mix & Settlement</h3>
              <p className="text-sm text-[#64748B]">By cashier</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[690px]">
              <thead className="border-b border-[#E2E8F0]">
                <tr>
                  <th className="text-left py-2 px-2 text-xs text-[#64748B] font-semibold">Cashier</th>
                  <th className="text-right py-2 px-2 text-xs text-[#64748B] font-semibold">Cash</th>
                  <th className="text-right py-2 px-2 text-xs text-[#64748B] font-semibold">Card</th>
                  <th className="text-right py-2 px-2 text-xs text-[#64748B] font-semibold">Credit</th>
                  <th className="text-right py-2 px-2 text-xs text-[#64748B] font-semibold">Wallet</th>
                  <th className="text-right py-2 px-2 text-xs text-[#64748B] font-semibold">Variance</th>
                </tr>
              </thead>
              <tbody>
                {staffData.filter(s => s.role.includes('Cashier')).map((staff) => (
                  <tr key={staff.id} className="border-b border-[#E2E8F0] hover:bg-gray-50">
                    <td className="py-3 px-2 text-sm text-[#0B1220] font-medium">{staff.name}</td>
                    <td className="py-3 px-2 text-right text-sm text-[#0B1220]">
                      AED {Math.round(staff.netSales * 0.4).toLocaleString()}
                    </td>
                    <td className="py-3 px-2 text-right text-sm text-[#0B1220]">
                      AED {Math.round(staff.netSales * 0.35).toLocaleString()}
                    </td>
                    <td className="py-3 px-2 text-right text-sm text-[#0B1220]">
                      AED {Math.round(staff.netSales * 0.15).toLocaleString()}
                    </td>
                    <td className="py-3 px-2 text-right text-sm text-[#0B1220]">
                      AED {Math.round(staff.netSales * 0.1).toLocaleString()}
                    </td>
                    <td className="py-3 px-2 text-right">
                      <span className={`text-sm font-semibold ${
                        staff.variance === 0 ? 'text-green-600' :
                        Math.abs(staff.variance) < 50 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                        {staff.variance === 0 ? '—' : `AED ${staff.variance}`}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Shift Summary */}
        <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Shift Summary</h3>
              <p className="text-sm text-[#64748B]">Cash-up & reconciliation</p>
            </div>
            <select className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs">
              <option>Current Shift</option>
              <option>Shift 1</option>
              <option>Shift 2</option>
            </select>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-xs text-[#64748B] mb-1">Expected Cash</p>
              <p className="text-xl sm:text-2xl font-bold text-[#0B1220]">AED 28,450</p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-xs text-[#64748B] mb-1">Counted Cash</p>
              <p className="text-xl sm:text-2xl font-bold text-green-600">AED 28,265</p>
            </div>

            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-xs text-[#64748B] mb-1">Variance</p>
              <p className="text-xl sm:text-2xl font-bold text-amber-600">-AED 185</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-[#64748B] mb-1">Cash Drops</p>
                <p className="text-lg font-bold text-[#0B1220]">AED 850</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-[#64748B] mb-1">Payouts</p>
                <p className="text-lg font-bold text-[#0B1220]">AED 320</p>
              </div>
            </div>
          </div>

          <button className="w-full mt-4 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-[#0B1220] font-medium">
            View Shift Details →
          </button>
        </div>
      </div>

      {/* Row 5: Main Staff Table */}
      <div className="col-span-12 bg-white rounded-2xl border border-[#E2E8F0]">
        <div className="p-4 border-b border-[#E2E8F0] flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h3 className="text-lg text-[#0B1220] font-semibold">All Staff</h3>
            <p className="text-sm text-[#64748B]">{staffData.length} members</p>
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
            <button className="px-3 py-1.5 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg text-xs font-medium whitespace-nowrap">
              Compare (0/5)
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
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Staff</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Orders</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Net Sales</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Avg Ticket</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Disc %</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Void %</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Refunds</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Tips</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Variance</th>
                <th className="text-center py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Status</th>
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Last Active</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {staffData.map((staff) => (
                <tr
                  key={staff.id}
                  className="border-b border-[#E2E8F0] hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleStaffClick(staff)}
                >
                  <td className="py-3 px-4">
                    <input
                      type="checkbox"
                      className="rounded"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#0B1220] rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {staff.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm text-[#0B1220] font-medium">{staff.name}</p>
                        <p className="text-xs text-[#64748B]">{staff.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right text-sm text-[#0B1220]">{staff.orders}</td>
                  <td className="py-3 px-4 text-right text-sm text-[#0B1220] font-semibold">
                    AED {staff.netSales.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right text-sm text-[#64748B]">
                    AED {staff.avgTicket.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className={`text-sm font-medium ${
                      staff.discount > 15 ? 'text-red-600' : staff.discount > 10 ? 'text-amber-600' : 'text-green-600'
                    }`}>
                      {staff.discount.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className={`text-sm font-medium ${
                      staff.voidRate > 3 ? 'text-red-600' : staff.voidRate > 2 ? 'text-amber-600' : 'text-green-600'
                    }`}>
                      {staff.voidRate.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-sm text-red-600 font-medium">
                    AED {staff.refunds}
                  </td>
                  <td className="py-3 px-4 text-right text-sm text-green-600 font-semibold">
                    {staff.tips > 0 ? `AED ${staff.tips.toLocaleString()}` : '—'}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className={`text-sm font-semibold ${
                      staff.variance === 0 ? 'text-green-600' :
                      Math.abs(staff.variance) < 50 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {staff.variance === 0 ? '—' : `AED ${staff.variance}`}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`whitespace-nowrap px-2 py-1 rounded-lg text-xs font-semibold ${
                      staff.status === 'active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {staff.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-[#64748B]">{staff.lastActivity}</td>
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
            Showing {staffData.length} of {staffData.length} staff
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

      {/* Right Drawer - Staff Detail */}
      {drawerOpen && selectedStaff && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-[480px] bg-white shadow-2xl z-50 flex flex-col max-w-full">
            {/* Drawer Header */}
            <div className="p-4 sm:p-6 border-b border-[#E2E8F0] bg-[#0B1220]">
              <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                <h3 className="text-lg text-white font-semibold min-w-0">Staff Details</h3>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#F59E0B] rounded-full flex items-center justify-center text-dd-navy text-xl sm:text-2xl font-bold">
                  {selectedStaff.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-xl sm:text-2xl text-white font-bold">{selectedStaff.name}</p>
                  <p className="text-sm text-gray-300">{selectedStaff.role}</p>
                </div>
              </div>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-6">
                {/* KPIs Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Net Sales</p>
                    <p className="text-xl font-bold text-[#0B1220]">
                      AED {selectedStaff.netSales.toLocaleString()}
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Orders</p>
                    <p className="text-xl font-bold text-[#0B1220]">{selectedStaff.orders}</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Avg Ticket</p>
                    <p className="text-xl font-bold text-[#0B1220]">
                      AED {selectedStaff.avgTicket.toFixed(2)}
                    </p>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Tips</p>
                    <p className="text-xl font-bold text-green-600">
                      AED {selectedStaff.tips.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Trend Chart */}
                <div>
                  <p className="text-sm text-[#0B1220] font-semibold mb-3">7-Day Trend</p>
                  <div className="h-32 bg-gray-50 rounded-lg flex items-end gap-2 p-4">
                    {[38, 42, 40, 45, 48, 46, 52].map((height, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1 min-w-0">
                        <div
                          className="w-full bg-[#F59E0B] rounded-t"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Discount Diagnostics */}
                <div>
                  <p className="text-sm text-[#0B1220] font-semibold mb-3">Discount Breakdown</p>
                  <div className="space-y-2">
                    {[
                      { type: 'Manual Discounts', amount: 1850, count: 12 },
                      { type: 'Promo Applied', amount: 1420, count: 18 },
                      { type: 'Coupon Codes', amount: 680, count: 8 }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-xs text-[#64748B]">{item.type}</span>
                        <div className="text-right">
                          <p className="text-xs text-[#0B1220] font-semibold">AED {item.amount}</p>
                          <p className="text-[10px] text-[#64748B]">{item.count} times</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Voids & Cancels */}
                <div>
                  <p className="text-sm text-[#0B1220] font-semibold mb-3">Voids & Cancellations</p>
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-[#64748B]">Total Voids</span>
                      <span className="text-lg font-bold text-red-600">
                        {Math.round(selectedStaff.voidRate * 10)} items
                      </span>
                    </div>
                    <div className="space-y-1">
                      {['Item unavailable', 'Customer request', 'Wrong entry'].map((reason, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs">
                          <span className="text-[#0B1220]">{reason}</span>
                          <span className="text-red-600">{Math.round(Math.random() * 5) + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Payment Mix (if cashier) */}
                {selectedStaff.role.includes('Cashier') && (
                  <div>
                    <p className="text-sm text-[#0B1220] font-semibold mb-3">Payment Mix</p>
                    <div className="space-y-2">
                      {[
                        { method: 'Cash', amount: selectedStaff.netSales * 0.4, color: 'green' },
                        { method: 'Card', amount: selectedStaff.netSales * 0.35, color: 'blue' },
                        { method: 'Credit', amount: selectedStaff.netSales * 0.15, color: 'purple' },
                        { method: 'Wallet', amount: selectedStaff.netSales * 0.1, color: 'orange' }
                      ].map((payment, idx) => (
                        <div key={idx}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-[#64748B]">{payment.method}</span>
                            <span className="text-xs text-[#0B1220] font-semibold">
                              AED {Math.round(payment.amount).toLocaleString()}
                            </span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2">
                            <div
                              className={`bg-${payment.color}-500 h-full rounded-full`}
                              style={{ width: `${(payment.amount / selectedStaff.netSales) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Drill Links */}
                <div className="pt-4 border-t border-[#E2E8F0]">
                  <p className="text-xs text-[#64748B] mb-3 font-semibold">Drill to Documents</p>
                  <div className="space-y-2">
                    {['Orders List', 'Void Logs', 'Refund Records', 'Manager Approvals'].map((link, idx) => (
                      <button
                        key={idx}
                        className="w-full flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <span className="text-xs text-[#0B1220]">{link}</span>
                        <ChevronRight className="w-4 h-4 text-[#64748B]" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] bg-gray-50">
              <div className="flex gap-3 max-sm:flex-wrap">
                <button className="flex-1 px-4 py-3 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Open Full Details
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
