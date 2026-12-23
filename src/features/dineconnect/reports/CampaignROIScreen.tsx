import React, { useState } from 'react';
import {
  ArrowLeft, Download, Settings, TrendingUp, TrendingDown,
  Target, DollarSign, MessageSquare, Users, Activity, Percent,
  Filter, Calendar, MapPin, Eye, ChevronRight, X, Search,
  Trophy, BarChart3, PieChart as PieChartIcon, Send, Mail,
  Phone, CheckCircle, MousePointer, ShoppingCart, Gift,
  Award, Wallet, Clock, ArrowUpCircle, ArrowDownCircle,
  ExternalLink, Copy, PlayCircle, Zap, Info, AlertTriangle
} from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Area, AreaChart
} from 'recharts';

interface CampaignROIScreenProps {
  onBack: () => void;
}

export function CampaignROIScreen({ onBack }: CampaignROIScreenProps) {
  const [dateRange, setDateRange] = useState('last-30-days');
  const [outlet, setOutlet] = useState('all');
  const [channel, setChannel] = useState('all');
  const [selectedKPI, setSelectedKPI] = useState<string | null>(null);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<any | null>(null);
  const [roiMode, setRoiMode] = useState<'attributed' | 'incremental'>('attributed');
  const [breakdownView, setBreakdownView] = useState<'channel' | 'outlet' | 'segment'>('channel');
  const [showSettings, setShowSettings] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data - KPIs
  const kpiData = [
    {
      id: 'campaigns',
      label: 'Total Campaigns',
      value: '24',
      subtext: 'This period',
      trend: '+4',
      trendUp: true,
      icon: Target,
      color: 'blue'
    },
    {
      id: 'revenue',
      label: 'Revenue Attributed',
      value: 'AED 287,450',
      subtext: 'Gross sales',
      trend: '+18.2%',
      trendUp: true,
      icon: DollarSign,
      color: 'green'
    },
    {
      id: 'discount-cost',
      label: 'Discount/Reward Cost',
      value: 'AED 34,890',
      subtext: 'Total incentives',
      trend: '+12.5%',
      trendUp: false,
      icon: Gift,
      color: 'orange'
    },
    {
      id: 'messaging-cost',
      label: 'Messaging Cost',
      value: 'AED 4,230',
      subtext: 'SMS/WhatsApp/Email',
      trend: '+8.1%',
      trendUp: false,
      icon: MessageSquare,
      color: 'purple'
    },
    {
      id: 'roi',
      label: 'Net ROI',
      value: '638%',
      subtext: 'Period average',
      trend: '+45%',
      trendUp: true,
      icon: TrendingUp,
      color: 'teal'
    },
    {
      id: 'conversion',
      label: 'Avg Conversion Rate',
      value: '24.3%',
      subtext: 'Orders / Delivered',
      trend: '+3.2%',
      trendUp: true,
      icon: Percent,
      color: 'rose'
    }
  ];

  // Mock data - Campaign Leaderboard
  const campaignLeaderboard = [
    {
      id: 'CAMP-001',
      name: 'Weekend Brunch Special',
      channel: 'WhatsApp',
      tag: 'Promo',
      audience: 4567,
      ordersAttributed: 892,
      revenueAttributed: 'AED 67,340',
      discountCost: 'AED 8,920',
      messagingCost: 'AED 456',
      roi: 618,
      status: 'Completed',
      conversionRate: 19.5
    },
    {
      id: 'CAMP-002',
      name: 'Win-back Inactive Customers',
      channel: 'SMS',
      tag: 'Win-back',
      audience: 2345,
      ordersAttributed: 567,
      revenueAttributed: 'AED 45,230',
      discountCost: 'AED 6,780',
      messagingCost: 'AED 234',
      roi: 545,
      status: 'Completed',
      conversionRate: 24.2
    },
    {
      id: 'CAMP-003',
      name: 'Birthday Month Rewards',
      channel: 'Email',
      tag: 'Birthday',
      audience: 1234,
      ordersAttributed: 678,
      revenueAttributed: 'AED 56,890',
      discountCost: 'AED 3,450',
      messagingCost: 'AED 123',
      roi: 1492,
      status: 'Completed',
      conversionRate: 54.9
    },
    {
      id: 'CAMP-004',
      name: 'Delivery 20% Off',
      channel: 'WhatsApp',
      tag: 'Promo',
      audience: 5678,
      ordersAttributed: 1234,
      revenueAttributed: 'AED 89,450',
      discountCost: 'AED 17,890',
      messagingCost: 'AED 567',
      roi: 385,
      status: 'Active',
      conversionRate: 21.7
    },
    {
      id: 'CAMP-005',
      name: 'Loyalty Tier Upgrade',
      channel: 'SMS',
      tag: 'Loyalty',
      audience: 892,
      ordersAttributed: 345,
      revenueAttributed: 'AED 28,540',
      discountCost: 'AED 2,340',
      messagingCost: 'AED 89',
      roi: 1075,
      status: 'Completed',
      conversionRate: 38.7
    }
  ];

  // Mock data - ROI Breakdown by Channel
  const roiByChannel = [
    { channel: 'WhatsApp', campaigns: 12, revenue: 156780, cost: 26836, roi: 484, value: 484 },
    { channel: 'SMS', campaigns: 8, revenue: 73770, cost: 9403, roi: 684, value: 684 },
    { channel: 'Email', campaigns: 4, revenue: 56900, cost: 3573, roi: 1492, value: 1492 }
  ];

  // Mock data - ROI Breakdown by Outlet
  const roiByOutlet = [
    { outlet: 'Downtown', campaigns: 15, revenue: 134520, cost: 18745, roi: 618 },
    { outlet: 'Marina', campaigns: 12, revenue: 98340, cost: 14287, roi: 588 },
    { outlet: 'Mall Branch', campaigns: 9, revenue: 54590, cost: 6580, roi: 729 }
  ];

  // Mock data - ROI Breakdown by Segment
  const roiBySegment = [
    { segment: 'VIP', campaigns: 6, revenue: 89450, cost: 8920, roi: 903 },
    { segment: 'Regular', campaigns: 12, revenue: 123890, cost: 18945, roi: 554 },
    { segment: 'Inactive', campaigns: 6, revenue: 74110, cost: 11747, roi: 531 }
  ];

  const COLORS = ['#F43F5E', '#EC4899', '#FB7185', '#FDA4AF'];

  // Mock data - Campaign Detail (for drawer)
  const campaignDetail = {
    id: 'CAMP-001',
    name: 'Weekend Brunch Special',
    status: 'Completed',
    channel: 'WhatsApp',
    dateRange: '2026-02-01 to 2026-02-15',
    funnel: {
      sent: 4567,
      delivered: 4523,
      clicked: 1234,
      converted: 892,
      redeemed: 856,
      revenue: 67340
    },
    revenue: {
      grossSales: 67340,
      netSales: 58420,
      avgTicket: 75.49,
      newCustomers: 234,
      returningCustomers: 658
    },
    costs: {
      discountAmount: 8920,
      walletCredit: 0,
      pointsValue: 0,
      messagingCost: 456,
      totalCost: 9376
    },
    roi: {
      roiPercent: 618,
      profitEstimate: 28456,
      breakEvenOrders: 124
    },
    attributedOrders: [
      {
        orderId: 'ORD-5678',
        dateTime: '2026-02-14 18:45',
        customer: 'Ahmed Al Mansoori',
        outlet: 'Downtown',
        channel: 'Dine-in',
        orderTotal: 'AED 156',
        discountUsed: 'AED 20',
        attributionReason: 'Clicked link'
      },
      {
        orderId: 'ORD-5679',
        dateTime: '2026-02-14 19:12',
        customer: 'Sarah Mohammed',
        outlet: 'Marina',
        channel: 'Delivery',
        orderTotal: 'AED 245',
        discountUsed: 'AED 30',
        attributionReason: 'Used coupon code'
      },
      {
        orderId: 'ORD-5680',
        dateTime: '2026-02-14 20:05',
        customer: 'Fatima Hassan',
        outlet: 'Downtown',
        channel: 'Dine-in',
        orderTotal: 'AED 89',
        discountUsed: 'AED 15',
        attributionReason: 'Auto-applied offer'
      }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-700';
      case 'Completed': return 'bg-blue-100 text-blue-700';
      case 'Draft': return 'bg-gray-100 text-gray-700';
      case 'Scheduled': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'WhatsApp': return MessageSquare;
      case 'SMS': return Phone;
      case 'Email': return Mail;
      default: return Send;
    }
  };

  const getChannelColor = (channel: string) => {
    switch (channel) {
      case 'WhatsApp': return 'bg-green-100 text-green-700';
      case 'SMS': return 'bg-blue-100 text-blue-700';
      case 'Email': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTagColor = (tag: string) => {
    switch (tag) {
      case 'Win-back': return 'bg-orange-100 text-orange-700';
      case 'Birthday': return 'bg-pink-100 text-pink-700';
      case 'Promo': return 'bg-rose-100 text-rose-700';
      case 'Loyalty': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleCampaignClick = (campaign: any) => {
    setSelectedCampaign(campaign);
    setShowDetailDrawer(true);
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
          <h1 className="text-xl font-semibold text-gray-900">Campaign ROI</h1>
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
            <option value="this-month">This Month</option>
            <option value="last-month">Last Month</option>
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
            <option value="whatsapp">WhatsApp</option>
            <option value="sms">SMS</option>
            <option value="email">Email</option>
          </select>

          <button className="px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>

          <button
            onClick={() => setShowSettings(true)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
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
                <p className="text-xl font-semibold text-gray-900">{kpi.value}</p>
                <p className="text-xs text-gray-500 mt-1">{kpi.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{kpi.subtext}</p>
              </button>
            ))}
          </div>

          {/* ROI Mode Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button
                onClick={() => setRoiMode('attributed')}
                className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-colors ${
                  roiMode === 'attributed'
                    ? 'bg-[#F43F5E] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Attributed ROI
              </button>
              <button
                onClick={() => setRoiMode('incremental')}
                className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-colors ${
                  roiMode === 'incremental'
                    ? 'bg-[#F43F5E] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Incremental ROI
              </button>
              <div className="ml-2 p-2 bg-blue-50 rounded-lg border border-blue-200">
                <Info className="w-4 h-4 text-blue-600 inline mr-2" />
                <span className="text-xs text-blue-700">
                  {roiMode === 'attributed' 
                    ? 'Shows total revenue from campaign interactions'
                    : 'Shows uplift vs control group (requires holdout setup)'}
                </span>
              </div>
            </div>
          </div>

          {/* ROI Leaderboard + Breakdown */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* ROI Leaderboard */}
            <div className="xl:col-span-8 bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="font-semibold text-gray-900">Campaign ROI Leaderboard</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Performance ranking by ROI</p>
                </div>
                <div className="relative max-sm:w-full">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search campaigns..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] w-full sm:w-64"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[920px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Campaign</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Audience</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Orders</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Revenue</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Costs</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">ROI%</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {campaignLeaderboard.map((campaign, index) => (
                      <tr 
                        key={campaign.id} 
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => handleCampaignClick(campaign)}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                              <Trophy className={`w-4 h-4 ${index === 0 ? 'text-yellow-600' : index === 1 ? 'text-gray-400' : index === 2 ? 'text-orange-600' : 'text-rose-600'}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-gray-900 truncate">{campaign.name}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className={`whitespace-nowrap px-2 py-0.5 rounded text-xs font-medium ${getChannelColor(campaign.channel)}`}>
                                  {campaign.channel}
                                </span>
                                <span className={`whitespace-nowrap px-2 py-0.5 rounded text-xs font-medium ${getTagColor(campaign.tag)}`}>
                                  {campaign.tag}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center text-gray-700">{campaign.audience.toLocaleString()}</td>
                        <td className="py-3 px-4 text-center">
                          <div>
                            <p className="font-semibold text-gray-900">{campaign.ordersAttributed}</p>
                            <p className="text-xs text-gray-500">{campaign.conversionRate}% conv.</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-gray-900">{campaign.revenueAttributed}</td>
                        <td className="py-3 px-4 text-right text-gray-700">
                          <div className="text-xs">
                            <p>{campaign.discountCost}</p>
                            <p className="text-gray-500">+{campaign.messagingCost}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-sm font-bold ${
                            campaign.roi >= 500 ? 'bg-green-100 text-green-700' :
                            campaign.roi >= 300 ? 'bg-teal-100 text-teal-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            <TrendingUp className="w-3 h-3" />
                            {campaign.roi}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${getStatusColor(campaign.status)}`}>
                            {campaign.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                            <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                              <ExternalLink className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ROI Breakdown */}
            <div className="xl:col-span-4 bg-white rounded-lg border border-gray-200 p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900">ROI Breakdown</h3>
                <p className="text-sm text-gray-500 mt-0.5">Performance by category</p>
              </div>

              <div className="flex items-center gap-2 mb-4 max-2xl:flex-wrap">
                <button
                  onClick={() => setBreakdownView('channel')}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    breakdownView === 'channel' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  By Channel
                </button>
                <button
                  onClick={() => setBreakdownView('outlet')}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    breakdownView === 'outlet' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  By Outlet
                </button>
                <button
                  onClick={() => setBreakdownView('segment')}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    breakdownView === 'segment' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  By Segment
                </button>
              </div>

              {breakdownView === 'channel' && (
                <div>
                  <div className="h-48 mb-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={roiByChannel}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis dataKey="channel" stroke="#6B7280" style={{ fontSize: '12px' }} />
                        <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Bar dataKey="roi" fill="#F43F5E" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-3">
                    {roiByChannel.map((item) => (
                      <div key={item.channel} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">{item.channel}</span>
                          <span className="text-lg font-bold text-[#F43F5E]">{item.roi}%</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <p className="text-gray-500">Campaigns</p>
                            <p className="font-semibold text-gray-900">{item.campaigns}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Revenue</p>
                            <p className="font-semibold text-gray-900">AED {item.revenue.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {breakdownView === 'outlet' && (
                <div className="space-y-3">
                  {roiByOutlet.map((item) => (
                    <div key={item.outlet} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-900">{item.outlet}</span>
                        </div>
                        <span className="text-lg font-bold text-[#F43F5E]">{item.roi}%</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <p className="text-gray-500">Campaigns</p>
                          <p className="font-semibold text-gray-900">{item.campaigns}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Revenue</p>
                          <p className="font-semibold text-gray-900">AED {item.revenue.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {breakdownView === 'segment' && (
                <div className="space-y-3">
                  {roiBySegment.map((item) => (
                    <div key={item.segment} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-900">{item.segment}</span>
                        </div>
                        <span className="text-lg font-bold text-[#F43F5E]">{item.roi}%</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <p className="text-gray-500">Campaigns</p>
                          <p className="font-semibold text-gray-900">{item.campaigns}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Revenue</p>
                          <p className="font-semibold text-gray-900">AED {item.revenue.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Best Practices / Insights */}
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg border border-rose-200 p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F43F5E] flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 mb-2">Campaign Insights & Recommendations</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white rounded-lg p-4 border border-rose-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Trophy className="w-4 h-4 text-green-600" />
                      <h4 className="font-medium text-gray-900 text-sm">Best Performer</h4>
                    </div>
                    <p className="text-xs text-gray-600">Birthday campaigns show 1492% ROI - replicate this strategy</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-rose-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-4 h-4 text-blue-600" />
                      <h4 className="font-medium text-gray-900 text-sm">Optimization Tip</h4>
                    </div>
                    <p className="text-xs text-gray-600">WhatsApp campaigns have 21% higher engagement than SMS</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-rose-200">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-orange-600" />
                      <h4 className="font-medium text-gray-900 text-sm">Watch Out</h4>
                    </div>
                    <p className="text-xs text-gray-600">Average discount cost increased by 12.5% - monitor profitability</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Campaign Detail Drawer */}
      {showDetailDrawer && selectedCampaign && (
        <div className="fixed inset-y-0 right-0 w-[900px] bg-white shadow-2xl border-l border-gray-200 flex flex-col z-40 max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-rose-100 flex items-center justify-center">
                {React.createElement(getChannelIcon(selectedCampaign.channel), { className: 'w-5 h-5 text-rose-600' })}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{selectedCampaign.name}</h3>
                <p className="text-sm text-gray-500">{selectedCampaign.id}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm whitespace-nowrap">
                <Copy className="w-4 h-4" />
                Duplicate
              </button>
              <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm whitespace-nowrap">
                <ExternalLink className="w-4 h-4" />
                Open
              </button>
              <button className="px-3 py-1.5 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center gap-2 text-sm whitespace-nowrap">
                <Download className="w-4 h-4" />
                Export
              </button>
              <button
                onClick={() => {
                  setShowDetailDrawer(false);
                  setSelectedCampaign(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {/* Funnel KPIs */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Campaign Funnel</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-3">
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Send className="w-4 h-4 text-blue-600" />
                    <span className="text-xs text-blue-700 font-medium">Sent</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-blue-900">{campaignDetail.funnel.sent.toLocaleString()}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-700 font-medium">Delivered</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-green-900">{campaignDetail.funnel.delivered.toLocaleString()}</p>
                  <p className="text-xs text-green-600 mt-1">{((campaignDetail.funnel.delivered / campaignDetail.funnel.sent) * 100).toFixed(1)}%</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <MousePointer className="w-4 h-4 text-purple-600" />
                    <span className="text-xs text-purple-700 font-medium">Clicked</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-purple-900">{campaignDetail.funnel.clicked.toLocaleString()}</p>
                  <p className="text-xs text-purple-600 mt-1">{((campaignDetail.funnel.clicked / campaignDetail.funnel.delivered) * 100).toFixed(1)}% CTR</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                  <div className="flex items-center gap-2 mb-2">
                    <ShoppingCart className="w-4 h-4 text-orange-600" />
                    <span className="text-xs text-orange-700 font-medium">Converted</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-orange-900">{campaignDetail.funnel.converted.toLocaleString()}</p>
                  <p className="text-xs text-orange-600 mt-1">{((campaignDetail.funnel.converted / campaignDetail.funnel.delivered) * 100).toFixed(1)}% conv</p>
                </div>
                <div className="bg-rose-50 rounded-lg p-4 border border-rose-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Gift className="w-4 h-4 text-rose-600" />
                    <span className="text-xs text-rose-700 font-medium">Redeemed</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-rose-900">{campaignDetail.funnel.redeemed.toLocaleString()}</p>
                  <p className="text-xs text-rose-600 mt-1">{((campaignDetail.funnel.redeemed / campaignDetail.funnel.converted) * 100).toFixed(1)}%</p>
                </div>
                <div className="bg-teal-50 rounded-lg p-4 border border-teal-200">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-4 h-4 text-teal-600" />
                    <span className="text-xs text-teal-700 font-medium">Revenue</span>
                  </div>
                  <p className="text-xl font-bold text-teal-900">AED {campaignDetail.funnel.revenue.toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* ROI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Revenue & Orders */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  Revenue & Orders
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Gross Sales</span>
                    <span className="font-semibold text-gray-900">AED {campaignDetail.revenue.grossSales.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Net Sales</span>
                    <span className="font-semibold text-gray-900">AED {campaignDetail.revenue.netSales.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                    <span className="text-gray-600">Avg Ticket</span>
                    <span className="font-semibold text-gray-900">AED {campaignDetail.revenue.avgTicket}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100">
                    <div className="text-center p-2 bg-blue-50 rounded">
                      <p className="text-xs text-blue-600">New</p>
                      <p className="text-lg font-bold text-blue-900">{campaignDetail.revenue.newCustomers}</p>
                    </div>
                    <div className="text-center p-2 bg-green-50 rounded">
                      <p className="text-xs text-green-600">Returning</p>
                      <p className="text-lg font-bold text-green-900">{campaignDetail.revenue.returningCustomers}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Costs */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Gift className="w-4 h-4 text-orange-600" />
                  Campaign Costs
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Discount Amount</span>
                    <span className="font-semibold text-gray-900">AED {campaignDetail.costs.discountAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Wallet Credit</span>
                    <span className="font-semibold text-gray-900">AED {campaignDetail.costs.walletCredit.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Points Value</span>
                    <span className="font-semibold text-gray-900">AED {campaignDetail.costs.pointsValue.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Messaging Cost</span>
                    <span className="font-semibold text-gray-900">AED {campaignDetail.costs.messagingCost.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-200">
                    <span className="text-gray-600 font-medium">Total Cost</span>
                    <span className="font-bold text-gray-900">AED {campaignDetail.costs.totalCost.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* ROI Summary */}
              <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-lg border border-rose-200 p-5">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-rose-600" />
                  ROI Summary
                </h4>
                <div className="space-y-3">
                  <div className="text-center p-4 bg-white rounded-lg border border-rose-200">
                    <p className="text-sm text-gray-600 mb-1">Campaign ROI</p>
                    <p className="text-3xl sm:text-4xl font-bold text-rose-600">{campaignDetail.roi.roiPercent}%</p>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Profit Estimate</span>
                    <span className="font-semibold text-gray-900">AED {campaignDetail.roi.profitEstimate.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Break-even Orders</span>
                    <span className="font-semibold text-gray-900">{campaignDetail.roi.breakEvenOrders}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Attribution Table */}
            <div className="bg-white rounded-lg border border-gray-200 p-5">
              <h4 className="font-semibold text-gray-900 mb-3">Attribution Details</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[920px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Order</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Customer</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Outlet</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Channel</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Total</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Discount</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Attribution</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {campaignDetail.attributedOrders.map((order) => (
                      <tr key={order.orderId} className="hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{order.orderId}</p>
                            <p className="text-xs text-gray-500">{order.dateTime}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-700">{order.customer}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-gray-400" />
                            <span className="text-gray-700">{order.outlet}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded whitespace-nowrap">
                            {order.channel}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-gray-900">{order.orderTotal}</td>
                        <td className="py-3 px-4 text-right text-orange-600">{order.discountUsed}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded whitespace-nowrap">
                            {order.attributionReason}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center">
                            <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                              <ExternalLink className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-[600px] max-h-[90vh] overflow-hidden max-w-[calc(100vw-2rem)]">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <h3 className="text-lg font-semibold text-gray-900 min-w-0">Attribution Settings</h3>
                <button
                  onClick={() => setShowSettings(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-1">Configure how campaign ROI is calculated</p>
            </div>

            <div className="p-4 sm:p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Attribution Window</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>24 hours</option>
                  <option>3 days</option>
                  <option selected>7 days</option>
                  <option>14 days</option>
                  <option>30 days</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">Orders within this window after campaign interaction will be attributed</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Attribution Model</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="radio" name="attribution" defaultChecked className="text-[#F43F5E] focus:ring-[#F43F5E]" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">First-touch attribution</p>
                      <p className="text-xs text-gray-500">Credit goes to the first campaign interaction</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="radio" name="attribution" className="text-[#F43F5E] focus:ring-[#F43F5E]" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Last-touch attribution</p>
                      <p className="text-xs text-gray-500">Credit goes to the last campaign interaction before order</p>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-3">
                  <input type="checkbox" className="rounded text-[#F43F5E] focus:ring-[#F43F5E]" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Use control group for incremental ROI</p>
                    <p className="text-xs text-gray-500">Compare against holdout group to measure true uplift</p>
                  </div>
                </label>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900 text-sm mb-1">About Attribution</h4>
                    <p className="text-xs text-blue-700">
                      Attribution determines which orders are credited to each campaign. Settings apply to all future calculations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowSettings(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors whitespace-nowrap"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}