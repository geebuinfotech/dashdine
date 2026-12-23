import React, { useState } from 'react';
import {
  ArrowLeft, Plus, Search, Settings, Download, Save, Eye, History,
  TrendingUp, TrendingDown, Target, AlertTriangle, MessageSquare,
  Edit, Copy, MoreVertical, Check, X, Clock, Play, Pause,
  Users, Gift, Star, Award, Send, Zap, Bot, Filter, Activity,
  RefreshCw, ChevronRight, ChevronDown, Info, Building2,
  Tag, Ticket, Package, BarChart3, TestTube, Upload,
  Layers, Sliders, MousePointerClick, Receipt, FileText,
  ThumbsUp, ThumbsDown, MessageCircle, Mail, Smartphone,
  QrCode, ShoppingBag, Truck, Globe, Link2, Share2, Radio,
  XCircle, Heart, Sparkles, Coffee, Calendar, Bell,
  Shield, ShieldCheck, Lock, Unlock, AlertCircle,
  CheckCircle, Image, Type, List, Menu, Grid3x3,
  DollarSign, Wallet, CreditCard, Phone, Smile, Frown,
  Meh, Hash, Percent, ChevronUp, User, UserCheck,
  ExternalLink, MapPin, Utensils, ShoppingCart, AlertOctagon,
  ClipboardList, Timer, Bookmark, BookOpen, Inbox,
  Archive, Trash2, UserCircle, Flag, TrendingUpIcon,
  CheckCircle2, Repeat, ArrowUpCircle, Paperclip, Camera,
  FileDown, FileSpreadsheet, Maximize2, Minimize2
} from 'lucide-react';

interface NPSAnalyticsScreenProps {
  onBack: () => void;
}

export function NPSAnalyticsScreen({ onBack }: NPSAnalyticsScreenProps) {
  const [dateRange, setDateRange] = useState('last-30-days');
  const [selectedOutlet, setSelectedOutlet] = useState('all');
  const [selectedChannel, setSelectedChannel] = useState('all');
  const [trendTimeframe, setTrendTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [breakdownDimension, setBreakdownDimension] = useState<'outlet' | 'channel' | 'daypart'>('outlet');
  const [reasonsFilter, setReasonsFilter] = useState<'detractors' | 'promoters' | 'all'>('detractors');
  const [showOutletDrawer, setShowOutletDrawer] = useState(false);
  const [selectedOutletDetail, setSelectedOutletDetail] = useState<any>(null);
  const [showResponseDrawer, setShowResponseDrawer] = useState(false);
  const [selectedResponse, setSelectedResponse] = useState<any>(null);
  const [outletDrawerTab, setOutletDrawerTab] = useState<'snapshot' | 'daypart' | 'reasons' | 'tickets' | 'actions'>('snapshot');

  // Mock data - KPIs
  const kpiData = [
    { label: 'NPS Score', value: '+42', trend: '+5', icon: Target, color: 'rose', description: 'Promoters% - Detractors%' },
    { label: 'Total Responses', value: '2,847', trend: '+12%', icon: MessageSquare, color: 'blue', description: 'Last 30 days' },
    { label: 'Response Rate', value: '34.2%', trend: '+2.1%', icon: Activity, color: 'purple', description: 'Of all surveys sent' },
    { label: 'Promoters', value: '58.4%', trend: '+4.2%', icon: ThumbsUp, color: 'green', description: 'Scores 9-10' },
    { label: 'Passives', value: '25.4%', trend: '-1.8%', icon: Meh, color: 'amber', description: 'Scores 7-8' },
    { label: 'Detractors', value: '16.2%', trend: '-2.4%', icon: ThumbsDown, color: 'red', description: 'Scores 0-6' }
  ];

  // Mock data - Trend chart data
  const trendData = [
    { date: '2026-02-20', nps: 38, promoters: 56, passives: 28, detractors: 16, responses: 95 },
    { date: '2026-02-21', nps: 40, promoters: 57, passives: 27, detractors: 16, responses: 102 },
    { date: '2026-02-22', nps: 39, promoters: 56, passives: 28, detractors: 16, responses: 98 },
    { date: '2026-02-23', nps: 43, promoters: 59, passives: 25, detractors: 16, responses: 110 },
    { date: '2026-02-24', nps: 41, promoters: 58, passives: 26, detractors: 16, responses: 105 },
    { date: '2026-02-25', nps: 44, promoters: 60, passives: 24, detractors: 16, responses: 115 },
    { date: '2026-02-26', nps: 42, promoters: 58, passives: 26, detractors: 16, responses: 92 }
  ];

  // Mock data - Breakdown by dimension
  const breakdownData: Record<string, any[]> = {
    outlet: [
      { name: 'Downtown', nps: 48, promoters: 62, passives: 24, detractors: 14, responses: 524 },
      { name: 'Marina', nps: 42, promoters: 58, passives: 26, detractors: 16, responses: 489 },
      { name: 'Mall of Emirates', nps: 38, promoters: 55, passives: 28, detractors: 17, responses: 412 },
      { name: 'JBR', nps: 45, promoters: 60, passives: 25, detractors: 15, responses: 398 }
    ],
    channel: [
      { name: 'Dine-in QR', nps: 46, promoters: 61, passives: 24, detractors: 15, responses: 1245 },
      { name: 'Receipt QR', nps: 40, promoters: 57, passives: 27, detractors: 16, responses: 782 },
      { name: 'Online', nps: 38, promoters: 54, passives: 30, detractors: 16, responses: 512 },
      { name: 'Delivery', nps: 35, promoters: 52, passives: 31, detractors: 17, responses: 308 }
    ],
    daypart: [
      { name: 'Breakfast', nps: 44, promoters: 59, passives: 26, detractors: 15, responses: 456 },
      { name: 'Lunch', nps: 41, promoters: 58, passives: 25, detractors: 17, responses: 1124 },
      { name: 'Dinner', nps: 42, promoters: 58, passives: 26, detractors: 16, responses: 1267 }
    ]
  };

  // Mock data - Reasons distribution
  const reasonsData = [
    { reason: 'Food Quality', detractors: 145, promoters: 512, all: 657, percentage: 31.6 },
    { reason: 'Service', detractors: 132, promoters: 489, all: 621, percentage: 28.7 },
    { reason: 'Speed', detractors: 98, promoters: 234, all: 332, percentage: 15.9 },
    { reason: 'Cleanliness', detractors: 76, promoters: 156, all: 232, percentage: 11.1 },
    { reason: 'Price', detractors: 54, promoters: 89, all: 143, percentage: 6.9 },
    { reason: 'Delivery', detractors: 43, promoters: 45, all: 88, percentage: 4.2 },
    { reason: 'Packaging', detractors: 21, promoters: 34, all: 55, percentage: 2.6 },
    { reason: 'Accuracy', detractors: 18, promoters: 28, all: 46, percentage: 2.2 }
  ];

  // Mock data - Keywords
  const keywordsData = [
    { keyword: 'excellent', sentiment: 'positive', count: 234 },
    { keyword: 'fast', sentiment: 'positive', count: 187 },
    { keyword: 'delicious', sentiment: 'positive', count: 156 },
    { keyword: 'cold', sentiment: 'negative', count: 98 },
    { keyword: 'slow', sentiment: 'negative', count: 87 },
    { keyword: 'rude', sentiment: 'negative', count: 65 },
    { keyword: 'fresh', sentiment: 'positive', count: 142 },
    { keyword: 'missing', sentiment: 'negative', count: 43 }
  ];

  // Mock data - Outlet leaderboard
  const outletLeaderboard = [
    { outlet: 'Downtown', nps: 48, responses: 524, detractors: 14, trend: '+6', trendDirection: 'up', ticketsOpen: 3 },
    { outlet: 'JBR', nps: 45, responses: 398, detractors: 15, trend: '+4', trendDirection: 'up', ticketsOpen: 2 },
    { outlet: 'Marina', nps: 42, responses: 489, detractors: 16, trend: '+2', trendDirection: 'up', ticketsOpen: 5 },
    { outlet: 'Mall of Emirates', nps: 38, responses: 412, detractors: 17, trend: '-3', trendDirection: 'down', ticketsOpen: 8 }
  ];

  // Mock data - Service recovery metrics
  const serviceRecoveryMetrics = {
    avgFirstResponseTime: '1.8h',
    avgResolutionTime: '4.2h',
    resolvedWithinSLA: '87.3%',
    npsImprovementAfterResolution: '+12'
  };

  // Mock data - Responses table
  const responses = [
    {
      id: 'RES-2026-0847',
      date: '2026-02-26 16:45',
      outlet: 'Downtown',
      channel: 'Dine-in QR',
      npsScore: 9,
      band: 'promoter',
      tags: ['Excellent food', 'Fast service'],
      comment: 'Amazing experience! The pasta was cooked perfectly and service was incredibly fast. Will definitely come back!',
      commentSnippet: 'Amazing experience! The pasta was cooked perfectly...',
      customer: 'Sarah M.',
      customerId: 'CUST-8234',
      orderRef: 'ORD-DT-2347',
      orderTotal: 'AED 285',
      ticketStatus: null,
      hasTicket: false
    },
    {
      id: 'RES-2026-0846',
      date: '2026-02-26 15:30',
      outlet: 'Marina',
      channel: 'Delivery',
      npsScore: 3,
      band: 'detractor',
      tags: ['Cold food', 'Slow delivery'],
      comment: 'Food arrived cold after 50 minutes. Very disappointed with the quality.',
      commentSnippet: 'Food arrived cold after 50 minutes. Very disappointed...',
      customer: 'Ahmed K.',
      customerId: 'CUST-7821',
      orderRef: 'ORD-DEL-8934',
      orderTotal: 'AED 145',
      ticketStatus: 'open',
      hasTicket: true
    },
    {
      id: 'RES-2026-0845',
      date: '2026-02-26 14:20',
      outlet: 'Mall of Emirates',
      channel: 'Receipt QR',
      npsScore: 7,
      band: 'passive',
      tags: ['Good food', 'Average service'],
      comment: 'Food was good but service could be faster. Overall decent experience.',
      commentSnippet: 'Food was good but service could be faster...',
      customer: 'Lisa T.',
      customerId: 'CUST-9012',
      orderRef: 'ORD-MOE-1234',
      orderTotal: 'AED 120',
      ticketStatus: null,
      hasTicket: false
    },
    {
      id: 'RES-2026-0844',
      date: '2026-02-26 13:15',
      outlet: 'Downtown',
      channel: 'Online',
      npsScore: 2,
      band: 'detractor',
      tags: ['Rude staff', 'Wrong order'],
      comment: 'Received wrong order and staff was rude when I complained. Not coming back!',
      commentSnippet: 'Received wrong order and staff was rude...',
      customer: 'Mohammed A.',
      customerId: 'CUST-6543',
      orderRef: 'ORD-ONL-5678',
      orderTotal: 'AED 215',
      ticketStatus: 'open',
      hasTicket: true
    },
    {
      id: 'RES-2026-0843',
      date: '2026-02-26 12:30',
      outlet: 'JBR',
      channel: 'Dine-in QR',
      npsScore: 10,
      band: 'promoter',
      tags: ['Perfect experience', 'Great ambiance'],
      comment: 'Perfect in every way! Food, service, ambiance - everything was outstanding!',
      commentSnippet: 'Perfect in every way! Food, service, ambiance...',
      customer: 'Emma R.',
      customerId: 'CUST-3421',
      orderRef: 'ORD-JBR-9012',
      orderTotal: 'AED 340',
      ticketStatus: null,
      hasTicket: false
    }
  ];

  // Get band badge
  const getBandBadge = (band: string) => {
    const badges: Record<string, { bg: string; text: string; icon: any }> = {
      'promoter': { bg: 'bg-green-100', text: 'text-green-700', icon: ThumbsUp },
      'passive': { bg: 'bg-amber-100', text: 'text-amber-700', icon: Meh },
      'detractor': { bg: 'bg-red-100', text: 'text-red-700', icon: ThumbsDown }
    };
    return badges[band] || { bg: 'bg-gray-100', text: 'text-gray-700', icon: MessageSquare };
  };

  return (
    <div className="flex flex-col h-dvh bg-gray-50">
      {/* Sticky Top Bar */}
      <div className=" relative flex-shrink-0 min-h-18 bg-white border-b border-gray-200 z-30 shadow-sm">
        <div className="min-h-18 px-4 sm:px-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">NPS Analytics</h1>
              <p className="text-xs text-gray-600">Net Promoter Score insights & trends</p>
            </div>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Date Range */}
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="last-7-days">Last 7 Days</option>
              <option value="last-30-days">Last 30 Days</option>
              <option value="this-month">This Month</option>
              <option value="last-month">Last Month</option>
              <option value="custom">Custom Range</option>
            </select>

            {/* Outlet Selector */}
            <select
              value={selectedOutlet}
              onChange={(e) => setSelectedOutlet(e.target.value)}
              className="px-4 py-2 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
            >
              <option value="all">All Outlets</option>
              <option value="downtown">Downtown</option>
              <option value="marina">Marina</option>
              <option value="moe">Mall of Emirates</option>
              <option value="jbr">JBR</option>
            </select>

            {/* Channel Selector */}
            <select
              value={selectedChannel}
              onChange={(e) => setSelectedChannel(e.target.value)}
              className="px-4 py-2 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
            >
              <option value="all">All Channels</option>
              <option value="dine-in">Dine-in QR</option>
              <option value="receipt">Receipt QR</option>
              <option value="online">Online</option>
              <option value="delivery">Delivery</option>
            </select>

            <div className="relative group">
              <button className="px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm flex items-center gap-2 whitespace-nowrap">
                <Download className="w-4 h-4" />
                Export
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="hidden group-hover:block absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-10">
                <button className="w-full px-4 py-2 text-left text-sm font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <FileDown className="w-4 h-4 text-red-600" />
                  Export as PDF
                </button>
                <button className="w-full px-4 py-2 text-left text-sm font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-green-600" />
                  Export as Excel
                </button>
              </div>
            </div>
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <Bookmark className="w-4 h-4 inline mr-1" />
              Saved Views
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-h-0 w-full overflow-y-auto">
        <div className="p-4 sm:p-6 space-y-6">
          {/* KPI Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
            {kpiData.map((kpi, index) => (
              <button
                key={index}
                className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg hover:border-rose-300 transition-all text-left"
              >
                <div className="flex items-center justify-between mb-2 max-sm:flex-wrap gap-y-2">
                  <div className={`p-2 rounded-lg bg-${kpi.color}-100`}>
                    <kpi.icon className={`w-5 h-5 text-${kpi.color}-600`} />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-bold ${
                    kpi.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {kpi.trend.startsWith('+') ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {kpi.trend}
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-black mb-1">{kpi.value}</div>
                <div className="text-xs text-gray-600">{kpi.label}</div>
                <div className="text-xs text-gray-500 mt-1">{kpi.description}</div>
              </button>
            ))}
          </div>

          {/* NPS Trends + Breakdown */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Trend Chart */}
            <div className="xl:col-span-8 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="text-lg font-bold text-black">NPS Trend</h3>
                  <p className="text-sm text-gray-600">Score over time</p>
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  {(['daily', 'weekly', 'monthly'] as const).map((timeframe) => (
                    <button
                      key={timeframe}
                      onClick={() => setTrendTimeframe(timeframe)}
                      className={`whitespace-nowrap px-3 py-1.5 text-sm font-bold rounded-lg transition-colors ${
                        trendTimeframe === timeframe
                          ? 'bg-[#F43F5E] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {timeframe.charAt(0).toUpperCase() + timeframe.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Simple Line Chart Visualization */}
              <div className="relative h-64">
                <div className="absolute inset-0 flex items-end justify-between gap-2 pb-8 px-2">
                  {trendData.map((point, idx) => {
                    const heightPercent = ((point.nps + 100) / 200) * 100; // Scale -100 to +100 to 0-100%
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center group relative min-w-0">
                        <div 
                          className="w-full bg-gradient-to-t from-rose-200 to-rose-400 rounded-t hover:from-rose-300 hover:to-rose-500 transition-all cursor-pointer"
                          style={{ height: `${heightPercent}%` }}
                        >
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap z-10">
                            <div className="font-bold">NPS: {point.nps}</div>
                            <div className="text-xs">Promoters: {point.promoters}%</div>
                            <div className="text-xs">Passives: {point.passives}%</div>
                            <div className="text-xs">Detractors: {point.detractors}%</div>
                            <div className="text-xs mt-1">Responses: {point.responses}</div>
                          </div>
                        </div>
                        <span className="text-xs text-gray-600 mt-2">{point.date.split('-')[2]}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-8 border-t border-gray-200" />
              </div>
            </div>

            {/* Breakdown Card */}
            <div className="xl:col-span-4 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-black">NPS Breakdown</h3>
                  <p className="text-sm text-gray-600">By dimension</p>
                </div>
              </div>

              <div className="mb-4">
                <select
                  value={breakdownDimension}
                  onChange={(e) => setBreakdownDimension(e.target.value as any)}
                  className="w-full px-4 py-2 text-sm font-semibold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                >
                  <option value="outlet">By Outlet</option>
                  <option value="channel">By Channel</option>
                  <option value="daypart">By Daypart</option>
                </select>
              </div>

              <div className="space-y-3">
                {breakdownData[breakdownDimension].map((item, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-rose-300 transition-all cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-black">{item.name}</span>
                      <span className={`text-lg font-bold ${
                        item.nps >= 50 ? 'text-green-600' :
                        item.nps >= 30 ? 'text-amber-600' :
                        'text-red-600'
                      }`}>
                        {item.nps > 0 ? '+' : ''}{item.nps}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600 max-sm:flex-wrap">
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="w-3 h-3 text-green-600" />
                        <span>{item.promoters}%</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Meh className="w-3 h-3 text-amber-600" />
                        <span>{item.passives}%</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <ThumbsDown className="w-3 h-3 text-red-600" />
                        <span>{item.detractors}%</span>
                      </div>
                      <span className="ml-auto text-gray-500">{item.responses} responses</span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">
                <BarChart3 className="w-4 h-4 inline mr-1" />
                View Full Ranking
              </button>
            </div>
          </div>

          {/* Drivers: Reasons & Themes */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Reasons Distribution */}
            <div className="xl:col-span-7 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="text-lg font-bold text-black">Top Reasons</h3>
                  <p className="text-sm text-gray-600">What drives the scores</p>
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  {(['detractors', 'promoters', 'all'] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setReasonsFilter(filter)}
                      className={`whitespace-nowrap px-3 py-1.5 text-sm font-bold rounded-lg transition-colors ${
                        reasonsFilter === filter
                          ? 'bg-[#F43F5E] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {filter.charAt(0).toUpperCase() + filter.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {reasonsData.map((item, idx) => {
                  const count = reasonsFilter === 'detractors' ? item.detractors :
                                reasonsFilter === 'promoters' ? item.promoters :
                                item.all;
                  const maxCount = Math.max(...reasonsData.map(r => 
                    reasonsFilter === 'detractors' ? r.detractors :
                    reasonsFilter === 'promoters' ? r.promoters :
                    r.all
                  ));
                  const widthPercent = (count / maxCount) * 100;

                  return (
                    <div key={idx} className="group cursor-pointer">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-semibold text-black">{item.reason}</span>
                        <span className="text-sm font-bold text-gray-700">{count}</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            reasonsFilter === 'detractors' ? 'bg-red-500' :
                            reasonsFilter === 'promoters' ? 'bg-green-500' :
                            'bg-rose-500'
                          } group-hover:opacity-80`}
                          style={{ width: `${widthPercent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Keyword Insights */}
            <div className="xl:col-span-5 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-black">Keyword Insights</h3>
                  <p className="text-sm text-gray-600">From customer comments</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {keywordsData.map((item, idx) => (
                  <button
                    key={idx}
                    className={`whitespace-nowrap px-3 py-2 text-sm font-bold rounded-lg border-2 transition-all hover:shadow-md ${
                      item.sentiment === 'positive'
                        ? 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100'
                        : 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100'
                    }`}
                  >
                    {item.keyword}
                    <span className="ml-2 px-2 py-0.5 bg-white rounded-full text-xs whitespace-nowrap">
                      {item.count}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-black mb-1">Keyword Analysis</div>
                    <div className="text-xs text-blue-800">
                      Click any keyword to filter responses and see related feedback. Most frequent keywords are automatically extracted from customer comments.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Outlet & Staff Impact */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Outlet Leaderboard */}
            <div className="xl:col-span-6 bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h3 className="text-lg font-bold text-black">Outlet Leaderboard</h3>
                <p className="text-sm text-gray-600">Performance by location</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[690px]">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Outlet</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">NPS</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Responses</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Detractors%</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Trend</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Open Tickets</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {outletLeaderboard.map((outlet, idx) => (
                      <tr
                        key={idx}
                        onClick={() => {
                          setSelectedOutletDetail(outlet);
                          setShowOutletDrawer(true);
                        }}
                        className="hover:bg-gray-50 cursor-pointer"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white ${
                              idx === 0 ? 'bg-amber-500' :
                              idx === 1 ? 'bg-gray-400' :
                              idx === 2 ? 'bg-orange-600' :
                              'bg-gray-300'
                            }`}>
                              {idx + 1}
                            </div>
                            <span className="text-sm font-bold text-black">{outlet.outlet}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-lg font-bold ${
                            outlet.nps >= 50 ? 'text-green-600' :
                            outlet.nps >= 30 ? 'text-amber-600' :
                            'text-red-600'
                          }`}>
                            {outlet.nps > 0 ? '+' : ''}{outlet.nps}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-sm font-semibold text-black">{outlet.responses}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-sm font-semibold text-red-600">{outlet.detractors}%</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
                            outlet.trendDirection === 'up'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {outlet.trendDirection === 'up' ? 
                              <TrendingUp className="w-3 h-3" /> : 
                              <TrendingDown className="w-3 h-3" />
                            }
                            {outlet.trend}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
                            outlet.ticketsOpen > 5
                              ? 'bg-red-100 text-red-700'
                              : outlet.ticketsOpen > 0
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-green-100 text-green-700'
                          }`}>
                            <Ticket className="w-3 h-3" />
                            {outlet.ticketsOpen}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Service Recovery Impact */}
            <div className="xl:col-span-6 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-black">Service Recovery Impact</h3>
                <p className="text-sm text-gray-600">Ticket resolution metrics</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <div className="text-sm text-gray-600 mb-1">Avg First Response</div>
                  <div className="text-xl sm:text-2xl font-bold text-black">{serviceRecoveryMetrics.avgFirstResponseTime}</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                  <div className="text-sm text-gray-600 mb-1">Avg Resolution Time</div>
                  <div className="text-xl sm:text-2xl font-bold text-black">{serviceRecoveryMetrics.avgResolutionTime}</div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                  <div className="text-sm text-gray-600 mb-1">Within SLA</div>
                  <div className="text-xl sm:text-2xl font-bold text-green-600">{serviceRecoveryMetrics.resolvedWithinSLA}</div>
                </div>
                <div className="p-4 bg-rose-50 rounded-lg border-2 border-rose-200">
                  <div className="text-sm text-gray-600 mb-1">NPS After Resolution</div>
                  <div className="text-xl sm:text-2xl font-bold text-rose-600">+{serviceRecoveryMetrics.npsImprovementAfterResolution}</div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg border-2 border-amber-200">
                <div className="flex items-start gap-3">
                  <Zap className="w-6 h-6 text-amber-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-black mb-2">Correlation Insight</div>
                    <div className="text-sm text-gray-700 mb-2">
                      Tickets resolved within <span className="font-bold text-black">4 hours</span> show an average NPS improvement of <span className="font-bold text-green-600">+12 points</span> compared to slower resolutions.
                    </div>
                    <div className="text-xs text-amber-700">
                      💡 Fast response times significantly improve customer satisfaction recovery
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Responses Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="text-lg font-bold text-black">NPS Responses</h3>
                  <p className="text-sm text-gray-600">Detailed feedback list</p>
                </div>
                <div className="relative max-sm:w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search customer, order, keywords..."
                    className="w-full sm:w-80 pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="flex items-center gap-3 flex-wrap">
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Band: All</option>
                  <option>Promoters (9-10)</option>
                  <option>Passives (7-8)</option>
                  <option>Detractors (0-6)</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Outlet: All</option>
                  <option>Downtown</option>
                  <option>Marina</option>
                  <option>Mall of Emirates</option>
                  <option>JBR</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Channel: All</option>
                  <option>Dine-in QR</option>
                  <option>Receipt QR</option>
                  <option>Online</option>
                  <option>Delivery</option>
                </select>
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Ticket: All</option>
                  <option>Has Ticket</option>
                  <option>No Ticket</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Date/Time</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Outlet</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Channel</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Score</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Band</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Tags</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Comment</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Customer</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Ticket</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {responses.map((response) => {
                    const bandBadge = getBandBadge(response.band);
                    const BandIcon = bandBadge.icon;

                    return (
                      <tr
                        key={response.id}
                        onClick={() => {
                          setSelectedResponse(response);
                          setShowResponseDrawer(true);
                        }}
                        className="hover:bg-gray-50 cursor-pointer"
                      >
                        <td className="px-4 py-3">
                          <div className="text-sm text-gray-700">{response.date.split(' ')[0]}</div>
                          <div className="text-xs text-gray-500">{response.date.split(' ')[1]}</div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm font-semibold text-black">{response.outlet}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-gray-700">{response.channel}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                            response.npsScore >= 9 ? 'bg-green-100 text-green-700' :
                            response.npsScore >= 7 ? 'bg-amber-100 text-amber-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {response.npsScore}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${bandBadge.bg} ${bandBadge.text} text-xs font-bold rounded-full`}>
                            <BandIcon className="w-3 h-3" />
                            {response.band}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            {response.tags.slice(0, 2).map((tag, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs font-semibold rounded whitespace-nowrap">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="max-w-xs text-sm text-gray-700 line-clamp-2">{response.commentSnippet}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-sm font-semibold text-black">{response.customer}</div>
                          <div className="text-xs text-gray-500">{response.customerId}</div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {response.hasTicket ? (
                            <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 text-xs font-bold rounded-full ${
                              response.ticketStatus === 'open'
                                ? 'bg-orange-100 text-orange-700'
                                : 'bg-green-100 text-green-700'
                            }`}>
                              <Ticket className="w-3 h-3" />
                              {response.ticketStatus}
                            </span>
                          ) : (
                            <span className="text-xs text-gray-400">None</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedResponse(response);
                                setShowResponseDrawer(true);
                              }}
                              className="p-1.5 hover:bg-gray-100 rounded-lg"
                              title="View details"
                            >
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                            {!response.hasTicket && (
                              <button
                                onClick={(e) => e.stopPropagation()}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                                title="Create ticket"
                              >
                                <Ticket className="w-4 h-4 text-blue-600" />
                              </button>
                            )}
                            <button
                              onClick={(e) => e.stopPropagation()}
                              className="p-1.5 hover:bg-gray-100 rounded-lg"
                              title="Add tag"
                            >
                              <Tag className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing <span className="font-bold text-black">{responses.length}</span> responses
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Outlet Drilldown Drawer */}
      {showOutletDrawer && selectedOutletDetail && (
        <div className="fixed inset-0 bg-black/50 z-40 flex justify-end">
          <div className="w-[560px] bg-white shadow-2xl overflow-y-auto max-w-full">
            {/* Drawer Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 z-10">
              <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-black">{selectedOutletDetail.outlet}</h2>
                  <p className="text-sm text-gray-600">Outlet Performance Analysis</p>
                </div>
                <button
                  onClick={() => setShowOutletDrawer(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
              <div className="flex items-center px-4 sm:px-6 overflow-x-auto">
                {[
                  { id: 'snapshot', label: 'Snapshot', icon: Target },
                  { id: 'daypart', label: 'Daypart', icon: Clock },
                  { id: 'reasons', label: 'Reasons', icon: Tag },
                  { id: 'tickets', label: 'Tickets', icon: Ticket },
                  { id: 'actions', label: 'Actions', icon: Zap }
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setOutletDrawerTab(tab.id as any)}
                      className={`flex-shrink-0 whitespace-nowrap flex items-center gap-2 px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                        outletDrawerTab === tab.id
                          ? 'border-rose-500 text-rose-600'
                          : 'border-transparent text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-4 sm:p-6 space-y-6">
              {outletDrawerTab === 'snapshot' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gradient-to-br from-rose-50 to-pink-50 rounded-lg border-2 border-rose-200">
                      <div className="text-sm text-gray-600 mb-1">NPS Score</div>
                      <div className="text-2xl sm:text-3xl font-bold text-rose-600">+{selectedOutletDetail.nps}</div>
                      <div className="text-xs text-green-600 font-bold mt-1">↑ {selectedOutletDetail.trend} vs prev</div>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                      <div className="text-sm text-gray-600 mb-1">Total Responses</div>
                      <div className="text-2xl sm:text-3xl font-bold text-black">{selectedOutletDetail.responses}</div>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg border-2 border-red-200">
                      <div className="text-sm text-gray-600 mb-1">Detractors</div>
                      <div className="text-2xl sm:text-3xl font-bold text-red-600">{selectedOutletDetail.detractors}%</div>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg border-2 border-orange-200">
                      <div className="text-sm text-gray-600 mb-1">Open Tickets</div>
                      <div className="text-2xl sm:text-3xl font-bold text-orange-600">{selectedOutletDetail.ticketsOpen}</div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-sm font-bold text-black mb-3">7-Day Trend</div>
                    <div className="h-24 flex items-end gap-2">
                      {[42, 44, 41, 45, 48, 46, 48].map((value, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center min-w-0">
                          <div 
                            className="w-full bg-rose-400 rounded-t"
                            style={{ height: `${(value / 50) * 100}%` }}
                          />
                          <span className="text-xs text-gray-600 mt-1">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {outletDrawerTab === 'daypart' && (
                <div className="space-y-4">
                  {breakdownData.daypart.map((item, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-bold text-black">{item.name}</span>
                        <span className="text-xl font-bold text-rose-600">+{item.nps}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-xs">
                        <div>
                          <div className="text-gray-600">Promoters</div>
                          <div className="text-sm font-bold text-green-600">{item.promoters}%</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Passives</div>
                          <div className="text-sm font-bold text-amber-600">{item.passives}%</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Detractors</div>
                          <div className="text-sm font-bold text-red-600">{item.detractors}%</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {outletDrawerTab === 'reasons' && (
                <div className="space-y-3">
                  {reasonsData.slice(0, 5).map((item, idx) => (
                    <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-black">{item.reason}</span>
                        <span className="text-sm font-bold text-gray-700">{item.detractors} mentions</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-red-500 rounded-full"
                          style={{ width: `${(item.detractors / 145) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {outletDrawerTab === 'tickets' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-orange-50 rounded-lg border-2 border-orange-200">
                      <div className="text-sm text-gray-600 mb-1">Open Tickets</div>
                      <div className="text-xl sm:text-2xl font-bold text-orange-600">{selectedOutletDetail.ticketsOpen}</div>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg border-2 border-red-200">
                      <div className="text-sm text-gray-600 mb-1">SLA Breached</div>
                      <div className="text-xl sm:text-2xl font-bold text-red-600">2</div>
                    </div>
                  </div>
                  <button className="w-full px-4 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg">
                    <Ticket className="w-4 h-4 inline mr-1" />
                    View All Tickets
                  </button>
                </div>
              )}

              {outletDrawerTab === 'actions' && (
                <div className="space-y-3">
                  <button className="w-full px-4 py-3 text-left text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3">
                    <ClipboardList className="w-5 h-5 text-blue-600" />
                    <div>
                      <div>Create Improvement Task</div>
                      <div className="text-xs text-gray-500 font-normal">Assign action items to improve NPS</div>
                    </div>
                  </button>
                  <button className="w-full px-4 py-3 text-left text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3">
                    <Download className="w-5 h-5 text-green-600" />
                    <div>
                      <div>Export Detractors List</div>
                      <div className="text-xs text-gray-500 font-normal">Download list for follow-up</div>
                    </div>
                  </button>
                  <button className="w-full px-4 py-3 text-left text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3">
                    <Send className="w-5 h-5 text-rose-600" />
                    <div>
                      <div>Send Win-Back Campaign</div>
                      <div className="text-xs text-gray-500 font-normal">Target detractors with offers</div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Response Detail Drawer */}
      {showResponseDrawer && selectedResponse && (
        <div className="fixed inset-0 bg-black/50 z-40 flex justify-end">
          <div className="w-[560px] bg-white shadow-2xl overflow-y-auto max-w-full">
            {/* Drawer Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 z-10">
              <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-black">Response Details</h2>
                  <p className="text-sm text-gray-600">{selectedResponse.id}</p>
                </div>
                <button
                  onClick={() => setShowResponseDrawer(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {(() => {
                  const bandBadge = getBandBadge(selectedResponse.band);
                  const BandIcon = bandBadge.icon;
                  return (
                    <span className={`inline-flex items-center gap-1 px-3 py-1.5 ${bandBadge.bg} ${bandBadge.text} text-sm font-bold rounded-full`}>
                      <BandIcon className="w-4 h-4" />
                      {selectedResponse.band} • Score: {selectedResponse.npsScore}
                    </span>
                  );
                })()}
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 space-y-6">
              {/* Full Response */}
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase mb-2">Full Comment</div>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <p className="text-sm text-gray-800 leading-relaxed">{selectedResponse.comment}</p>
                </div>
              </div>

              {/* Tags */}
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase mb-2">Tags</div>
                <div className="flex flex-wrap gap-2">
                  {selectedResponse.tags.map((tag: string, idx: number) => (
                    <span key={idx} className="px-3 py-1.5 bg-gray-200 text-gray-700 text-sm font-semibold rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Context */}
              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                <div className="text-sm font-bold text-black mb-3">Order Context</div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Order ID</span>
                    <span className="font-semibold text-black">{selectedResponse.orderRef}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total</span>
                    <span className="font-bold text-black">{selectedResponse.orderTotal}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Outlet</span>
                    <span className="font-semibold text-black">{selectedResponse.outlet}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Channel</span>
                    <span className="font-semibold text-black">{selectedResponse.channel}</span>
                  </div>
                </div>
              </div>

              {/* Customer */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-sm font-bold text-black mb-3">Customer</div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Name</span>
                    <span className="font-semibold text-black">{selectedResponse.customer}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Customer ID</span>
                    <span className="font-semibold text-black">{selectedResponse.customerId}</span>
                  </div>
                </div>
              </div>

              {/* Ticket Status */}
              {selectedResponse.hasTicket ? (
                <div className="bg-orange-50 rounded-lg p-4 border-2 border-orange-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-bold text-black">Ticket Created</div>
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full whitespace-nowrap">
                      {selectedResponse.ticketStatus}
                    </span>
                  </div>
                  <button className="w-full mt-2 px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-white">
                    <ExternalLink className="w-4 h-4 inline mr-1" />
                    View Ticket Details
                  </button>
                </div>
              ) : (
                <button className="w-full px-4 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg">
                  <Ticket className="w-4 h-4 inline mr-1" />
                  Create Service Recovery Ticket
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
