import React, { useState } from 'react';
import {
  ArrowLeft, Download, Settings, TrendingUp, TrendingDown,
  Star, MessageSquare, Users, Clock, AlertCircle, CheckCircle,
  Filter, Calendar, MapPin, Eye, X, Search, ThumbsUp, ThumbsDown,
  Tag, FileText, BarChart3, PieChart as PieChartIcon, Activity,
  Zap, TrendingUp as TrendUp, MessageCircle, Phone, Mail, ShoppingBag,
  ChevronRight, AlertTriangle, Target, Flame, Package, DollarSign,
  Utensils, Timer, Sparkles, Building, Truck, Shield
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Area, AreaChart, Cell,
  PieChart, Pie
} from 'recharts';

interface FeedbackTrendsScreenProps {
  onBack: () => void;
}

export function FeedbackTrendsScreen({ onBack }: FeedbackTrendsScreenProps) {
  const [dateRange, setDateRange] = useState('last-30-days');
  const [outlet, setOutlet] = useState('all');
  const [channel, setChannel] = useState('all');
  const [selectedKPI, setSelectedKPI] = useState<string | null>(null);
  const [trendInterval, setTrendInterval] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [breakdownBy, setBreakdownBy] = useState<'outlet' | 'channel' | 'daypart'>('outlet');
  const [reasonFilter, setReasonFilter] = useState<'all' | 'detractors'>('all');
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);
  const [selectedResponse, setSelectedResponse] = useState<any | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('all');

  // Mock data - KPIs
  const kpiData = [
    {
      id: 'avg-rating',
      label: 'Avg Rating',
      value: '4.3',
      subtext: 'Out of 5.0',
      trend: '+0.2',
      trendUp: true,
      icon: Star,
      color: 'yellow'
    },
    {
      id: 'nps',
      label: 'NPS Score',
      value: '42',
      subtext: 'Promoters - Detractors',
      trend: '+8',
      trendUp: true,
      icon: Target,
      color: 'green'
    },
    {
      id: 'responses',
      label: 'Total Responses',
      value: '2,847',
      subtext: 'This period',
      trend: '+12.5%',
      trendUp: true,
      icon: MessageSquare,
      color: 'blue'
    },
    {
      id: 'low-ratings',
      label: 'Low Ratings',
      value: '8.4%',
      subtext: '≤2 stars',
      trend: '-2.1%',
      trendUp: true,
      icon: ThumbsDown,
      color: 'red'
    },
    {
      id: 'open-tickets',
      label: 'Open Tickets',
      value: '23',
      subtext: 'Needs attention',
      trend: '-5',
      trendUp: true,
      icon: AlertCircle,
      color: 'orange'
    },
    {
      id: 'resolution-time',
      label: 'Avg Resolution Time',
      value: '4.2h',
      subtext: 'SLA: 8h',
      trend: '-1.5h',
      trendUp: true,
      icon: Clock,
      color: 'purple'
    }
  ];

  // Mock data - Ratings Trend
  const ratingsTrend = [
    { date: 'Feb 01', rating: 4.1, tickets: 12, resolved: 10 },
    { date: 'Feb 05', rating: 4.2, tickets: 8, resolved: 8 },
    { date: 'Feb 10', rating: 4.0, tickets: 15, resolved: 12 },
    { date: 'Feb 15', rating: 4.3, tickets: 10, resolved: 9 },
    { date: 'Feb 20', rating: 4.4, tickets: 7, resolved: 7 },
    { date: 'Feb 25', rating: 4.3, tickets: 9, resolved: 8 }
  ];

  // Mock data - Outlet Breakdown
  const outletBreakdown = [
    { name: 'Downtown', avgRating: 4.5, lowRatingPct: 6.2, trend: 'up', responses: 892 },
    { name: 'Marina', avgRating: 4.3, lowRatingPct: 8.1, trend: 'up', responses: 756 },
    { name: 'Mall Branch', avgRating: 4.1, lowRatingPct: 11.4, trend: 'down', responses: 1199 }
  ];

  // Mock data - Channel Breakdown
  const channelBreakdown = [
    { name: 'Dine-in QR', avgRating: 4.4, lowRatingPct: 7.2, trend: 'up', responses: 1234 },
    { name: 'Receipt', avgRating: 4.3, lowRatingPct: 8.9, trend: 'stable', responses: 567 },
    { name: 'Online', avgRating: 4.2, lowRatingPct: 9.1, trend: 'up', responses: 678 },
    { name: 'Delivery', avgRating: 4.0, lowRatingPct: 12.3, trend: 'down', responses: 368 }
  ];

  // Mock data - Daypart Breakdown
  const daypartBreakdown = [
    { name: 'Breakfast', avgRating: 4.4, lowRatingPct: 7.5, trend: 'up', responses: 456 },
    { name: 'Lunch', avgRating: 4.2, lowRatingPct: 9.8, trend: 'stable', responses: 1234 },
    { name: 'Dinner', avgRating: 4.3, lowRatingPct: 8.1, trend: 'up', responses: 1157 }
  ];

  // Mock data - Complaint Reasons
  const complaintReasons = [
    { reason: 'Food Quality', count: 124, percentage: 28.5, trend: '+12%' },
    { reason: 'Service', count: 98, percentage: 22.5, trend: '+8%' },
    { reason: 'Speed', count: 87, percentage: 20.0, trend: '-5%' },
    { reason: 'Cleanliness', count: 45, percentage: 10.3, trend: '+3%' },
    { reason: 'Delivery Delay', count: 38, percentage: 8.7, trend: '+15%' },
    { reason: 'Packaging', count: 24, percentage: 5.5, trend: '+2%' },
    { reason: 'Pricing', count: 19, percentage: 4.5, trend: 'stable' }
  ];

  const REASON_COLORS = {
    'Food Quality': '#F43F5E',
    'Service': '#EC4899',
    'Speed': '#FB7185',
    'Cleanliness': '#FDA4AF',
    'Delivery Delay': '#F472B6',
    'Packaging': '#FBCFE8',
    'Pricing': '#FCE7F3'
  };

  // Mock data - Keywords
  const topKeywords = [
    { keyword: 'cold food', count: 45, sentiment: 'negative', trend: 'rising' },
    { keyword: 'slow service', count: 38, sentiment: 'negative', trend: 'stable' },
    { keyword: 'great taste', count: 156, sentiment: 'positive', trend: 'rising' },
    { keyword: 'friendly staff', count: 134, sentiment: 'positive', trend: 'stable' },
    { keyword: 'long wait', count: 32, sentiment: 'negative', trend: 'rising' },
    { keyword: 'fresh ingredients', count: 89, sentiment: 'positive', trend: 'stable' },
    { keyword: 'portion size', count: 28, sentiment: 'negative', trend: 'new' },
    { keyword: 'clean environment', count: 67, sentiment: 'positive', trend: 'stable' }
  ];

  // Mock data - Service Recovery
  const serviceRecoveryMetrics = {
    ticketsFromFeedback: 78.5,
    resolvedWithinSLA: 86.2,
    avgFirstResponse: '2.3h',
    avgResolution: '4.2h',
    repeatComplaintRate: 12.3
  };

  // Mock data - Responses
  const feedbackResponses = [
    {
      id: 'FB-001',
      dateTime: '2026-02-24 14:32',
      outlet: 'Downtown',
      channel: 'Dine-in QR',
      rating: 2,
      nps: null,
      reasons: ['Food Quality', 'Speed'],
      comment: 'Food arrived cold and took too long. Expected better quality.',
      ticketStatus: 'resolved',
      sla: 'within',
      customer: 'Ahmed Al Mansoori'
    },
    {
      id: 'FB-002',
      dateTime: '2026-02-24 18:45',
      outlet: 'Marina',
      channel: 'Receipt',
      rating: 5,
      nps: 10,
      reasons: ['Service'],
      comment: 'Outstanding service! Staff was friendly and attentive.',
      ticketStatus: 'none',
      sla: null,
      customer: 'Sarah Mohammed'
    },
    {
      id: 'FB-003',
      dateTime: '2026-02-24 12:15',
      outlet: 'Mall Branch',
      channel: 'Delivery',
      rating: 1,
      nps: null,
      reasons: ['Delivery Delay', 'Food Quality', 'Packaging'],
      comment: 'Order arrived 45 minutes late. Food was cold and packaging was damaged.',
      ticketStatus: 'open',
      sla: 'breach',
      customer: 'Fatima Hassan'
    },
    {
      id: 'FB-004',
      dateTime: '2026-02-24 20:30',
      outlet: 'Downtown',
      channel: 'Online',
      rating: 4,
      nps: 8,
      reasons: ['Service'],
      comment: 'Good experience overall, but a bit noisy during peak hours.',
      ticketStatus: 'none',
      sla: null,
      customer: 'Omar Khalil'
    }
  ];

  const getBreakdownData = () => {
    switch (breakdownBy) {
      case 'outlet': return outletBreakdown;
      case 'channel': return channelBreakdown;
      case 'daypart': return daypartBreakdown;
      default: return outletBreakdown;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-3 h-3 text-green-600" />;
      case 'down': return <TrendingDown className="w-3 h-3 text-red-600" />;
      default: return <Activity className="w-3 h-3 text-gray-400" />;
    }
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return 'text-green-600';
    if (rating >= 4.0) return 'text-blue-600';
    if (rating >= 3.5) return 'text-yellow-600';
    if (rating >= 3.0) return 'text-orange-600';
    return 'text-red-600';
  };

  const getTicketStatusBadge = (status: string, sla: string | null) => {
    if (status === 'none') return null;
    if (status === 'resolved') {
      return (
        <div className="flex items-center gap-1">
          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded font-medium whitespace-nowrap">
            Resolved
          </span>
          {sla === 'within' && (
            <CheckCircle className="w-3 h-3 text-green-600" />
          )}
        </div>
      );
    }
    if (status === 'open') {
      return (
        <div className="flex items-center gap-1">
          <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded font-medium whitespace-nowrap">
            Open
          </span>
          {sla === 'breach' && (
            <AlertCircle className="w-3 h-3 text-red-600" />
          )}
        </div>
      );
    }
    return null;
  };

  const getSentimentColor = (sentiment: string) => {
    return sentiment === 'positive' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
  };

  const handleResponseClick = (response: any) => {
    setSelectedResponse(response);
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
          <h1 className="text-xl font-semibold text-gray-900">Feedback Trends</h1>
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
            <option value="dine-in">Dine-in QR</option>
            <option value="receipt">Receipt</option>
            <option value="online">Online</option>
            <option value="delivery">Delivery</option>
          </select>

          <button className="px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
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
                <p className="text-xl font-semibold text-gray-900">{kpi.value}</p>
                <p className="text-xs text-gray-500 mt-1">{kpi.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{kpi.subtext}</p>
              </button>
            ))}
          </div>

          {/* Ratings Trend + Breakdown */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* Ratings Trend */}
            <div className="xl:col-span-8 bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="font-semibold text-gray-900">Ratings Trend</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Average rating over time</p>
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <button
                    onClick={() => setTrendInterval('daily')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      trendInterval === 'daily' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Daily
                  </button>
                  <button
                    onClick={() => setTrendInterval('weekly')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      trendInterval === 'weekly' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Weekly
                  </button>
                  <button
                    onClick={() => setTrendInterval('monthly')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      trendInterval === 'monthly' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Monthly
                  </button>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={ratingsTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="date" stroke="#6B7280" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} domain={[0, 5]} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="rating" 
                      stroke="#F43F5E" 
                      strokeWidth={2}
                      dot={{ fill: '#F43F5E', r: 4 }}
                      name="Avg Rating"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="tickets" 
                      stroke="#EC4899" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Tickets Created"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Breakdown */}
            <div className="xl:col-span-4 bg-white rounded-lg border border-gray-200 p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900">Breakdown</h3>
                <p className="text-sm text-gray-500 mt-0.5">Performance by category</p>
              </div>

              <div className="flex items-center gap-2 mb-4 max-sm:flex-wrap">
                <button
                  onClick={() => setBreakdownBy('outlet')}
                  className={`whitespace-nowrap flex-1 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    breakdownBy === 'outlet' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Outlet
                </button>
                <button
                  onClick={() => setBreakdownBy('channel')}
                  className={`whitespace-nowrap flex-1 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    breakdownBy === 'channel' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Channel
                </button>
                <button
                  onClick={() => setBreakdownBy('daypart')}
                  className={`whitespace-nowrap flex-1 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    breakdownBy === 'daypart' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Daypart
                </button>
              </div>

              <div className="space-y-3">
                {getBreakdownData().map((item) => (
                  <div key={item.name} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-900">{item.name}</span>
                        {getTrendIcon(item.trend)}
                      </div>
                      <span className={`text-lg font-bold ${getRatingColor(item.avgRating)}`}>
                        {item.avgRating}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="text-gray-500">Low ratings: </span>
                        <span className="font-semibold text-red-600">{item.lowRatingPct}%</span>
                      </div>
                      <span className="text-gray-500">{item.responses} responses</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Complaint Reasons + Keywords */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* Reasons Trend */}
            <div className="xl:col-span-7 bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="font-semibold text-gray-900">Complaint Reasons</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Top feedback themes</p>
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <button
                    onClick={() => setReasonFilter('all')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      reasonFilter === 'all' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setReasonFilter('detractors')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      reasonFilter === 'detractors' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Detractors
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                {complaintReasons.map((item) => (
                  <div key={item.reason} className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1 max-sm:flex-wrap gap-y-2">
                        <span className="text-sm font-medium text-gray-900">{item.reason}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600">{item.count}</span>
                          <span className={`text-xs ${item.trend.includes('+') ? 'text-red-600' : item.trend.includes('-') ? 'text-green-600' : 'text-gray-500'}`}>
                            {item.trend}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden min-w-0">
                          <div 
                            className="h-full rounded-full" 
                            style={{ 
                              width: `${item.percentage}%`,
                              backgroundColor: REASON_COLORS[item.reason as keyof typeof REASON_COLORS]
                            }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-500 w-12 text-right">{item.percentage}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Keywords & Sentiment */}
            <div className="xl:col-span-5 bg-white rounded-lg border border-gray-200 p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900">Keywords & Sentiment</h3>
                <p className="text-sm text-gray-500 mt-0.5">Trending topics</p>
              </div>
              <div className="space-y-2">
                {topKeywords.map((item) => (
                  <div 
                    key={item.keyword} 
                    className="flex items-center justify-between p-2 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${getSentimentColor(item.sentiment)}`}>
                        {item.keyword}
                      </span>
                      {item.trend === 'rising' && (
                        <Flame className="w-3 h-3 text-orange-600" />
                      )}
                      {item.trend === 'new' && (
                        <Sparkles className="w-3 h-3 text-purple-600" />
                      )}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Service Recovery Performance */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* Service Recovery Metrics */}
            <div className="xl:col-span-6 bg-white rounded-lg border border-gray-200 p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900">Service Recovery Performance</h3>
                <p className="text-sm text-gray-500 mt-0.5">Closed-loop feedback management</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span className="text-xs text-blue-700 font-medium">Tickets Created</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-blue-900">{serviceRecoveryMetrics.ticketsFromFeedback}%</p>
                  <p className="text-xs text-blue-600 mt-1">From feedback</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-700 font-medium">Within SLA</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-green-900">{serviceRecoveryMetrics.resolvedWithinSLA}%</p>
                  <p className="text-xs text-green-600 mt-1">Resolution rate</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-purple-600" />
                    <span className="text-xs text-purple-700 font-medium">First Response</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-purple-900">{serviceRecoveryMetrics.avgFirstResponse}</p>
                  <p className="text-xs text-purple-600 mt-1">Average time</p>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-orange-600" />
                    <span className="text-xs text-orange-700 font-medium">Repeat Rate</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-orange-900">{serviceRecoveryMetrics.repeatComplaintRate}%</p>
                  <p className="text-xs text-orange-600 mt-1">Within 30 days</p>
                </div>
              </div>
            </div>

            {/* Resolution Impact */}
            <div className="xl:col-span-6 bg-white rounded-lg border border-gray-200 p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900">Resolution Impact</h3>
                <p className="text-sm text-gray-500 mt-0.5">Before/After comparison</p>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-green-900">Resolved within 4h</span>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-green-900">+32%</p>
                  <p className="text-xs text-green-700 mt-1">Rating improvement after resolution</p>
                </div>
                <div className="p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border border-orange-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-orange-900">Resolved after 24h</span>
                    <TrendingDown className="w-4 h-4 text-orange-600" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-orange-900">+8%</p>
                  <p className="text-xs text-orange-700 mt-1">Rating improvement after resolution</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700">
                      <strong>Insight:</strong> Fast resolution (within 4h) drives 4x better recovery than delayed responses.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Anomaly Detection */}
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg border border-rose-200 p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F43F5E] flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 mb-2">Anomaly Detection & Insights</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white rounded-lg p-4 border border-rose-200">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-orange-600" />
                      <h4 className="font-medium text-gray-900 text-sm">Alert</h4>
                    </div>
                    <p className="text-xs text-gray-600">Mall Branch food complaints +35% this week</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-rose-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Utensils className="w-4 h-4 text-rose-600" />
                      <h4 className="font-medium text-gray-900 text-sm">Item Correlation</h4>
                    </div>
                    <p className="text-xs text-gray-600">Burger X mentioned in 18 low ratings</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-rose-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Timer className="w-4 h-4 text-blue-600" />
                      <h4 className="font-medium text-gray-900 text-sm">Speed Insight</h4>
                    </div>
                    <p className="text-xs text-gray-600">Prep time &gt;18 min correlates with 2★ ratings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Responses Explorer */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div>
                <h3 className="font-semibold text-gray-900">Response Explorer</h3>
                <p className="text-sm text-gray-500 mt-0.5">Detailed feedback records</p>
              </div>
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <select
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                >
                  <option value="all">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                  <option value="detractors">Detractors</option>
                </select>
                <div className="relative max-sm:w-full">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] w-full sm:w-64"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[920px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Date/Time</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Outlet</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Channel</th>
                    <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Rating</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Reasons</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Comment</th>
                    <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Ticket</th>
                    <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {feedbackResponses.map((response) => (
                    <tr 
                      key={response.id} 
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleResponseClick(response)}
                    >
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-gray-900">{response.dateTime.split(' ')[0]}</p>
                          <p className="text-xs text-gray-500">{response.dateTime.split(' ')[1]}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-700">{response.outlet}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded whitespace-nowrap">
                          {response.channel}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Star className={`w-4 h-4 ${response.rating >= 4 ? 'text-yellow-500 fill-yellow-500' : 'text-red-500 fill-red-500'}`} />
                          <span className={`font-semibold ${getRatingColor(response.rating)}`}>{response.rating}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {response.reasons.slice(0, 2).map((reason) => (
                            <span key={reason} className="px-2 py-0.5 bg-rose-100 text-rose-700 text-xs rounded whitespace-nowrap">
                              {reason}
                            </span>
                          ))}
                          {response.reasons.length > 2 && (
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded whitespace-nowrap">
                              +{response.reasons.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-gray-700 truncate max-w-xs">{response.comment}</p>
                      </td>
                      <td className="py-3 px-4 text-center">
                        {getTicketStatusBadge(response.ticketStatus, response.sla)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                          {response.ticketStatus === 'none' && (
                            <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                              <FileText className="w-4 h-4 text-gray-600" />
                            </button>
                          )}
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

      {/* Response Detail Drawer */}
      {showDetailDrawer && selectedResponse && (
        <div className="fixed inset-y-0 right-0 w-[500px] bg-white shadow-2xl border-l border-gray-200 flex flex-col z-40 max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900">Feedback Details</h3>
              <p className="text-sm text-gray-500">{selectedResponse.id}</p>
            </div>
            <button
              onClick={() => {
                setShowDetailDrawer(false);
                setSelectedResponse(null);
              }}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Rating & Status */}
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < selectedResponse.rating
                          ? 'text-yellow-500 fill-yellow-500'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className={`text-xl sm:text-2xl font-bold ${getRatingColor(selectedResponse.rating)}`}>
                  {selectedResponse.rating}/5
                </span>
              </div>
              {selectedResponse.nps !== null && (
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">NPS Score</span>
                    <span className="text-lg font-bold text-gray-900">{selectedResponse.nps}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Context */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Context</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Date & Time</span>
                  <span className="font-medium text-gray-900">{selectedResponse.dateTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Outlet</span>
                  <span className="font-medium text-gray-900">{selectedResponse.outlet}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Channel</span>
                  <span className="font-medium text-gray-900">{selectedResponse.channel}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Customer</span>
                  <span className="font-medium text-gray-900">{selectedResponse.customer}</span>
                </div>
              </div>
            </div>

            {/* Reasons */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Reason Tags</h4>
              <div className="flex flex-wrap gap-2">
                {selectedResponse.reasons.map((reason: string) => (
                  <span key={reason} className="px-3 py-1.5 bg-rose-100 text-rose-700 text-sm rounded font-medium">
                    {reason}
                  </span>
                ))}
              </div>
            </div>

            {/* Comment */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Comment</h4>
              <p className="text-sm text-gray-700 leading-relaxed">{selectedResponse.comment}</p>
            </div>

            {/* Ticket Status */}
            {selectedResponse.ticketStatus !== 'none' && (
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Ticket Timeline</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 text-sm">Ticket Created</p>
                      <p className="text-xs text-gray-500 mt-0.5">2026-02-24 14:35</p>
                    </div>
                  </div>
                  {selectedResponse.ticketStatus === 'resolved' && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 text-sm">Resolved</p>
                        <p className="text-xs text-gray-500 mt-0.5">2026-02-24 16:45</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Actions */}
            {selectedResponse.ticketStatus === 'none' && (
              <button className="w-full px-4 py-3 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" />
                Create Ticket
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
