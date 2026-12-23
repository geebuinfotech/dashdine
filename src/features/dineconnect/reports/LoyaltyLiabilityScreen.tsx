import React, { useState } from 'react';
import {
  ArrowLeft, Download, Settings, Camera, TrendingUp, TrendingDown,
  DollarSign, Award, Wallet, Gift, AlertTriangle, Clock,
  Filter, Calendar, MapPin, Eye, ChevronRight, X, Search,
  FileText, CheckCircle, XCircle, RefreshCw, Users, Building,
  Target, BarChart3, PieChart as PieChartIcon, Lock, Unlock,
  Edit, Trash2, ExternalLink, Info, Archive, AlertCircle
} from 'lucide-react';
import {
  PieChart, Pie, Cell, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

interface LoyaltyLiabilityScreenProps {
  onBack: () => void;
}

export function LoyaltyLiabilityScreen({ onBack }: LoyaltyLiabilityScreenProps) {
  const [asOfDate, setAsOfDate] = useState('2026-02-26');
  const [outlet, setOutlet] = useState('all');
  const [currency] = useState('AED');
  const [selectedKPI, setSelectedKPI] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'points' | 'wallet' | 'gift-cards' | 'breakage' | 'adjustments'>('points');
  const [showDrawer, setShowDrawer] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any | null>(null);
  const [showSnapshot, setShowSnapshot] = useState(false);
  const [showPostingPreview, setShowPostingPreview] = useState(false);
  const [expiryFilter, setExpiryFilter] = useState<'all' | 'points' | 'wallet' | 'gift-cards'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data - KPIs
  const kpiData = [
    {
      id: 'total',
      label: 'Total Liability',
      value: 'AED 487,450',
      subtext: 'All types',
      trend: '+3.2%',
      trendUp: false,
      icon: DollarSign,
      color: 'rose'
    },
    {
      id: 'points',
      label: 'Points Liability',
      value: 'AED 234,890',
      subtext: '2.35M points',
      trend: '+5.1%',
      trendUp: false,
      icon: Award,
      color: 'purple'
    },
    {
      id: 'wallet',
      label: 'Wallet Credit Liability',
      value: 'AED 156,780',
      subtext: '892 accounts',
      trend: '+2.8%',
      trendUp: false,
      icon: Wallet,
      color: 'blue'
    },
    {
      id: 'gift-cards',
      label: 'Gift Card Liability',
      value: 'AED 95,780',
      subtext: '127 cards',
      trend: '-1.2%',
      trendUp: true,
      icon: Gift,
      color: 'green'
    },
    {
      id: 'expiring',
      label: 'Expiring in 30 Days',
      value: 'AED 34,560',
      subtext: '456 accounts',
      trend: '+12%',
      trendUp: false,
      icon: Clock,
      color: 'orange'
    },
    {
      id: 'breakage',
      label: 'Breakage (MTD)',
      value: 'AED 8,920',
      subtext: '3.2% of liability',
      trend: '+0.5%',
      trendUp: true,
      icon: AlertTriangle,
      color: 'teal'
    }
  ];

  // Mock data - Liability by Type
  const liabilityByType = [
    {
      type: 'Points',
      outstanding: '2,348,900 pts',
      liability: 'AED 234,890',
      share: 48.2,
      trend: '+5.1%',
      trendUp: false
    },
    {
      type: 'Wallet Credit',
      outstanding: '892 accounts',
      liability: 'AED 156,780',
      share: 32.2,
      trend: '+2.8%',
      trendUp: false
    },
    {
      type: 'Gift Cards',
      outstanding: '127 cards',
      liability: 'AED 95,780',
      share: 19.6,
      trend: '-1.2%',
      trendUp: true
    }
  ];

  const COLORS = ['#F43F5E', '#EC4899', '#FB7185'];

  // Mock data - Liability by Outlet
  const liabilityByOutlet = [
    {
      outlet: 'Downtown',
      points: 'AED 98,450',
      wallet: 'AED 67,230',
      giftCards: 'AED 45,890',
      total: 'AED 211,570'
    },
    {
      outlet: 'Marina',
      points: 'AED 76,340',
      wallet: 'AED 54,120',
      giftCards: 'AED 28,450',
      total: 'AED 158,910'
    },
    {
      outlet: 'Mall Branch',
      points: 'AED 60,100',
      wallet: 'AED 35,430',
      giftCards: 'AED 21,440',
      total: 'AED 116,970'
    }
  ];

  // Mock data - Expiry Aging
  const expiryAgingData = [
    {
      bucket: '0-7 days',
      accounts: 45,
      value: 'AED 12,340',
      numericValue: 12340
    },
    {
      bucket: '8-30 days',
      accounts: 123,
      value: 'AED 22,220',
      numericValue: 22220
    },
    {
      bucket: '31-90 days',
      accounts: 267,
      value: 'AED 67,890',
      numericValue: 67890
    },
    {
      bucket: '90+ days',
      accounts: 456,
      value: 'AED 145,670',
      numericValue: 145670
    },
    {
      bucket: 'No expiry',
      accounts: 892,
      value: 'AED 239,330',
      numericValue: 239330
    }
  ];

  // Mock data - Points records
  const pointsRecords = [
    {
      id: 'CUST-1234',
      customer: 'Ahmed Al Mansoori',
      tier: 'Gold',
      points: 12450,
      monetaryValue: 'AED 1,245',
      lastEarned: '2026-02-20',
      expiryDate: '2027-02-20',
      lastRedeemed: '2026-02-15',
      source: 'POS: 85%, Online: 15%'
    },
    {
      id: 'CUST-2341',
      customer: 'Sarah Mohammed',
      tier: 'Platinum',
      points: 28900,
      monetaryValue: 'AED 2,890',
      lastEarned: '2026-02-24',
      expiryDate: '2027-02-24',
      lastRedeemed: '2026-02-18',
      source: 'POS: 70%, Online: 30%'
    },
    {
      id: 'CUST-3456',
      customer: 'Fatima Hassan',
      tier: 'Silver',
      points: 8750,
      monetaryValue: 'AED 875',
      lastEarned: '2026-02-19',
      expiryDate: '2026-03-05',
      lastRedeemed: '2026-01-28',
      source: 'POS: 95%, Online: 5%'
    },
    {
      id: 'CUST-4567',
      customer: 'Omar Khalil',
      tier: 'Gold',
      points: 15600,
      monetaryValue: 'AED 1,560',
      lastEarned: '2026-02-23',
      expiryDate: '2027-02-23',
      lastRedeemed: '2026-02-10',
      source: 'POS: 80%, Online: 20%'
    },
    {
      id: 'CUST-5678',
      customer: 'Layla Abdullah',
      tier: 'Bronze',
      points: 4250,
      monetaryValue: 'AED 425',
      lastEarned: '2026-02-18',
      expiryDate: '2026-03-12',
      lastRedeemed: '2026-02-05',
      source: 'POS: 90%, Online: 10%'
    }
  ];

  // Mock data - Wallet Credit records
  const walletRecords = [
    {
      id: 'WAL-1234',
      customer: 'Ahmed Al Mansoori',
      type: 'Store Credit',
      balance: 'AED 250',
      expiryDate: '2026-12-31',
      issuedRef: 'Return-R2345',
      restrictions: 'POS only',
      status: 'Active'
    },
    {
      id: 'WAL-2341',
      customer: 'Sarah Mohammed',
      type: 'Promo Credit',
      balance: 'AED 500',
      expiryDate: '2026-03-31',
      issuedRef: 'Campaign-C9876',
      restrictions: 'All channels',
      status: 'Active'
    },
    {
      id: 'WAL-3456',
      customer: 'Fatima Hassan',
      type: 'Refund',
      balance: 'AED 180',
      expiryDate: 'No expiry',
      issuedRef: 'Ticket-T4567',
      restrictions: 'All channels',
      status: 'Active'
    },
    {
      id: 'WAL-4567',
      customer: 'Omar Khalil',
      type: 'Deposit',
      balance: 'AED 1000',
      expiryDate: 'No expiry',
      issuedRef: 'Manual-M1234',
      restrictions: 'All channels',
      status: 'Active'
    }
  ];

  // Mock data - Gift Cards
  const giftCardRecords = [
    {
      id: 'GC-2024-1234',
      code: '****-****-5678',
      program: 'Standard Gift Card',
      balance: 'AED 500',
      expiry: '2027-12-31',
      status: 'Active',
      soldVia: 'POS',
      linkedCustomer: 'Ahmed Al Mansoori'
    },
    {
      id: 'GC-2024-2341',
      code: '****-****-9012',
      program: 'Corporate Gift Card',
      balance: 'AED 1000',
      expiry: '2027-12-31',
      status: 'Active',
      soldVia: 'Corporate',
      linkedCustomer: 'Not linked'
    },
    {
      id: 'GC-2024-3456',
      code: '****-****-3456',
      program: 'Standard Gift Card',
      balance: 'AED 250',
      expiry: '2026-06-30',
      status: 'Active',
      soldVia: 'Online',
      linkedCustomer: 'Sarah Mohammed'
    },
    {
      id: 'GC-2024-4567',
      code: '****-****-7890',
      program: 'Promotional Gift Card',
      balance: 'AED 150',
      expiry: '2026-03-31',
      status: 'Expiring Soon',
      soldVia: 'POS',
      linkedCustomer: 'Not linked'
    }
  ];

  // Mock data - Snapshot History
  const snapshotHistory = [
    {
      id: 'SNAP-001',
      date: '2026-01-31 23:59',
      totalLiability: 'AED 472,890',
      generatedBy: 'Finance Team',
      notes: 'January 2026 closing'
    },
    {
      id: 'SNAP-002',
      date: '2025-12-31 23:59',
      totalLiability: 'AED 456,230',
      generatedBy: 'Finance Team',
      notes: 'December 2025 closing'
    }
  ];

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Platinum': return 'bg-purple-100 text-purple-700';
      case 'Gold': return 'bg-amber-100 text-amber-700';
      case 'Silver': return 'bg-gray-100 text-gray-700';
      default: return 'bg-blue-100 text-blue-700';
    }
  };

  const getWalletTypeColor = (type: string) => {
    switch (type) {
      case 'Store Credit': return 'bg-blue-100 text-blue-700';
      case 'Promo Credit': return 'bg-purple-100 text-purple-700';
      case 'Refund': return 'bg-green-100 text-green-700';
      case 'Deposit': return 'bg-teal-100 text-teal-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-700';
      case 'Expiring Soon': return 'bg-orange-100 text-orange-700';
      case 'Expired': return 'bg-red-100 text-red-700';
      case 'Voided': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleRecordClick = (record: any) => {
    setSelectedRecord(record);
    setShowDrawer(true);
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
          <h1 className="text-xl font-semibold text-gray-900">Loyalty Liability</h1>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <input
              type="date"
              value={asOfDate}
              onChange={(e) => setAsOfDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent"
            />
          </div>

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

          <div className="px-3 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700">
            {currency}
          </div>

          <button
            onClick={() => setShowPostingPreview(true)}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <FileText className="w-4 h-4" />
            Posting Preview
          </button>

          <button
            onClick={() => setShowSnapshot(true)}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Camera className="w-4 h-4" />
            Snapshot
          </button>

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

          {/* Liability Breakdown */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* Liability by Type */}
            <div className="xl:col-span-7 bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Liability by Type</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Outstanding balance breakdown</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[575px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Type</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Outstanding</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Liability Value</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">% Share</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {liabilityByType.map((item, index) => (
                      <tr key={item.type} className="hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                            <span className="font-medium text-gray-900">{item.type}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-700">{item.outstanding}</td>
                        <td className="py-3 px-4 text-right font-semibold text-gray-900">{item.liability}</td>
                        <td className="py-3 px-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <span className="text-gray-700">{item.share}%</span>
                            <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div 
                                className="h-full rounded-full" 
                                style={{ width: `${item.share}%`, backgroundColor: COLORS[index] }}
                              ></div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className={`flex items-center justify-end gap-1 text-xs ${item.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                            {item.trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            {item.trend}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={liabilityByType}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ type, share }) => `${type}: ${share}%`}
                      outerRadius={70}
                      fill="#8884d8"
                      dataKey="share"
                    >
                      {liabilityByType.map((entry, index) => (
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
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Liability by Outlet */}
            <div className="xl:col-span-5 bg-white rounded-lg border border-gray-200 p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900">Liability by Outlet</h3>
                <p className="text-sm text-gray-500 mt-0.5">Click row to filter view</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[575px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-3 text-xs font-medium text-gray-500 uppercase">Outlet</th>
                      <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 uppercase">Points</th>
                      <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 uppercase">Wallet</th>
                      <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 uppercase">Gift Cards</th>
                      <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 uppercase">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {liabilityByOutlet.map((item) => (
                      <tr key={item.outlet} className="hover:bg-rose-50 cursor-pointer transition-colors">
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span className="font-medium text-gray-900">{item.outlet}</span>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-right text-gray-700">{item.points}</td>
                        <td className="py-3 px-3 text-right text-gray-700">{item.wallet}</td>
                        <td className="py-3 px-3 text-right text-gray-700">{item.giftCards}</td>
                        <td className="py-3 px-3 text-right font-semibold text-gray-900">{item.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Expiry Aging & Policy */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* Expiry Aging */}
            <div className="xl:col-span-8 bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div>
                  <h3 className="font-semibold text-gray-900">Expiry Aging (Buckets)</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Liability by expiry window</p>
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <button
                    onClick={() => setExpiryFilter('all')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      expiryFilter === 'all' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setExpiryFilter('points')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      expiryFilter === 'points' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Points
                  </button>
                  <button
                    onClick={() => setExpiryFilter('wallet')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      expiryFilter === 'wallet' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Wallet
                  </button>
                  <button
                    onClick={() => setExpiryFilter('gift-cards')}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      expiryFilter === 'gift-cards' ? 'bg-[#F43F5E] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Gift Cards
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[560px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Expiry Bucket</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Accounts/Cards</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Value</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Distribution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {expiryAgingData.map((item) => (
                      <tr key={item.bucket} className="hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <span className="font-medium text-gray-900">{item.bucket}</span>
                        </td>
                        <td className="py-3 px-4 text-center text-gray-700">{item.accounts}</td>
                        <td className="py-3 px-4 text-right font-semibold text-gray-900">{item.value}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden min-w-0">
                              <div 
                                className="h-full bg-[#F43F5E] rounded-full" 
                                style={{ width: `${(item.numericValue / 487450) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-xs text-gray-500 w-12 text-right">
                              {((item.numericValue / 487450) * 100).toFixed(1)}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Policy / Assumptions */}
            <div className="xl:col-span-4 bg-white rounded-lg border border-gray-200 p-5">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900">Policy / Assumptions</h3>
                <p className="text-sm text-gray-500 mt-0.5">Active liability rules</p>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-4 h-4 text-purple-600" />
                    <h4 className="font-medium text-purple-900">Points</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-purple-700">Conversion Rate</span>
                      <span className="font-semibold text-purple-900">100 pts = AED 10</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-purple-700">Expiry Policy</span>
                      <span className="font-semibold text-purple-900">365 days</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Wallet className="w-4 h-4 text-blue-600" />
                    <h4 className="font-medium text-blue-900">Wallet Credit</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-700">Promo Expiry</span>
                      <span className="font-semibold text-blue-900">90 days</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-700">Refund Expiry</span>
                      <span className="font-semibold text-blue-900">No expiry</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Gift className="w-4 h-4 text-green-600" />
                    <h4 className="font-medium text-green-900">Gift Cards</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-green-700">Expiry Policy</span>
                      <span className="font-semibold text-green-900">24 months</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-teal-50 rounded-lg border border-teal-200">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-teal-600" />
                    <h4 className="font-medium text-teal-900">Breakage</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-teal-700">Recognition</span>
                      <span className="font-semibold text-teal-900">On expiry</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Liability Ledger */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div>
                <h3 className="font-semibold text-gray-900">Liability Ledger</h3>
                <p className="text-sm text-gray-500 mt-0.5">Detailed audit-ready records</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative max-sm:w-full">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search customer, card code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F43F5E] focus:border-transparent w-full sm:w-64"
                  />
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2 mb-4 border-b border-gray-200 overflow-x-auto">
              <button
                onClick={() => setActiveTab('points')}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-2 font-medium transition-colors border-b-2 -mb-px ${
                  activeTab === 'points'
                    ? 'text-[#F43F5E] border-[#F43F5E]'
                    : 'text-gray-500 border-transparent hover:text-gray-700'
                }`}
              >
                Points
              </button>
              <button
                onClick={() => setActiveTab('wallet')}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-2 font-medium transition-colors border-b-2 -mb-px ${
                  activeTab === 'wallet'
                    ? 'text-[#F43F5E] border-[#F43F5E]'
                    : 'text-gray-500 border-transparent hover:text-gray-700'
                }`}
              >
                Wallet Credit
              </button>
              <button
                onClick={() => setActiveTab('gift-cards')}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-2 font-medium transition-colors border-b-2 -mb-px ${
                  activeTab === 'gift-cards'
                    ? 'text-[#F43F5E] border-[#F43F5E]'
                    : 'text-gray-500 border-transparent hover:text-gray-700'
                }`}
              >
                Gift Cards
              </button>
              <button
                onClick={() => setActiveTab('breakage')}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-2 font-medium transition-colors border-b-2 -mb-px ${
                  activeTab === 'breakage'
                    ? 'text-[#F43F5E] border-[#F43F5E]'
                    : 'text-gray-500 border-transparent hover:text-gray-700'
                }`}
              >
                Breakage & Expired
              </button>
              <button
                onClick={() => setActiveTab('adjustments')}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-2 font-medium transition-colors border-b-2 -mb-px ${
                  activeTab === 'adjustments'
                    ? 'text-[#F43F5E] border-[#F43F5E]'
                    : 'text-gray-500 border-transparent hover:text-gray-700'
                }`}
              >
                Adjustments & Voids
              </button>
            </div>

            {/* Points Table */}
            {activeTab === 'points' && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[920px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Customer</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Tier</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Points Balance</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Monetary Value</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Last Earned</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Expiry Date</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Source</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {pointsRecords.map((record) => (
                      <tr 
                        key={record.id} 
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => handleRecordClick(record)}
                      >
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{record.customer}</p>
                            <p className="text-xs text-gray-500">{record.id}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${getTierColor(record.tier)}`}>
                            {record.tier}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-gray-900">
                          {record.points.toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-right font-medium text-gray-900">{record.monetaryValue}</td>
                        <td className="py-3 px-4 text-gray-700">{record.lastEarned}</td>
                        <td className="py-3 px-4 text-gray-700">{record.expiryDate}</td>
                        <td className="py-3 px-4 text-xs text-gray-600">{record.source}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                            <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                              <Download className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Wallet Credit Table */}
            {activeTab === 'wallet' && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[920px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Customer</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Wallet Type</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Balance</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Expiry</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Issued Ref</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Restrictions</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {walletRecords.map((record) => (
                      <tr 
                        key={record.id} 
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => handleRecordClick(record)}
                      >
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{record.customer}</p>
                            <p className="text-xs text-gray-500">{record.id}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${getWalletTypeColor(record.type)}`}>
                            {record.type}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-gray-900">{record.balance}</td>
                        <td className="py-3 px-4 text-gray-700">{record.expiryDate}</td>
                        <td className="py-3 px-4 text-gray-700">{record.issuedRef}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded whitespace-nowrap">
                            {record.restrictions}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${getStatusColor(record.status)}`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Gift Cards Table */}
            {activeTab === 'gift-cards' && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[920px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Card Code</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Program</th>
                      <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Balance</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Expiry</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Sold Via</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Linked Customer</th>
                      <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {giftCardRecords.map((record) => (
                      <tr 
                        key={record.id} 
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => handleRecordClick(record)}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-gray-900">{record.code}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-700">{record.program}</td>
                        <td className="py-3 px-4 text-right font-semibold text-gray-900">{record.balance}</td>
                        <td className="py-3 px-4 text-gray-700">{record.expiry}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium ${getStatusColor(record.status)}`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded whitespace-nowrap">
                            {record.soldVia}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-700">{record.linkedCustomer}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Breakage & Expired Tab */}
            {activeTab === 'breakage' && (
              <div className="text-center py-12">
                <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h4 className="font-medium text-gray-900 mb-2">Breakage & Expired Records</h4>
                <p className="text-sm text-gray-500">This section shows expired and unredeemed loyalty value.</p>
              </div>
            )}

            {/* Adjustments & Voids Tab */}
            {activeTab === 'adjustments' && (
              <div className="text-center py-12">
                <Edit className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h4 className="font-medium text-gray-900 mb-2">Adjustments & Voids</h4>
                <p className="text-sm text-gray-500">Audit trail of manual adjustments and voided transactions.</p>
              </div>
            )}
          </div>

          {/* Snapshot History */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Snapshot History</h3>
                <p className="text-sm text-gray-500 mt-0.5">Month-end closing records</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[690px]">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Snapshot ID</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                    <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Total Liability</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Generated By</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Notes</th>
                    <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {snapshotHistory.map((snapshot) => (
                    <tr key={snapshot.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Lock className="w-4 h-4 text-gray-400" />
                          <span className="font-mono text-sm text-gray-900">{snapshot.id}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{snapshot.date}</td>
                      <td className="py-3 px-4 text-right font-semibold text-gray-900">{snapshot.totalLiability}</td>
                      <td className="py-3 px-4 text-gray-700">{snapshot.generatedBy}</td>
                      <td className="py-3 px-4 text-gray-700">{snapshot.notes}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                            <Download className="w-4 h-4 text-gray-600" />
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

      {/* Record Detail Drawer */}
      {showDrawer && selectedRecord && (
        <div className="fixed inset-y-0 right-0 w-[420px] bg-white shadow-2xl border-l border-gray-200 flex flex-col z-40 max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900">Record Details</h3>
              <p className="text-sm text-gray-500 mt-0.5">{selectedRecord.id || selectedRecord.code}</p>
            </div>
            <button
              onClick={() => {
                setShowDrawer(false);
                setSelectedRecord(null);
              }}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-3">Customer Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Name</span>
                  <span className="font-medium text-gray-900">{selectedRecord.customer || selectedRecord.linkedCustomer}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">ID</span>
                  <span className="font-medium text-gray-900">{selectedRecord.id}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Transaction Ledger</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm">Issued</p>
                    <p className="text-xs text-gray-500 mt-0.5">2025-12-15 14:32</p>
                    <p className="text-sm font-semibold text-gray-900 mt-1">
                      {selectedRecord.monetaryValue || selectedRecord.balance}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <RefreshCw className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm">Redeemed</p>
                    <p className="text-xs text-gray-500 mt-0.5">2026-01-20 18:45</p>
                    <p className="text-sm font-semibold text-gray-900 mt-1">AED 125</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Audit Trail</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Created By</span>
                  <span className="text-gray-900">System</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Last Modified</span>
                  <span className="text-gray-900">2026-01-20</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-500">Source</span>
                  <span className="text-gray-900">POS Terminal #3</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Snapshot Modal */}
      {showSnapshot && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-[500px] max-h-[90vh] overflow-hidden max-w-[calc(100vw-2rem)]">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <h3 className="text-lg font-semibold text-gray-900 min-w-0">Create Snapshot</h3>
                <button
                  onClick={() => setShowSnapshot(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-1">Lock current liability state for month-end closing</p>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">As-of Date</label>
                <input
                  type="datetime-local"
                  defaultValue="2026-02-26T23:59"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Outlet Scope</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>All Outlets</option>
                  <option>Downtown</option>
                  <option>Marina</option>
                  <option>Mall Branch</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                <textarea
                  placeholder="Month-end closing notes..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                ></textarea>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h4 className="font-medium text-blue-900 mb-2">Snapshot Summary</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-blue-700">Points Liability</span>
                    <span className="font-semibold text-blue-900">AED 234,890</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-700">Wallet Liability</span>
                    <span className="font-semibold text-blue-900">AED 156,780</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-700">Gift Card Liability</span>
                    <span className="font-semibold text-blue-900">AED 95,780</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-blue-200">
                    <span className="text-blue-700 font-medium">Total Liability</span>
                    <span className="font-bold text-blue-900">AED 487,450</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowSnapshot(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowSnapshot(false);
                  // Handle snapshot creation
                }}
                className="px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors whitespace-nowrap"
              >
                Create Snapshot
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Posting Preview Modal */}
      {showPostingPreview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-[700px] max-h-[90vh] overflow-hidden max-w-[calc(100vw-2rem)]">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <h3 className="text-lg font-semibold text-gray-900 min-w-0">LedgerOne Posting Preview</h3>
                <button
                  onClick={() => setShowPostingPreview(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-1">Journal entry preview for liability recognition</p>
            </div>

            <div className="p-4 sm:p-6 space-y-4 overflow-y-auto max-h-[calc(90vh-200px)]">
              {/* Points Liability */}
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <h4 className="font-medium text-purple-900 mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Points Liability Recognition
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between pb-2 border-b border-purple-200">
                    <div className="flex items-center gap-2">
                      <span className="text-purple-700">Dr</span>
                      <span className="text-purple-900">Loyalty Expense</span>
                    </div>
                    <span className="font-semibold text-purple-900">AED 234,890</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-purple-700">Cr</span>
                      <span className="text-purple-900">Loyalty Liability</span>
                    </div>
                    <span className="font-semibold text-purple-900">AED 234,890</span>
                  </div>
                </div>
              </div>

              {/* Wallet Credit */}
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h4 className="font-medium text-blue-900 mb-3 flex items-center gap-2">
                  <Wallet className="w-4 h-4" />
                  Wallet Credit Liability
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between pb-2 border-b border-blue-200">
                    <div className="flex items-center gap-2">
                      <span className="text-blue-700">Dr</span>
                      <span className="text-blue-900">Promo Expense</span>
                    </div>
                    <span className="font-semibold text-blue-900">AED 156,780</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-blue-700">Cr</span>
                      <span className="text-blue-900">Wallet Liability</span>
                    </div>
                    <span className="font-semibold text-blue-900">AED 156,780</span>
                  </div>
                </div>
              </div>

              {/* Gift Cards */}
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <h4 className="font-medium text-green-900 mb-3 flex items-center gap-2">
                  <Gift className="w-4 h-4" />
                  Gift Card Liability
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-green-700">Cr</span>
                      <span className="text-green-900">Gift Card Liability</span>
                    </div>
                    <span className="font-semibold text-green-900">AED 95,780</span>
                  </div>
                </div>
              </div>

              {/* Breakage */}
              <div className="bg-teal-50 rounded-lg p-4 border border-teal-200">
                <h4 className="font-medium text-teal-900 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Breakage Recognition (MTD)
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between pb-2 border-b border-teal-200">
                    <div className="flex items-center gap-2">
                      <span className="text-teal-700">Dr</span>
                      <span className="text-teal-900">Loyalty Liability</span>
                    </div>
                    <span className="font-semibold text-teal-900">AED 8,920</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-teal-700">Cr</span>
                      <span className="text-teal-900">Other Income (Breakage)</span>
                    </div>
                    <span className="font-semibold text-teal-900">AED 8,920</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-xs text-gray-600">
                  <Info className="w-4 h-4 inline mr-1" />
                  This is a preview only. Actual posting to LedgerOne requires approval from finance team.
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowPostingPreview(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-[#F43F5E] text-white rounded-lg hover:bg-[#E11D48] transition-colors whitespace-nowrap">
                Export to LedgerOne
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
