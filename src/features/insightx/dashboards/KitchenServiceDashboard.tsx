import React, { useState } from 'react';
import {
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Timer,
  Flame,
  RotateCcw,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Filter,
  Download,
  Save,
  RefreshCw,
  ChevronRight,
  X,
  Columns,
  MoreVertical,
  ChefHat,
  Utensils,
  Coffee,
  IceCream,
  Beer,
  MapPin,
  User,
  FileText,
  AlertCircle
} from 'lucide-react';

interface TicketDetail {
  id: string;
  orderNo: string;
  orderType: string;
  table?: string;
  station: string;
  kotSent: string;
  prepStart: string;
  readyTime: string;
  servedTime?: string;
  kotDuration: number;
  isLate: boolean;
  isRefire: boolean;
  isCancelled: boolean;
  chef?: string;
  waiter?: string;
}

export default function KitchenServiceDashboard() {
  const [selectedTicket, setSelectedTicket] = useState<TicketDetail | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [compareMode, setCompareMode] = useState('previous');
  const [selectedStation, setSelectedStation] = useState('all');
  const [selectedMealPeriod, setSelectedMealPeriod] = useState('all');
  const [trendView, setTrendView] = useState<'hour' | 'day'>('hour');

  const kpiTiles = [
    {
      label: 'Avg KOT Time (P50)',
      value: '12.5 min',
      change: '-2.1%',
      trend: 'down',
      icon: Clock
    },
    {
      label: 'P90 KOT Time',
      value: '18.2 min',
      change: '+1.5%',
      trend: 'up',
      icon: AlertTriangle
    },
    {
      label: 'Orders Completed',
      value: '342',
      change: '+8.5%',
      trend: 'up',
      icon: CheckCircle
    },
    {
      label: 'Late Orders %',
      value: '12.8%',
      change: '+2.3%',
      trend: 'up',
      icon: AlertCircle
    },
    {
      label: 'Ticket-to-KOT',
      value: '2.8 min',
      change: '-0.5%',
      trend: 'down',
      icon: Timer
    },
    {
      label: 'KOT-to-Serve',
      value: '15.2 min',
      change: '+1.2%',
      trend: 'up',
      icon: Utensils
    },
    {
      label: 'Re-fire / Reprint',
      value: '18',
      change: '+5.2%',
      trend: 'up',
      icon: RotateCcw
    },
    {
      label: 'Cancel After KOT',
      value: '8',
      change: '-15.5%',
      trend: 'down',
      icon: XCircle
    }
  ];

  const kotTrendData = [
    { time: '08:00', p50: 10, p90: 15, compare: 11 },
    { time: '09:00', p50: 11, p90: 16, compare: 12 },
    { time: '10:00', p50: 12, p90: 17, compare: 13 },
    { time: '11:00', p50: 13, p90: 18, compare: 14 },
    { time: '12:00', p50: 15, p90: 22, compare: 16 },
    { time: '13:00', p50: 16, p90: 24, compare: 17 },
    { time: '14:00', p50: 14, p90: 20, compare: 15 },
    { time: '15:00', p50: 12, p90: 18, compare: 13 },
    { time: '16:00', p50: 11, p90: 16, compare: 12 },
    { time: '17:00', p50: 13, p90: 19, compare: 14 },
    { time: '18:00', p50: 14, p90: 21, compare: 15 },
    { time: '19:00', p50: 16, p90: 23, compare: 17 },
    { time: '20:00', p50: 15, p90: 22, compare: 16 }
  ];

  const stationData = [
    { station: 'Hot Kitchen', orders: 145, avgKot: 15.5, load: 85, icon: Flame },
    { station: 'Grill', orders: 98, avgKot: 18.2, load: 92, icon: ChefHat },
    { station: 'Cold/Salad', orders: 75, avgKot: 8.5, load: 45, icon: Coffee },
    { station: 'Dessert', orders: 52, avgKot: 10.2, load: 38, icon: IceCream },
    { station: 'Bar/Drinks', orders: 88, avgKot: 5.2, load: 52, icon: Beer }
  ];

  const slowestItems = [
    { item: 'Grilled Ribeye Steak', avgPrep: 22.5, p90: 28, qty: 42, station: 'Grill', trend: 'up' },
    { item: 'Seafood Paella', avgPrep: 20.8, p90: 26, qty: 28, station: 'Hot Kitchen', trend: 'up' },
    { item: 'Lobster Thermidor', avgPrep: 19.5, p90: 24, qty: 18, station: 'Hot Kitchen', trend: 'stable' },
    { item: 'Beef Wellington', avgPrep: 18.2, p90: 23, qty: 15, station: 'Grill', trend: 'down' },
    { item: 'Rack of Lamb', avgPrep: 17.5, p90: 22, qty: 32, station: 'Grill', trend: 'up' },
    { item: 'Duck Confit', avgPrep: 16.8, p90: 21, qty: 24, station: 'Hot Kitchen', trend: 'stable' },
    { item: 'Fresh Pasta Carbonara', avgPrep: 16.2, p90: 20, qty: 45, station: 'Hot Kitchen', trend: 'stable' }
  ];

  const refireReasons = [
    { reason: 'Overcooked', count: 8, percentage: 44 },
    { reason: 'Wrong item sent', count: 4, percentage: 22 },
    { reason: 'Missing modifier', count: 3, percentage: 17 },
    { reason: 'Customer complaint', count: 2, percentage: 11 },
    { reason: 'Cold food', count: 1, percentage: 6 }
  ];

  const ticketData: TicketDetail[] = [
    {
      id: '1',
      orderNo: 'ORD-1045',
      orderType: 'Dine-in',
      table: 'T-12',
      station: 'Grill',
      kotSent: '12:15 PM',
      prepStart: '12:17 PM',
      readyTime: '12:33 PM',
      servedTime: '12:35 PM',
      kotDuration: 18,
      isLate: false,
      isRefire: false,
      isCancelled: false,
      chef: 'Chef Ahmed',
      waiter: 'Sara M.'
    },
    {
      id: '2',
      orderNo: 'ORD-1046',
      orderType: 'Delivery',
      station: 'Hot Kitchen',
      kotSent: '12:20 PM',
      prepStart: '12:21 PM',
      readyTime: '12:42 PM',
      servedTime: '12:44 PM',
      kotDuration: 22,
      isLate: true,
      isRefire: false,
      isCancelled: false,
      chef: 'Chef John',
      waiter: 'N/A'
    },
    {
      id: '3',
      orderNo: 'ORD-1047',
      orderType: 'Dine-in',
      table: 'T-08',
      station: 'Cold/Salad',
      kotSent: '12:25 PM',
      prepStart: '12:26 PM',
      readyTime: '12:34 PM',
      servedTime: '12:36 PM',
      kotDuration: 9,
      isLate: false,
      isRefire: false,
      isCancelled: false,
      chef: 'Chef Fatima',
      waiter: 'Omar K.'
    },
    {
      id: '4',
      orderNo: 'ORD-1048',
      orderType: 'Takeaway',
      station: 'Grill',
      kotSent: '12:30 PM',
      prepStart: '12:32 PM',
      readyTime: '12:56 PM',
      kotDuration: 26,
      isLate: true,
      isRefire: true,
      isCancelled: false,
      chef: 'Chef Ahmed',
      waiter: 'N/A'
    },
    {
      id: '5',
      orderNo: 'ORD-1049',
      orderType: 'Dine-in',
      table: 'T-15',
      station: 'Bar',
      kotSent: '12:35 PM',
      prepStart: '12:35 PM',
      readyTime: '12:40 PM',
      servedTime: '12:42 PM',
      kotDuration: 5,
      isLate: false,
      isRefire: false,
      isCancelled: false,
      chef: 'Bartender Mike',
      waiter: 'Emma W.'
    },
    {
      id: '6',
      orderNo: 'ORD-1050',
      orderType: 'Online',
      station: 'Hot Kitchen',
      kotSent: '12:40 PM',
      prepStart: '12:43 PM',
      readyTime: '1:05 PM',
      kotDuration: 25,
      isLate: true,
      isRefire: false,
      isCancelled: false,
      chef: 'Chef John',
      waiter: 'N/A'
    }
  ];

  const exceptions = [
    { issue: 'Station Grill P90 > 18m', value: '22.5m avg', severity: 'high' },
    { issue: 'High cancel-after-KOT in Delivery', value: '8 orders', severity: 'high' },
    { issue: 'Re-fire spike 2–3PM', value: '12 incidents', severity: 'medium' },
    { issue: 'Cold station understaffed', value: '2 pending', severity: 'medium' }
  ];

  const handleTicketClick = (ticket: TicketDetail) => {
    setSelectedTicket(ticket);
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

          {/* Service Mode Chips */}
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

          {/* Meal Period */}
          <select 
            value={selectedMealPeriod}
            onChange={(e) => setSelectedMealPeriod(e.target.value)}
            className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Periods</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="late">Late Night</option>
          </select>

          {/* Station/Section Filter */}
          <select 
            value={selectedStation}
            onChange={(e) => setSelectedStation(e.target.value)}
            className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Stations</option>
            <option value="hot">Hot Kitchen</option>
            <option value="cold">Cold/Salad</option>
            <option value="grill">Grill</option>
            <option value="bar">Bar/Drinks</option>
            <option value="dessert">Dessert</option>
          </select>

          {/* Order Priority */}
          <select className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Priority</option>
            <option>Normal</option>
            <option>Rush</option>
          </select>

          <div className="flex-1 min-w-0"></div>

          {/* Toggles */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded" defaultChecked />
            <span className="text-xs text-[#64748B]">Include Cancelled</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded" defaultChecked />
            <span className="text-xs text-[#64748B]">Include Re-fires</span>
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
            kpi.label.includes('Late') || 
            kpi.label.includes('Re-fire') ||
            kpi.label.includes('P90') ||
            (kpi.label.includes('KOT-to-Serve') && kpi.trend === 'up');
          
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

      {/* Row 2: Core Speed Analytics */}
      <div className="grid grid-cols-12 gap-4">
        {/* KOT Time Trend */}
        <div className="col-span-12 lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">KOT Time Trend</h3>
              <p className="text-sm text-[#64748B]">P50 & P90 performance</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex gap-1 bg-gray-100 p-1 rounded-lg max-2xl:flex-wrap">
                <button
                  onClick={() => setTrendView('hour')}
                  className={`whitespace-nowrap px-3 py-1 rounded text-xs font-medium ${
                    trendView === 'hour' ? 'bg-white shadow-sm text-[#0B1220]' : 'text-[#64748B]'
                  }`}
                >
                  By Hour
                </button>
                <button
                  onClick={() => setTrendView('day')}
                  className={`whitespace-nowrap px-3 py-1 rounded text-xs font-medium ${
                    trendView === 'day' ? 'bg-white shadow-sm text-[#0B1220]' : 'text-[#64748B]'
                  }`}
                >
                  By Day
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {kotTrendData.map((data, idx) => {
              const maxValue = Math.max(...kotTrendData.map(d => d.p90));
              const p50Width = (data.p50 / maxValue) * 100;
              const p90Width = (data.p90 / maxValue) * 100;
              const compareWidth = (data.compare / maxValue) * 100;
              
              return (
                <div key={idx} className="group">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs text-[#64748B] w-14 font-medium">{data.time}</span>
                    <div className="flex-1 relative h-12 min-w-0">
                      {/* Compare (grey background) */}
                      <div 
                        className="absolute top-0 left-0 bg-gray-200 h-6 rounded-full"
                        style={{ width: `${compareWidth}%` }}
                      />
                      {/* P50 (primary) */}
                      <div 
                        className="absolute top-0 left-0 bg-gradient-to-r from-[#0B1220] to-[#111C33] h-6 rounded-full flex items-center justify-end pr-3"
                        style={{ width: `${p50Width}%` }}
                      >
                        <span className="text-xs text-white font-semibold">
                          P50: {data.p50}m
                        </span>
                      </div>
                      {/* P90 (warning) */}
                      <div 
                        className="absolute bottom-0 left-0 bg-gradient-to-r from-[#F59E0B] to-[#D97706] h-6 rounded-full flex items-center justify-end pr-3"
                        style={{ width: `${p90Width}%` }}
                      >
                        <span className="text-xs text-white font-semibold">
                          P90: {data.p90}m
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#64748B] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center gap-6 text-xs max-2xl:flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#0B1220] rounded"></div>
              <span className="text-[#64748B]">P50 (Median)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#F59E0B] rounded"></div>
              <span className="text-[#64748B]">P90 (Slow Orders)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-300 rounded"></div>
              <span className="text-[#64748B]">Previous Period</span>
            </div>
          </div>
        </div>

        {/* Station Load & Bottleneck */}
        <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Station Load</h3>
              <p className="text-sm text-[#64748B]">Bottleneck analysis</p>
            </div>
          </div>

          <div className="space-y-3">
            {stationData.map((station, idx) => {
              const Icon = station.icon;
              const isBottleneck = station.load > 85;
              const maxOrders = Math.max(...stationData.map(s => s.orders));
              const barWidth = (station.orders / maxOrders) * 100;
              
              return (
                <button
                  key={idx}
                  onClick={() => handleTicketClick(ticketData[0])}
                  className="w-full group hover:bg-gray-50 p-3 rounded-lg transition-colors border border-transparent hover:border-[#E2E8F0]"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg ${isBottleneck ? 'bg-red-50' : 'bg-gray-50'}`}>
                      <Icon className={`w-4 h-4 ${isBottleneck ? 'text-red-600' : 'text-[#64748B]'}`} />
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#0B1220] font-medium">{station.station}</p>
                        {isBottleneck && (
                          <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-[10px] font-bold whitespace-nowrap">
                            BOTTLENECK
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#64748B]">{station.orders} orders</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-bold ${
                        station.avgKot > 15 ? 'text-red-600' : station.avgKot > 10 ? 'text-amber-600' : 'text-green-600'
                      }`}>
                        {station.avgKot}m
                      </p>
                      <p className="text-xs text-[#64748B]">avg KOT</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden min-w-0">
                      <div
                        className={`h-full ${isBottleneck ? 'bg-red-500' : 'bg-[#0B1220]'}`}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                    <span className={`text-xs font-semibold ${
                      station.load > 85 ? 'text-red-600' : station.load > 70 ? 'text-amber-600' : 'text-green-600'
                    }`}>
                      {station.load}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 3: Service Flow Diagnostics */}
      <div className="grid grid-cols-12 gap-4">
        {/* Time Breakdown Funnel */}
        <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Service Flow Breakdown</h3>
              <p className="text-sm text-[#64748B]">Average time per stage</p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { stage: 'Order Placed → KOT Sent', time: 2.8, percentage: 15, color: '#10B981' },
              { stage: 'KOT Sent → Prep Start', time: 1.5, percentage: 8, color: '#3B82F6' },
              { stage: 'Prep Start → Ready', time: 12.5, percentage: 68, color: '#F59E0B' },
              { stage: 'Ready → Served', time: 1.6, percentage: 9, color: '#8B5CF6' }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[#0B1220] font-medium">{item.stage}</span>
                  <span className="text-sm text-[#0B1220] font-bold">{item.time} min</span>
                </div>
                <div className="relative">
                  <div className="w-full bg-gray-100 rounded-full h-8 overflow-hidden">
                    <div
                      className="h-full flex items-center justify-center text-xs text-white font-semibold"
                      style={{ 
                        width: `${item.percentage}%`,
                        backgroundColor: item.color
                      }}
                    >
                      {item.percentage}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#0B1220] font-semibold">Total Avg Time</span>
              <span className="text-xl sm:text-2xl text-[#0B1220] font-bold">18.4 min</span>
            </div>
          </div>

          <button className="w-full mt-4 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-[#0B1220] font-medium">
            View Timeline Explorer →
          </button>
        </div>

        {/* Late Orders Heatmap */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Late Orders Heatmap</h3>
              <p className="text-sm text-[#64748B]">Hour × Day (P90)</p>
            </div>
          </div>

          <div className="space-y-2">
            {['08-10', '10-12', '12-14', '14-16', '16-18', '18-20', '20-22'].map((hour, rowIdx) => (
              <div key={rowIdx} className="flex items-center gap-2">
                <span className="text-xs text-[#64748B] w-12">{hour}</span>
                <div className="flex-1 flex gap-1 min-w-0">
                  {[
                    [12, 15, 18, 16, 22, 24, 20],
                    [14, 16, 20, 18, 25, 26, 22],
                    [16, 18, 25, 22, 28, 30, 26],
                    [13, 15, 19, 17, 21, 23, 20],
                    [15, 17, 21, 19, 24, 27, 23],
                    [17, 19, 23, 21, 26, 28, 25],
                    [14, 16, 20, 18, 22, 24, 21]
                  ][rowIdx].map((value, colIdx) => (
                    <button
                      key={colIdx}
                      className="flex-1 aspect-square rounded flex items-center justify-center text-[10px] font-bold text-white hover:scale-110 transition-transform min-w-0"
                      style={{
                        backgroundColor:
                          value >= 25 ? '#EF4444' :
                          value >= 20 ? '#F59E0B' :
                          value >= 15 ? '#10B981' :
                          '#94A3B8'
                      }}
                      title={`${value} min`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex items-center gap-2 mt-2">
              <span className="w-12"></span>
              <div className="flex-1 flex justify-between text-[10px] text-[#64748B] min-w-0">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 text-xs max-2xl:flex-wrap">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-[#EF4444] rounded"></div>
              <span className="text-[#64748B]">&gt;25m</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-[#F59E0B] rounded"></div>
              <span className="text-[#64748B]">20-25m</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-[#10B981] rounded"></div>
              <span className="text-[#64748B]">15-20m</span>
            </div>
          </div>
        </div>

        {/* Exceptions & Alerts */}
        <div className="col-span-12 lg:col-span-3 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Alerts</h3>
              <p className="text-sm text-[#64748B]">{exceptions.length} active</p>
            </div>
          </div>

          <div className="space-y-3">
            {exceptions.map((exc, idx) => (
              <button
                key={idx}
                onClick={() => handleTicketClick(ticketData[0])}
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
                    <p className="text-xs text-[#0B1220] font-semibold">{exc.issue}</p>
                    <p className="text-xs text-[#64748B] mt-0.5">{exc.value}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <button className="w-full mt-4 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-[#0B1220] font-medium">
            View All Exceptions →
          </button>
        </div>
      </div>

      {/* Row 4: Items & Quality */}
      <div className="grid grid-cols-12 gap-4">
        {/* Slowest Items */}
        <div className="col-span-12 lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Slowest Items</h3>
              <p className="text-sm text-[#64748B]">Top preparation times</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[690px]">
              <thead className="border-b border-[#E2E8F0]">
                <tr>
                  <th className="text-left py-2 px-2 text-xs text-[#64748B] font-semibold">Item</th>
                  <th className="text-right py-2 px-2 text-xs text-[#64748B] font-semibold">Avg Prep</th>
                  <th className="text-right py-2 px-2 text-xs text-[#64748B] font-semibold">P90</th>
                  <th className="text-right py-2 px-2 text-xs text-[#64748B] font-semibold">Qty</th>
                  <th className="text-left py-2 px-2 text-xs text-[#64748B] font-semibold">Station</th>
                  <th className="text-center py-2 px-2 text-xs text-[#64748B] font-semibold">Trend</th>
                </tr>
              </thead>
              <tbody>
                {slowestItems.map((item, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-[#E2E8F0] hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleTicketClick(ticketData[0])}
                  >
                    <td className="py-3 px-2 text-sm text-[#0B1220] font-medium">{item.item}</td>
                    <td className="py-3 px-2 text-right">
                      <span className={`text-sm font-semibold ${
                        item.avgPrep > 20 ? 'text-red-600' : item.avgPrep > 15 ? 'text-amber-600' : 'text-green-600'
                      }`}>
                        {item.avgPrep}m
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right text-sm text-red-600 font-medium">
                      {item.p90}m
                    </td>
                    <td className="py-3 px-2 text-right text-sm text-[#64748B]">{item.qty}</td>
                    <td className="py-3 px-2 text-sm text-[#64748B]">{item.station}</td>
                    <td className="py-3 px-2 text-center">
                      {item.trend === 'up' && <TrendingUp className="w-4 h-4 text-red-600 mx-auto" />}
                      {item.trend === 'down' && <TrendingUp className="w-4 h-4 text-green-600 mx-auto rotate-180" />}
                      {item.trend === 'stable' && <span className="text-xs text-[#64748B]">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Rework / Re-fire Reasons */}
        <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Re-fire Reasons</h3>
              <p className="text-sm text-[#64748B]">Quality & rework analysis</p>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            {refireReasons.map((reason, idx) => {
              const colors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'];
              return (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#0B1220] font-medium">{reason.reason}</span>
                    <div className="text-right">
                      <span className="text-sm text-[#0B1220] font-bold">{reason.count}</span>
                      <span className="text-xs text-[#64748B] ml-2">{reason.percentage}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-8 overflow-hidden">
                    <div
                      className="h-full flex items-center justify-start pl-3 text-xs text-white font-semibold"
                      style={{ 
                        width: `${reason.percentage}%`,
                        backgroundColor: colors[idx]
                      }}
                    >
                      {reason.percentage > 15 && `${reason.percentage}%`}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-[#64748B]">Total Re-fires Today</span>
              <span className="text-xl sm:text-2xl text-amber-600 font-bold">18</span>
            </div>
            <p className="text-xs text-[#64748B]">12 required manager approval</p>
          </div>
        </div>
      </div>

      {/* Row 5: ERP Ticket Table */}
      <div className="col-span-12 bg-white rounded-2xl border border-[#E2E8F0]">
        <div className="p-4 border-b border-[#E2E8F0] flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h3 className="text-lg text-[#0B1220] font-semibold">Orders Timeline</h3>
            <p className="text-sm text-[#64748B]">{ticketData.length} tickets</p>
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
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Order No.</th>
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Type</th>
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Table</th>
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Station</th>
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">KOT Sent</th>
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Prep Start</th>
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Ready</th>
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Served</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">KOT Time</th>
                <th className="text-center py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Status</th>
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Chef</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {ticketData.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="border-b border-[#E2E8F0] hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleTicketClick(ticket)}
                >
                  <td className="py-3 px-4">
                    <input
                      type="checkbox"
                      className="rounded"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                  <td className="py-3 px-4 text-sm text-[#0B1220] font-semibold">{ticket.orderNo}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium whitespace-nowrap">
                      {ticket.orderType}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-[#64748B]">{ticket.table || '—'}</td>
                  <td className="py-3 px-4 text-sm text-[#0B1220]">{ticket.station}</td>
                  <td className="py-3 px-4 text-sm text-[#64748B]">{ticket.kotSent}</td>
                  <td className="py-3 px-4 text-sm text-[#64748B]">{ticket.prepStart}</td>
                  <td className="py-3 px-4 text-sm text-[#64748B]">{ticket.readyTime}</td>
                  <td className="py-3 px-4 text-sm text-[#64748B]">{ticket.servedTime || '—'}</td>
                  <td className="py-3 px-4 text-right">
                    <span className={`text-sm font-bold ${
                      ticket.kotDuration > 20 ? 'text-red-600' : 
                      ticket.kotDuration > 15 ? 'text-amber-600' : 'text-green-600'
                    }`}>
                      {ticket.kotDuration}m
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      {ticket.isLate && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold whitespace-nowrap">LATE</span>
                      )}
                      {ticket.isRefire && (
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-semibold whitespace-nowrap">REFIRE</span>
                      )}
                      {ticket.isCancelled && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold whitespace-nowrap">CANCEL</span>
                      )}
                      {!ticket.isLate && !ticket.isRefire && !ticket.isCancelled && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold whitespace-nowrap">OK</span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-[#64748B]">{ticket.chef}</td>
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
            Showing {ticketData.length} of {ticketData.length} tickets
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

      {/* Right Drawer - Ticket Timeline */}
      {drawerOpen && selectedTicket && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-[480px] bg-white shadow-2xl z-50 flex flex-col max-w-full">
            {/* Drawer Header */}
            <div className="p-4 sm:p-6 border-b border-[#E2E8F0] bg-[#0B1220]">
              <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                <h3 className="text-lg text-white font-semibold min-w-0">Ticket Timeline</h3>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
              <div>
                <p className="text-xl sm:text-2xl text-white font-bold mb-1">{selectedTicket.orderNo}</p>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-white/20 text-inherit rounded text-xs whitespace-nowrap">
                    {selectedTicket.orderType}
                  </span>
                  <span className="text-sm text-gray-300">{selectedTicket.station}</span>
                </div>
              </div>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="space-y-6">
                {/* Timeline */}
                <div>
                  <p className="text-sm text-[#0B1220] font-semibold mb-4">Timeline</p>
                  <div className="space-y-4">
                    {[
                      { label: 'Order Placed', time: selectedTicket.kotSent, status: 'complete' },
                      { label: 'KOT Sent', time: selectedTicket.kotSent, status: 'complete' },
                      { label: 'Prep Start', time: selectedTicket.prepStart, status: 'complete' },
                      { label: 'Ready', time: selectedTicket.readyTime, status: 'complete' },
                      { label: 'Served', time: selectedTicket.servedTime || 'Pending', status: selectedTicket.servedTime ? 'complete' : 'pending' }
                    ].map((stage, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="relative">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            stage.status === 'complete' ? 'bg-green-100' : 'bg-gray-100'
                          }`}>
                            {stage.status === 'complete' ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <Clock className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          {idx < 4 && (
                            <div className={`absolute left-1/2 top-8 w-0.5 h-8 -translate-x-1/2 ${
                              stage.status === 'complete' ? 'bg-green-200' : 'bg-gray-200'
                            }`} />
                          )}
                        </div>
                        <div className="flex-1 pt-1 min-w-0">
                          <p className="text-sm text-[#0B1220] font-medium">{stage.label}</p>
                          <p className="text-xs text-[#64748B]">{stage.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* KPIs */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">KOT Duration</p>
                    <p className={`text-xl font-bold ${
                      selectedTicket.kotDuration > 20 ? 'text-red-600' : 
                      selectedTicket.kotDuration > 15 ? 'text-amber-600' : 'text-green-600'
                    }`}>
                      {selectedTicket.kotDuration}m
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Station</p>
                    <p className="text-lg font-bold text-[#0B1220]">{selectedTicket.station}</p>
                  </div>
                </div>

                {/* Items List */}
                <div>
                  <p className="text-sm text-[#0B1220] font-semibold mb-3">Items</p>
                  <div className="space-y-2">
                    {['Grilled Ribeye Steak', 'Caesar Salad', 'Garlic Bread'].map((item, idx) => (
                      <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[#0B1220] font-medium">{item}</span>
                          <span className="text-xs text-[#64748B]">x1</span>
                        </div>
                        {idx === 0 && (
                          <p className="text-xs text-[#64748B] mt-1">+ No garlic, Medium rare</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Station Routing */}
                <div>
                  <p className="text-sm text-[#0B1220] font-semibold mb-3">Routing</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-xs text-[#64748B]">KDS Screen</span>
                      <span className="text-xs text-[#0B1220] font-medium">Grill Station #2</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-xs text-[#64748B]">Printer</span>
                      <span className="text-xs text-[#0B1220] font-medium">Kitchen Main</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-xs text-[#64748B]">Assigned Chef</span>
                      <span className="text-xs text-[#0B1220] font-medium">{selectedTicket.chef}</span>
                    </div>
                  </div>
                </div>

                {/* Exceptions */}
                {(selectedTicket.isLate || selectedTicket.isRefire) && (
                  <div>
                    <p className="text-sm text-[#0B1220] font-semibold mb-3">Exceptions</p>
                    <div className="space-y-2">
                      {selectedTicket.isLate && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <AlertTriangle className="w-4 h-4 text-red-600" />
                            <span className="text-sm text-red-700 font-semibold">Late Order</span>
                          </div>
                          <p className="text-xs text-[#64748B]">Exceeded threshold by {selectedTicket.kotDuration - 20}m</p>
                        </div>
                      )}
                      {selectedTicket.isRefire && (
                        <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <RotateCcw className="w-4 h-4 text-orange-600" />
                            <span className="text-sm text-orange-700 font-semibold">Re-fire</span>
                          </div>
                          <p className="text-xs text-[#64748B]">Reason: Overcooked - Approved by Manager</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Actions Log */}
                <div>
                  <p className="text-sm text-[#0B1220] font-semibold mb-3">Actions Log</p>
                  <div className="space-y-2">
                    {[
                      { action: 'Order received', time: '12:15 PM', user: 'System' },
                      { action: 'KOT printed', time: '12:15 PM', user: 'System' },
                      { action: 'Prep started', time: '12:17 PM', user: selectedTicket.chef || 'Chef' },
                      { action: 'Ready marked', time: '12:33 PM', user: selectedTicket.chef || 'Chef' }
                    ].map((log, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs">
                        <div>
                          <p className="text-[#0B1220] font-medium">{log.action}</p>
                          <p className="text-[#64748B]">{log.user}</p>
                        </div>
                        <span className="text-[#64748B]">{log.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] bg-gray-50">
              <div className="flex gap-3 max-sm:flex-wrap">
                <button className="flex-1 px-4 py-3 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap">
                  View Items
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
