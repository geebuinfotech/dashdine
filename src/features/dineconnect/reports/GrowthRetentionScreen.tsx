import React, { useState } from 'react';
import {
  ArrowLeft, Download, Settings, Bookmark, TrendingUp, TrendingDown,
  Users, Repeat, Clock, AlertTriangle, Filter, Calendar, MapPin,
  ShoppingBag, Truck, Globe, Smartphone, Eye, ChevronRight, X,
  UserCheck, UserX, Target, Award, Gift, Zap, Send, Plus,
  FileSpreadsheet, ChevronDown, Info, Activity, DollarSign,
  BarChart3, PieChart, Layers, ArrowUpCircle, ArrowDownCircle,
  MessageSquare
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart as RechartsPie,
  Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

interface GrowthRetentionScreenProps {
  onBack: () => void;
}

export function GrowthRetentionScreen({ onBack }: GrowthRetentionScreenProps) {
  const [dateRange, setDateRange] = useState('last-30-days');
  const [outlet, setOutlet] = useState('all');
  const [channel, setChannel] = useState('all');
  const [selectedKPI, setSelectedKPI] = useState<string | null>(null);
  const [showDrilldown, setShowDrilldown] = useState(false);
  const [drilldownType, setDrilldownType] = useState<'cohort' | 'segment' | null>(null);
  const [selectedSegment, setSelectedSegment] = useState<any | null>(null);
  const [trendView, setTrendView] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [cohortBasis, setCohortBasis] = useState<'first-visit' | 'first-order'>('first-visit');
  const [cohortWindow, setCohortWindow] = useState<'weekly' | 'monthly'>('monthly');

  // Mock data - KPIs
  const kpiData = [
    { 
      id: 'new',
      label: 'New Customers', 
      value: '1,247', 
      trend: '+18%', 
      trendUp: true,
      icon: Users, 
      color: 'blue' 
    },
    { 
      id: 'returning',
      label: 'Returning Customers', 
      value: '3,892', 
      trend: '+12%', 
      trendUp: true,
      icon: Repeat, 
      color: 'green' 
    },
    { 
      id: 'repeat-rate',
      label: 'Repeat Rate', 
      value: '68.2%', 
      trend: '+3.2%', 
      trendUp: true,
      icon: Target, 
      color: 'purple' 
    },
    { 
      id: '30-day',
      label: '30-Day Retention', 
      value: '54.8%', 
      trend: '+5.1%', 
      trendUp: true,
      icon: UserCheck, 
      color: 'teal' 
    },
    { 
      id: 'time-to-return',
      label: 'Avg Time-to-Return', 
      value: '12.4 days', 
      trend: '-1.2d', 
      trendUp: true,
      icon: Clock, 
      color: 'orange' 
    },
    { 
      id: 'churn-risk',
      label: 'Churn Risk Customers', 
      value: '487', 
      trend: '-23', 
      trendUp: true,
      icon: AlertTriangle, 
      color: 'red' 
    }
  ];

  // Mock data - Customer Growth Trend
  const growthTrendData = [
    { period: 'Week 1', new: 285, returning: 912 },
    { period: 'Week 2', new: 302, returning: 945 },
    { period: 'Week 3', new: 298, returning: 978 },
    { period: 'Week 4', new: 362, returning: 1057 }
  ];

  // Mock data - Channel Mix
  const channelMixData = [
    { name: 'Dine-in', retention: 72, customers: 2345, value: 72 },
    { name: 'Delivery', retention: 58, customers: 1892, value: 58 },
    { name: 'Online', retention: 64, customers: 1456, value: 64 },
    { name: 'Aggregators', retention: 45, customers: 987, value: 45 }
  ];

  const COLORS = ['#F43F5E', '#EC4899', '#FB7185', '#FDA4AF'];

  // Mock data - Cohort Retention
  const cohortData = [
    {
      cohort: 'Jan 2026',
      month0: 100,
      month1: 68,
      month2: 54,
      month3: 48,
      month4: 45,
      month5: 43
    },
    {
      cohort: 'Dec 2025',
      month0: 100,
      month1: 72,
      month2: 58,
      month3: 52,
      month4: 49,
      month5: 46
    },
    {
      cohort: 'Nov 2025',
      month0: 100,
      month1: 65,
      month2: 51,
      month3: 44,
      month4: 41,
      month5: 38
    },
    {
      cohort: 'Oct 2025',
      month0: 100,
      month1: 70,
      month2: 56,
      month3: 50,
      month4: 47,
      month5: 44
    },
    {
      cohort: 'Sep 2025',
      month0: 100,
      month1: 66,
      month2: 53,
      month3: 46,
      month4: 43,
      month5: 40
    }
  ];

  // Mock data - RFM Segments
  const rfmSegments = [
    {
      id: 'champions',
      name: 'Champions',
      description: 'High frequency, High spend',
      count: 342,
      percentage: 8.2,
      avgSpend: 'AED 1,245',
      avgFrequency: '12 visits',
      color: 'green',
      icon: Award,
      action: 'VIP rewards program'
    },
    {
      id: 'loyal',
      name: 'Loyal',
      description: 'High frequency',
      count: 876,
      percentage: 21.1,
      avgSpend: 'AED 678',
      avgFrequency: '8 visits',
      color: 'blue',
      icon: Repeat,
      action: 'Exclusive offers'
    },
    {
      id: 'big-spenders',
      name: 'Big Spenders',
      description: 'High value, Low frequency',
      count: 245,
      percentage: 5.9,
      avgSpend: 'AED 2,340',
      avgFrequency: '3 visits',
      color: 'purple',
      icon: DollarSign,
      action: 'Premium experiences'
    },
    {
      id: 'at-risk',
      name: 'At Risk',
      description: '45-60 days inactive',
      count: 512,
      percentage: 12.3,
      avgSpend: 'AED 456',
      avgFrequency: '5 visits',
      color: 'orange',
      icon: AlertTriangle,
      action: 'Win-back campaign'
    },
    {
      id: 'lost',
      name: 'Lost',
      description: '90+ days inactive',
      count: 389,
      percentage: 9.4,
      avgSpend: 'AED 234',
      avgFrequency: '2 visits',
      color: 'red',
      icon: UserX,
      action: 'Re-engagement offer'
    }
  ];

  // Mock data - Churn Risk List
  const churnRiskList = [
    {
      id: 'CUST-4523',
      name: 'Ahmed Al Mansoori',
      lastVisit: '2026-01-15',
      visits90d: 8,
      spend90d: 'AED 892',
      favoriteChannel: 'Dine-in',
      churnScore: 78,
      recommendedAction: 'Personal outreach'
    },
    {
      id: 'CUST-3891',
      name: 'Sarah Mohammed',
      lastVisit: '2026-01-22',
      visits90d: 12,
      spend90d: 'AED 1,456',
      favoriteChannel: 'Delivery',
      churnScore: 65,
      recommendedAction: 'Loyalty bonus'
    },
    {
      id: 'CUST-5234',
      name: 'Fatima Hassan',
      lastVisit: '2026-01-10',
      visits90d: 5,
      spend90d: 'AED 567',
      favoriteChannel: 'Online',
      churnScore: 82,
      recommendedAction: 'Win-back offer'
    },
    {
      id: 'CUST-2987',
      name: 'Omar Khalil',
      lastVisit: '2026-01-18',
      visits90d: 15,
      spend90d: 'AED 2,134',
      favoriteChannel: 'Dine-in',
      churnScore: 58,
      recommendedAction: 'VIP check-in'
    },
    {
      id: 'CUST-6745',
      name: 'Layla Abdullah',
      lastVisit: '2026-01-08',
      visits90d: 3,
      spend90d: 'AED 345',
      favoriteChannel: 'Aggregators',
      churnScore: 89,
      recommendedAction: 'Discount code'
    }
  ];

  // Mock data - Win-back Effectiveness
  const winbackStats = {
    campaignsActive: 3,
    customersContacted: 1247,
    customersReturned: 389,
    returnRate: 31.2,
    avgDiscountCost: 'AED 45',
    avgRevenueGained: 'AED 287',
    roi: '6.4x'
  };

  const getCohortColor = (value: number) => {
    if (value >= 70) return 'bg-green-100 text-green-800';
    if (value >= 50) return 'bg-teal-100 text-teal-800';
    if (value >= 40) return 'bg-amber-100 text-amber-800';
    return 'bg-red-100 text-red-800';
  };

  const getChurnScoreColor = (score: number) => {
    if (score >= 80) return 'bg-red-100 text-red-700';
    if (score >= 60) return 'bg-orange-100 text-orange-700';
    return 'bg-amber-100 text-amber-700';
  };

  const handleSegmentClick = (segment: any) => {
    setSelectedSegment(segment);
    setDrilldownType('segment');
    setShowDrilldown(true);
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-[72px] border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Growth & Retention</h1>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
          >
            <option value="last-7-days">Last 7 Days</option>
            <option value="last-30-days">Last 30 Days</option>
            <option value="last-90-days">Last 90 Days</option>
            <option value="last-6-months">Last 6 Months</option>
            <option value="last-year">Last Year</option>
          </select>

          <select
            value={outlet}
            onChange={(e) => setOutlet(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
          >
            <option value="all">All Outlets</option>
            <option value="downtown">Downtown</option>
            <option value="marina">Marina</option>
            <option value="mall">Mall Branch</option>
          </select>

          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
          >
            <option value="all">All Channels</option>
            <option value="dine-in">Dine-in</option>
            <option value="delivery">Delivery</option>
            <option value="online">Online</option>
            <option value="aggregators">Aggregators</option>
          </select>

          <button className="px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bookmark className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6 space-y-6">
          {/* KPI Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
            {kpiData.map((kpi) => (
              <button
                key={kpi.id}
                onClick={() => setSelectedKPI(kpi.id === selectedKPI ? null : kpi.id)}
                className={`bg-white rounded-lg border-2 p-4 hover:border-gray-300 transition-all text-left ${
                  selectedKPI === kpi.id ? 'border-[#F43F5E] shadow-md' : 'border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2 max-sm:flex-wrap gap-y-2">
                  <div className={`w-10 h-10 rounded-lg bg-${kpi.color}-100 flex items-center justify-center`}>
                    {React.createElement(kpi.icon, { className: `w-5 h-5 text-${kpi.color}-600` })}
                  </div>
                  <span className={`text-xs flex items-center gap-0.5 ${kpi.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                    {kpi.trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {kpi.trend}
                  </span>
                </div>
                <p className="text-xl sm:text-2xl font-semibold text-gray-900">{kpi.value}</p>
                <p className="text-xs text-gray-500 mt-1">{kpi.label}</p>
              </button>
            ))}
          </div>

          {/* Customer Growth Trend + Channel Mix */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* Customer Growth Trend */}
            <div className="xl:col-span-8 bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="font-semibold text-gray-900">Customer Growth Trend</h3>
                  <p className="text-sm text-gray-500 mt-0.5">New vs Returning customers over time</p>
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <button
                    onClick={() => setTrendView('daily')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      trendView === 'daily' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Daily
                  </button>
                  <button
                    onClick={() => setTrendView('weekly')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      trendView === 'weekly' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Weekly
                  </button>
                  <button
                    onClick={() => setTrendView('monthly')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      trendView === 'monthly' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Monthly
                  </button>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="period" stroke="#6B7280" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Area 
                      type="monotone" 
                      dataKey="new" 
                      stackId="1"
                      stroke="#F43F5E" 
                      fill="#F43F5E" 
                      name="New Customers"
                      fillOpacity={0.8}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="returning" 
                      stackId="1"
                      stroke="#10B981" 
                      fill="#10B981" 
                      name="Returning Customers"
                      fillOpacity={0.8}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Channel Mix & Retention */}
            <div className="xl:col-span-4 bg-white rounded-lg border border-gray-200 p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900">Channel Mix & Retention</h3>
                <p className="text-sm text-gray-500 mt-0.5">Retention by channel type</p>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPie>
                    <Pie
                      data={channelMixData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, retention }) => `${name}: ${retention}%`}
                      outerRadius={70}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {channelMixData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                  </RechartsPie>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-4">
                {channelMixData.map((channel, index) => (
                  <div key={channel.name} className="flex items-center justify-between text-sm max-sm:flex-wrap gap-y-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: COLORS[index] }}></div>
                      <span className="text-gray-700">{channel.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500">{channel.customers.toLocaleString()} customers</span>
                      <span className="font-medium text-gray-900">{channel.retention}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cohort Retention + RFM Segments */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* Cohort Retention Table */}
            <div className="xl:col-span-7 bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="font-semibold text-gray-900">Cohort Retention Analysis</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Retention % by cohort period</p>
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <select
                    value={cohortBasis}
                    onChange={(e) => setCohortBasis(e.target.value as any)}
                    className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                  >
                    <option value="first-visit">First Visit</option>
                    <option value="first-order">First Order</option>
                  </select>
                  <select
                    value={cohortWindow}
                    onChange={(e) => setCohortWindow(e.target.value as any)}
                    className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                  >
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[805px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 px-3 text-gray-500 font-medium">Cohort</th>
                      <th className="text-center py-2 px-3 text-gray-500 font-medium">M0</th>
                      <th className="text-center py-2 px-3 text-gray-500 font-medium">M1</th>
                      <th className="text-center py-2 px-3 text-gray-500 font-medium">M2</th>
                      <th className="text-center py-2 px-3 text-gray-500 font-medium">M3</th>
                      <th className="text-center py-2 px-3 text-gray-500 font-medium">M4</th>
                      <th className="text-center py-2 px-3 text-gray-500 font-medium">M5</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cohortData.map((cohort) => (
                      <tr key={cohort.cohort} className="border-b border-gray-100">
                        <td className="py-2 px-3 font-medium text-gray-900">{cohort.cohort}</td>
                        <td className="py-2 px-3 text-center">
                          <span className={`whitespace-nowrap inline-block px-2 py-1 rounded text-xs font-medium ${getCohortColor(cohort.month0)}`}>
                            {cohort.month0}%
                          </span>
                        </td>
                        <td className="py-2 px-3 text-center">
                          <span className={`whitespace-nowrap inline-block px-2 py-1 rounded text-xs font-medium ${getCohortColor(cohort.month1)}`}>
                            {cohort.month1}%
                          </span>
                        </td>
                        <td className="py-2 px-3 text-center">
                          <span className={`whitespace-nowrap inline-block px-2 py-1 rounded text-xs font-medium ${getCohortColor(cohort.month2)}`}>
                            {cohort.month2}%
                          </span>
                        </td>
                        <td className="py-2 px-3 text-center">
                          <span className={`whitespace-nowrap inline-block px-2 py-1 rounded text-xs font-medium ${getCohortColor(cohort.month3)}`}>
                            {cohort.month3}%
                          </span>
                        </td>
                        <td className="py-2 px-3 text-center">
                          <span className={`whitespace-nowrap inline-block px-2 py-1 rounded text-xs font-medium ${getCohortColor(cohort.month4)}`}>
                            {cohort.month4}%
                          </span>
                        </td>
                        <td className="py-2 px-3 text-center">
                          <span className={`whitespace-nowrap inline-block px-2 py-1 rounded text-xs font-medium ${getCohortColor(cohort.month5)}`}>
                            {cohort.month5}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs max-2xl:flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-green-100"></div>
                  <span className="text-gray-600">Excellent (70%+)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-teal-100"></div>
                  <span className="text-gray-600">Good (50-69%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-amber-100"></div>
                  <span className="text-gray-600">Fair (40-49%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-red-100"></div>
                  <span className="text-gray-600">Poor (&lt;40%)</span>
                </div>
              </div>
            </div>

            {/* RFM Segments Snapshot */}
            <div className="xl:col-span-5 bg-white rounded-lg border border-gray-200 p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900">RFM Segments</h3>
                <p className="text-sm text-gray-500 mt-0.5">Customer segmentation breakdown</p>
              </div>
              <div className="space-y-3">
                {rfmSegments.map((segment) => (
                  <button
                    key={segment.id}
                    onClick={() => handleSegmentClick(segment)}
                    className="w-full p-4 border border-gray-200 rounded-lg hover:border-[#F43F5E] hover:bg-rose-50/30 transition-all text-left"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-${segment.color}-100 flex items-center justify-center`}>
                          {React.createElement(segment.icon, { className: `w-5 h-5 text-${segment.color}-600` })}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{segment.name}</h4>
                          <p className="text-xs text-gray-500">{segment.description}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-xs mt-3">
                      <div>
                        <p className="text-gray-500">Count</p>
                        <p className="font-semibold text-gray-900 mt-0.5">{segment.count.toLocaleString()}</p>
                        <p className="text-gray-500 mt-0.5">{segment.percentage}%</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Avg Spend</p>
                        <p className="font-semibold text-gray-900 mt-0.5">{segment.avgSpend}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Frequency</p>
                        <p className="font-semibold text-gray-900 mt-0.5">{segment.avgFrequency}</p>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-rose-100 text-rose-700 text-xs rounded whitespace-nowrap">
                        <Target className="w-3 h-3" />
                        {segment.action}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Churn Risk + Win-back Effectiveness */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* Churn Risk List */}
            <div className="xl:col-span-8 bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="font-semibold text-gray-900">Churn Risk List</h3>
                  <p className="text-sm text-gray-500 mt-0.5">High-risk customers requiring attention</p>
                </div>
                <button className="px-3 py-1.5 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center gap-2 text-sm whitespace-nowrap">
                  <Send className="w-4 h-4" />
                  Launch Campaign
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[805px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Customer</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Last Visit</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Visits (90d)</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Spend (90d)</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Channel</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Risk Score</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {churnRiskList.map((customer) => (
                      <tr key={customer.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{customer.name}</p>
                            <p className="text-xs text-gray-500">{customer.id}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-700">{customer.lastVisit}</td>
                        <td className="py-3 px-4 text-center font-medium text-gray-900">{customer.visits90d}</td>
                        <td className="py-3 px-4 text-gray-900">{customer.spend90d}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded whitespace-nowrap">
                            {customer.favoriteChannel}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`whitespace-nowrap inline-block px-2 py-1 rounded text-xs font-medium ${getChurnScoreColor(customer.churnScore)}`}>
                            {customer.churnScore}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-rose-100 text-rose-700 text-xs rounded whitespace-nowrap">
                            {customer.recommendedAction}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100 max-2xl:flex-wrap">
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm whitespace-nowrap">
                  Add to Segment
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm whitespace-nowrap">
                  Export List
                </button>
              </div>
            </div>

            {/* Win-back Effectiveness */}
            <div className="xl:col-span-4 bg-white rounded-lg border border-gray-200 p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900">Win-back Effectiveness</h3>
                <p className="text-sm text-gray-500 mt-0.5">Campaign performance summary</p>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-blue-900 font-medium">Active Campaigns</span>
                    <span className="text-xl sm:text-2xl font-bold text-blue-900">{winbackStats.campaignsActive}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500">Contacted</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">{winbackStats.customersContacted.toLocaleString()}</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-xs text-gray-500">Returned</p>
                    <p className="text-lg font-semibold text-green-900 mt-1">{winbackStats.customersReturned}</p>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <p className="text-sm text-purple-900 font-medium mb-2">Return Rate</p>
                  <p className="text-2xl sm:text-3xl font-bold text-purple-900">{winbackStats.returnRate}%</p>
                  <div className="mt-2 h-2 bg-purple-200 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-600 rounded-full" style={{ width: `${winbackStats.returnRate}%` }}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Avg Discount Cost</span>
                    <span className="font-semibold text-gray-900">{winbackStats.avgDiscountCost}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Avg Revenue Gained</span>
                    <span className="font-semibold text-gray-900">{winbackStats.avgRevenueGained}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-200">
                    <span className="text-gray-600">ROI</span>
                    <span className="text-lg font-bold text-green-600">{winbackStats.roi}</span>
                  </div>
                </div>

                <button className="w-full px-4 py-2.5 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center justify-center gap-2">
                  <Plus className="w-4 h-4" />
                  Create Win-back Automation
                </button>
              </div>
            </div>
          </div>

          {/* Actions Panel */}
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg border border-rose-200 p-5">
            <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div>
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#F43F5E]" />
                  Quick Actions
                </h3>
                <p className="text-sm text-gray-600 mt-1">Take action on your current view</p>
              </div>
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <button className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center gap-2 whitespace-nowrap">
                  <Plus className="w-4 h-4" />
                  Create Segment
                </button>
                <button className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center gap-2 whitespace-nowrap">
                  <Send className="w-4 h-4" />
                  Launch Campaign
                </button>
                <button className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center gap-2 whitespace-nowrap">
                  <Activity className="w-4 h-4" />
                  Start Automation
                </button>
                <button className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center gap-2 whitespace-nowrap">
                  <FileSpreadsheet className="w-4 h-4" />
                  Export List
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Segment Drilldown Drawer */}
      {showDrilldown && drilldownType === 'segment' && selectedSegment && (
        <div className="fixed inset-y-0 right-0 w-[480px] bg-white shadow-2xl border-l border-gray-200 flex flex-col z-40 max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-10 h-10 rounded-lg bg-${selectedSegment.color}-100 flex items-center justify-center`}>
                {React.createElement(selectedSegment.icon, { className: `w-5 h-5 text-${selectedSegment.color}-600` })}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{selectedSegment.name}</h3>
                <p className="text-sm text-gray-500">{selectedSegment.count.toLocaleString()} customers</p>
              </div>
            </div>
            <button
              onClick={() => {
                setShowDrilldown(false);
                setSelectedSegment(null);
              }}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Segment Stats */}
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-3">Segment Statistics</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-gray-500">Total Customers</p>
                  <p className="text-lg font-semibold text-gray-900 mt-1">{selectedSegment.count.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Percentage</p>
                  <p className="text-lg font-semibold text-gray-900 mt-1">{selectedSegment.percentage}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Avg Spend</p>
                  <p className="text-lg font-semibold text-gray-900 mt-1">{selectedSegment.avgSpend}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Avg Frequency</p>
                  <p className="text-lg font-semibold text-gray-900 mt-1">{selectedSegment.avgFrequency}</p>
                </div>
              </div>
            </div>

            {/* Top Outlets */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Top Outlets Visited</h4>
              <div className="space-y-2">
                {[
                  { outlet: 'Downtown', visits: 1245, percentage: 45 },
                  { outlet: 'Marina', visits: 892, percentage: 32 },
                  { outlet: 'Mall Branch', visits: 634, percentage: 23 }
                ].map((item) => (
                  <div key={item.outlet} className="flex items-center justify-between max-sm:flex-wrap gap-y-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{item.outlet}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-500">{item.visits} visits</span>
                      <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#F43F5E] rounded-full" style={{ width: `${item.percentage}%` }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Preferred Items */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Preferred Items/Categories</h4>
              <div className="space-y-2">
                {[
                  { category: 'Main Courses', orders: 2340 },
                  { category: 'Beverages', orders: 1892 },
                  { category: 'Desserts', orders: 1456 }
                ].map((item) => (
                  <div key={item.category} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="text-sm text-gray-700">{item.category}</span>
                    <span className="text-sm font-medium text-gray-900">{item.orders.toLocaleString()} orders</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Best Contact Channel */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Best Contact Channel</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-green-900">WhatsApp</span>
                  </div>
                  <span className="text-sm font-semibold text-green-900">58%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-blue-900">SMS</span>
                  </div>
                  <span className="text-sm font-semibold text-blue-900">28%</span>
                </div>
              </div>
            </div>

            {/* Recommended Action */}
            <div className="bg-rose-50 rounded-lg border border-rose-200 p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Recommended Action</h4>
              <p className="text-sm text-gray-700 mb-3">{selectedSegment.action}</p>
              <button className="w-full px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors">
                Create Campaign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}