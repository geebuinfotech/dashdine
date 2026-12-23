import React, { useState } from 'react';
import {
  ArrowLeft, Plus, Search, Filter, Download, Upload, Save, Eye, History,
  Calendar, TrendingUp, TrendingDown, Percent, DollarSign, AlertTriangle,
  Settings, Edit, Copy, XCircle, MoreVertical, Check, X, Clock,
  Building2, Tag, CreditCard, Receipt, FileText, UserCheck, Gift,
  Shield, Bell, Info, ChevronRight, ChevronDown, Paperclip, Ban,
  RefreshCw, PlayCircle, Lock, CheckCircle, Target, Zap, Users,
  ShoppingBag, Ticket, Star, Award, Coffee, Utensils, Wine,
  TrendingUpIcon, Package, Layers, BarChart3, TestTube, ShieldCheck,
  Pause, Archive, Play, AlertCircleIcon, MapPin, Smartphone, Store,
  Truck, Globe, Grid3x3, TimerIcon, CalendarDays, CalendarClock
} from 'lucide-react';

interface OfferBuilderScreenProps {
  onBack: () => void;
}

export function OfferBuilderScreen({ onBack }: OfferBuilderScreenProps) {
  const [view, setView] = useState<'list' | 'create' | 'calendar'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'draft' | 'active' | 'scheduled' | 'paused' | 'expired'>('all');
  const [selectedOffer, setSelectedOffer] = useState<any | null>(null);
  const [showDrawer, setShowDrawer] = useState(false);

  // Form state for Create/Edit Offer
  const [offerName, setOfferName] = useState('');
  const [offerType, setOfferType] = useState<'percent' | 'flat' | 'bogo' | 'bundle' | 'happy-hour' | 'free-item'>('percent');
  const [offerCode, setOfferCode] = useState('');
  const [autoApply, setAutoApply] = useState(false);
  const [stackable, setStackable] = useState(false);
  const [priority, setPriority] = useState(1);
  
  // Rule state
  const [discountPercent, setDiscountPercent] = useState(0);
  const [discountFlat, setDiscountFlat] = useState(0);
  const [minBillAmount, setMinBillAmount] = useState(0);
  const [maxDiscountCap, setMaxDiscountCap] = useState(0);

  // Mock data - KPIs
  const kpiData = [
    { label: 'Active Offers', value: '23', icon: CheckCircle, color: 'green' },
    { label: 'Scheduled', value: '8', icon: Clock, color: 'blue' },
    { label: 'Expiring Soon', value: '5', icon: AlertTriangle, color: 'orange' },
    { label: 'Redemptions (MTD)', value: '4,832', icon: Target, color: 'purple' },
    { label: 'Discount Given', value: 'AED 52.3K', icon: DollarSign, color: 'red' },
    { label: 'Offer ROI', value: '3.2x', icon: TrendingUp, color: 'rose' }
  ];

  // Mock data - Offers
  const offers = [
    {
      id: 'OFF-2026-0045',
      name: 'Happy Hour - 30% Off Drinks',
      type: 'Happy Hour',
      code: 'HAPPY30',
      autoApply: true,
      validity: { from: '2026-01-01', to: '2026-12-31', time: '16:00-19:00' },
      scope: { outlets: 'All Outlets', channels: ['Dine-in'] },
      limits: { perCustomer: 1, perDay: 'Unlimited', total: 'Unlimited' },
      status: 'Active',
      stackable: false,
      redemptions: 1247,
      discountGiven: 'AED 18.4K',
      rules: '30% off all beverages | Daily 4-7 PM | Dine-in only'
    },
    {
      id: 'OFF-2026-0044',
      name: 'BOGO - Buy 1 Burger Get 1 Free',
      type: 'BOGO',
      code: 'BOGO1',
      autoApply: false,
      validity: { from: '2026-02-15', to: '2026-03-15', time: 'All day' },
      scope: { outlets: 'Downtown, Marina', channels: ['Dine-in', 'Takeaway'] },
      limits: { perCustomer: 2, perDay: 500, total: 5000 },
      status: 'Active',
      stackable: false,
      redemptions: 892,
      discountGiven: 'AED 12.8K',
      rules: 'Buy any burger, get cheapest free | Min 2 burgers'
    },
    {
      id: 'OFF-2026-0043',
      name: 'Gold Tier - 20% Off Everything',
      type: '% Discount',
      code: null,
      autoApply: true,
      validity: { from: '2026-01-01', to: 'No end', time: 'All day' },
      scope: { outlets: 'All Outlets', channels: ['All'] },
      limits: { perCustomer: 'Unlimited', perDay: 'Unlimited', total: 'Unlimited' },
      status: 'Active',
      stackable: true,
      redemptions: 2156,
      discountGiven: 'AED 31.2K',
      rules: 'Auto-apply for Gold tier | Max AED 50 per bill'
    },
    {
      id: 'OFF-2026-0042',
      name: 'Weekend Family Bundle',
      type: 'Bundle',
      code: 'FAMILY',
      autoApply: false,
      validity: { from: '2026-02-01', to: '2026-02-28', time: 'All day' },
      scope: { outlets: 'All Outlets', channels: ['Dine-in', 'Takeaway'] },
      limits: { perCustomer: 1, perDay: 100, total: 800 },
      status: 'Active',
      stackable: false,
      redemptions: 234,
      discountGiven: 'AED 8.9K',
      rules: '2 Mains + 2 Drinks + 2 Desserts = AED 99 | Fri-Sat only'
    },
    {
      id: 'OFF-2026-0041',
      name: 'Delivery Free - Orders Above AED 100',
      type: 'Free Item',
      code: 'FREESHIP',
      autoApply: true,
      validity: { from: '2026-02-20', to: '2026-03-20', time: 'All day' },
      scope: { outlets: 'All Outlets', channels: ['Delivery'] },
      limits: { perCustomer: 'Unlimited', perDay: 'Unlimited', total: 'Unlimited' },
      status: 'Active',
      stackable: true,
      redemptions: 1523,
      discountGiven: 'AED 22.8K',
      rules: 'Free delivery on orders ≥ AED 100 | Delivery only'
    },
    {
      id: 'OFF-2026-0040',
      name: 'Flash Sale - 50% Off Lunch Menu',
      type: '% Discount',
      code: 'FLASH50',
      autoApply: false,
      validity: { from: '2026-03-01', to: '2026-03-05', time: '12:00-15:00' },
      scope: { outlets: 'Downtown', channels: ['Dine-in', 'Takeaway'] },
      limits: { perCustomer: 1, perDay: 200, total: 1000 },
      status: 'Scheduled',
      stackable: false,
      redemptions: 0,
      discountGiven: 'AED 0',
      rules: '50% off lunch category | 12-3 PM only | Max AED 30 discount'
    },
    {
      id: 'OFF-2026-0039',
      name: 'First Order - AED 25 Off',
      type: 'Flat Discount',
      code: 'NEW25',
      autoApply: true,
      validity: { from: '2026-01-15', to: '2026-12-31', time: 'All day' },
      scope: { outlets: 'All Outlets', channels: ['Online', 'Delivery'] },
      limits: { perCustomer: 1, perDay: 'Unlimited', total: 'Unlimited' },
      status: 'Active',
      stackable: false,
      redemptions: 678,
      discountGiven: 'AED 16.9K',
      rules: 'New customers only | Min spend AED 75'
    },
    {
      id: 'OFF-2026-0038',
      name: 'Valentine Special - Expired',
      type: 'Bundle',
      code: 'LOVE2026',
      autoApply: false,
      validity: { from: '2026-02-10', to: '2026-02-14', time: 'All day' },
      scope: { outlets: 'All Outlets', channels: ['All'] },
      limits: { perCustomer: 1, perDay: 50, total: 500 },
      status: 'Expired',
      stackable: false,
      redemptions: 487,
      discountGiven: 'AED 14.6K',
      rules: 'Couple set menu AED 199 | 2-course meal for 2'
    }
  ];

  // Filter offers
  const filteredOffers = offers.filter(offer => {
    const matchesSearch = !searchQuery || 
      offer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || 
      offer.status.toLowerCase() === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  // Get status badge
  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon?: any }> = {
      'Active': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
      'Scheduled': { bg: 'bg-blue-100', text: 'text-blue-700', icon: Clock },
      'Paused': { bg: 'bg-orange-100', text: 'text-orange-700', icon: Pause },
      'Expired': { bg: 'bg-gray-100', text: 'text-gray-700', icon: Archive },
      'Draft': { bg: 'bg-amber-100', text: 'text-amber-700', icon: Edit }
    };
    return badges[status] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // Get offer type badge
  const getOfferTypeBadge = (type: string) => {
    const badges: Record<string, { bg: string; text: string; icon: any }> = {
      '% Discount': { bg: 'bg-purple-100', text: 'text-purple-700', icon: Percent },
      'Flat Discount': { bg: 'bg-blue-100', text: 'text-blue-700', icon: DollarSign },
      'BOGO': { bg: 'bg-green-100', text: 'text-green-700', icon: Gift },
      'Bundle': { bg: 'bg-orange-100', text: 'text-orange-700', icon: Package },
      'Happy Hour': { bg: 'bg-pink-100', text: 'text-pink-700', icon: Wine },
      'Free Item': { bg: 'bg-teal-100', text: 'text-teal-700', icon: Star }
    };
    return badges[type] || { bg: 'bg-gray-100', text: 'text-gray-700', icon: Tag };
  };

  // OFFER LIST SCREEN
  if (view === 'list') {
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
                <h1 className="text-xl font-bold text-black">Offer Builder</h1>
                <p className="text-xs text-gray-600">Create and manage promotional offers</p>
              </div>
            </div>

            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              {/* Search */}
              <div className="relative max-sm:w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search offers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-64 pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>

              <button
                onClick={() => setView('calendar')}
                className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 inline mr-1" />
                Promo Calendar
              </button>
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Download className="w-4 h-4 inline mr-1" />
                Export
              </button>
              <button
                onClick={() => setView('create')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New Offer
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
                <div key={index} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-lg bg-${kpi.color}-100`}>
                      <kpi.icon className={`w-5 h-5 text-${kpi.color}-600`} />
                    </div>
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-black mb-1">{kpi.value}</div>
                  <div className="text-xs text-gray-600">{kpi.label}</div>
                </div>
              ))}
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-bold text-gray-700">Filters:</span>
                </div>

                {/* Status */}
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as any)}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                >
                  <option value="all">All Status</option>
                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="paused">Paused</option>
                  <option value="expired">Expired</option>
                </select>

                {/* Offer Type */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Type: All</option>
                  <option>% Discount</option>
                  <option>Flat Discount</option>
                  <option>BOGO</option>
                  <option>Bundle</option>
                  <option>Happy Hour</option>
                  <option>Free Item</option>
                </select>

                {/* Channel */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Channel: All</option>
                  <option>Dine-in</option>
                  <option>Takeaway</option>
                  <option>Delivery</option>
                  <option>Online</option>
                </select>

                {/* Outlet Scope */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Outlet: All</option>
                  <option>Downtown</option>
                  <option>Marina</option>
                  <option>Mall of Emirates</option>
                </select>

                {/* Tier/Segment */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Tier: All</option>
                  <option>Silver</option>
                  <option>Gold</option>
                  <option>Platinum</option>
                </select>

                {/* Stackable */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Stackable: All</option>
                  <option>Yes</option>
                  <option>No</option>
                </select>

                <button className="ml-auto px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <RefreshCw className="w-4 h-4 inline mr-1" />
                  Reset
                </button>
              </div>
            </div>

            {/* Offers Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px]">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Offer Name
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Code / Auto-Apply
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Validity
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Scope
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Performance
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredOffers.map((offer) => {
                      const statusBadge = getStatusBadge(offer.status);
                      const typeBadge = getOfferTypeBadge(offer.type);
                      const StatusIcon = statusBadge.icon;
                      const TypeIcon = typeBadge.icon;

                      return (
                        <tr
                          key={offer.id}
                          className="hover:bg-gray-50 cursor-pointer"
                          onClick={() => {
                            setSelectedOffer(offer);
                            setShowDrawer(true);
                          }}
                        >
                          <td className="px-4 py-3">
                            <div className="text-sm font-bold text-black">{offer.name}</div>
                            <div className="text-xs text-gray-500">{offer.id}</div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${typeBadge.bg} ${typeBadge.text} text-xs font-bold rounded-full`}>
                              <TypeIcon className="w-3 h-3" />
                              {offer.type}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            {offer.autoApply ? (
                              <div className="flex items-center gap-1">
                                <Zap className="w-4 h-4 text-amber-600" />
                                <span className="text-sm font-semibold text-amber-700">Auto-apply</span>
                              </div>
                            ) : offer.code ? (
                              <div>
                                <code className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-mono font-bold rounded">
                                  {offer.code}
                                </code>
                              </div>
                            ) : (
                              <span className="text-xs text-gray-400">No code</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-xs text-gray-700">
                              <div>{offer.validity.from} to</div>
                              <div className="text-gray-500">{offer.validity.to}</div>
                              {offer.validity.time !== 'All day' && (
                                <div className="text-rose-600 font-semibold">{offer.validity.time}</div>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-xs space-y-1">
                              <div className="flex items-center gap-1">
                                <Building2 className="w-3 h-3 text-gray-500" />
                                <span className="text-gray-700">{offer.scope.outlets}</span>
                              </div>
                              <div className="flex items-center gap-1 flex-wrap">
                                {offer.scope.channels.map((ch, idx) => (
                                  <span key={idx} className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-xs rounded whitespace-nowrap">
                                    {ch}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-center">
                              <div className="text-sm font-bold text-black">{offer.redemptions}</div>
                              <div className="text-xs text-gray-500">redemptions</div>
                              <div className="text-sm font-bold text-rose-600 mt-1">{offer.discountGiven}</div>
                              <div className="text-xs text-gray-500">discount</div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="space-y-1">
                              <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${statusBadge.bg} ${statusBadge.text} text-xs font-bold rounded-full`}>
                                {StatusIcon && <StatusIcon className="w-3 h-3" />}
                                {offer.status}
                              </span>
                              {offer.stackable && (
                                <div className="flex items-center gap-1">
                                  <Layers className="w-3 h-3 text-blue-600" />
                                  <span className="text-xs text-blue-700 font-semibold">Stackable</span>
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setView('create');
                                }}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                                title="Edit offer"
                              >
                                <Edit className="w-4 h-4 text-gray-600" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                }}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                                title="Duplicate offer"
                              >
                                <Copy className="w-4 h-4 text-gray-600" />
                              </button>
                              {offer.status === 'Active' && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                  }}
                                  className="p-1.5 hover:bg-gray-100 rounded-lg"
                                  title="Pause offer"
                                >
                                  <Pause className="w-4 h-4 text-orange-600" />
                                </button>
                              )}
                              {offer.status === 'Paused' && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                  }}
                                  className="p-1.5 hover:bg-gray-100 rounded-lg"
                                  title="Activate offer"
                                >
                                  <Play className="w-4 h-4 text-green-600" />
                                </button>
                              )}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                }}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                              >
                                <MoreVertical className="w-4 h-4 text-gray-600" />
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
              <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
                <div className="text-sm text-gray-600">
                  Showing <span className="font-bold text-black">{filteredOffers.length}</span> of{' '}
                  <span className="font-bold text-black">{offers.length}</span> offers
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <button className="px-3 py-1.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-white whitespace-nowrap">
                    Previous
                  </button>
                  <button className="px-3 py-1.5 text-sm font-bold text-white bg-[#F43F5E] rounded-lg whitespace-nowrap">
                    1
                  </button>
                  <button className="px-3 py-1.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-white whitespace-nowrap">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Drawer - Offer Details */}
        {showDrawer && selectedOffer && (
          <div className="fixed inset-0 bg-black/50 z-40 flex justify-end">
            <div className="w-[520px] bg-white shadow-2xl overflow-y-auto max-w-full">
              {/* Drawer Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 z-10">
                <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                  <h2 className="text-xl font-bold text-black min-w-0">Offer Details</h2>
                  <button
                    onClick={() => setShowDrawer(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-500">{selectedOffer.id}</span>
                  {(() => {
                    const badge = getStatusBadge(selectedOffer.status);
                    const Icon = badge.icon;
                    return (
                      <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${badge.bg} ${badge.text} text-xs font-bold rounded-full`}>
                        {Icon && <Icon className="w-3 h-3" />}
                        {selectedOffer.status}
                      </span>
                    );
                  })()}
                </div>
              </div>

              {/* Drawer Content */}
              <div className="p-4 sm:p-6 space-y-6">
                {/* Offer Name */}
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">{selectedOffer.name}</h3>
                  {(() => {
                    const typeBadge = getOfferTypeBadge(selectedOffer.type);
                    const TypeIcon = typeBadge.icon;
                    return (
                      <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${typeBadge.bg} ${typeBadge.text} text-xs font-bold rounded-full`}>
                        <TypeIcon className="w-3 h-3" />
                        {selectedOffer.type}
                      </span>
                    );
                  })()}
                </div>

                {/* Code/Auto-apply */}
                <div className="bg-gray-50 rounded-lg p-4">
                  {selectedOffer.autoApply ? (
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-amber-100 rounded-lg">
                        <Zap className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-black">Auto-apply enabled</div>
                        <div className="text-xs text-gray-600">Automatically applied at checkout</div>
                      </div>
                    </div>
                  ) : selectedOffer.code ? (
                    <div>
                      <div className="text-xs font-bold text-gray-500 uppercase mb-2">Offer Code</div>
                      <code className="text-lg font-mono font-bold text-black px-3 py-2 bg-white border border-gray-200 rounded-lg block">
                        {selectedOffer.code}
                      </code>
                      <button className="mt-2 text-sm font-semibold text-[#F43F5E] hover:underline">
                        <Copy className="w-3 h-3 inline mr-1" />
                        Copy Code
                      </button>
                    </div>
                  ) : (
                    <div className="text-sm text-gray-600">No code required</div>
                  )}
                </div>

                {/* Rules Summary */}
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase mb-2">Rules</div>
                  <div className="text-sm text-gray-700 bg-blue-50 rounded-lg p-3 border-2 border-blue-200">
                    {selectedOffer.rules}
                  </div>
                </div>

                {/* Validity */}
                <div className="space-y-4">
                  <div className="text-xs font-bold text-gray-500 uppercase">Validity</div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Valid From</div>
                      <div className="text-sm font-semibold text-black">{selectedOffer.validity.from}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Valid To</div>
                      <div className="text-sm font-semibold text-black">{selectedOffer.validity.to}</div>
                    </div>
                  </div>
                  {selectedOffer.validity.time !== 'All day' && (
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Time Window</div>
                      <div className="text-sm font-semibold text-rose-600">{selectedOffer.validity.time}</div>
                    </div>
                  )}
                </div>

                {/* Scope */}
                <div className="space-y-4">
                  <div className="text-xs font-bold text-gray-500 uppercase">Scope</div>
                  <div>
                    <div className="text-xs text-gray-500 mb-2">Outlets</div>
                    <div className="text-sm font-semibold text-black">{selectedOffer.scope.outlets}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-2">Channels</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedOffer.scope.channels.map((channel: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded whitespace-nowrap">
                          {channel}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Limits */}
                <div className="space-y-4">
                  <div className="text-xs font-bold text-gray-500 uppercase">Limits</div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Per Customer</div>
                      <div className="text-sm font-semibold text-black">{selectedOffer.limits.perCustomer}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Per Day</div>
                      <div className="text-sm font-semibold text-black">{selectedOffer.limits.perDay}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Total</div>
                      <div className="text-sm font-semibold text-black">{selectedOffer.limits.total}</div>
                    </div>
                  </div>
                </div>

                {/* Performance */}
                <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-lg p-4">
                  <div className="text-xs font-bold text-gray-500 uppercase mb-3">Performance</div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-black">{selectedOffer.redemptions}</div>
                      <div className="text-xs text-gray-600">Redemptions</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-rose-600">{selectedOffer.discountGiven}</div>
                      <div className="text-xs text-gray-600">Discount Given</div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200 max-sm:flex-wrap">
                  <button
                    onClick={() => {
                      setShowDrawer(false);
                      setView('create');
                    }}
                    className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap"
                  >
                    <Edit className="w-4 h-4 inline mr-1" />
                    Edit Offer
                  </button>
                  <button className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                    <Copy className="w-4 h-4 inline mr-1" />
                    Duplicate
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // PROMO CALENDAR VIEW
  if (view === 'calendar') {
    const daysInMonth = 28; // February 2026
    const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return (
      <div className="flex flex-col h-dvh bg-gray-50">
        {/* Sticky Top Bar */}
        <div className=" relative flex-shrink-0 min-h-18 bg-white border-b border-gray-200 z-30 shadow-sm">
          <div className="min-h-18 px-4 sm:px-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setView('list')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-black">Promo Calendar</h1>
                <p className="text-xs text-gray-600">Visual scheduling of offers</p>
              </div>
            </div>

            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                ← January
              </button>
              <div className="px-4 py-2 text-sm font-bold text-black">
                February 2026
              </div>
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                March →
              </button>
            </div>
          </div>
        </div>

        {/* Calendar Content */}
        <div className="flex-1 min-h-0 w-full overflow-y-auto">
          <div className="p-4 sm:p-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
              <div className="text-center py-20">
                <Calendar className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-700 mb-2">Calendar View</h3>
                <p className="text-gray-500 mb-4">Visual timeline showing all active and scheduled offers</p>
                <button
                  onClick={() => setView('list')}
                  className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap"
                >
                  Back to Offers List
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CREATE/EDIT OFFER SCREEN (3-Panel Builder)
  return (
    <div className="flex flex-col h-dvh bg-gray-50">
      {/* Sticky Header */}
      <div className=" relative flex-shrink-0 min-h-18 bg-white border-b border-gray-200 z-30 shadow-sm">
        <div className="min-h-18 px-4 sm:px-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
          <div className="flex items-center gap-4 max-2xl:flex-wrap">
            <button
              onClick={() => setView('list')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">Offer Builder</h1>
              <p className="text-xs text-gray-600">Create or edit promotional offer</p>
            </div>
            <span className="px-3 py-1.5 bg-amber-100 text-amber-700 text-xs font-bold rounded-full whitespace-nowrap">
              Draft
            </span>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <TestTube className="w-4 h-4 inline mr-1" />
              Test Offer
            </button>
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <History className="w-4 h-4 inline mr-1" />
              Version History
            </button>
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <Save className="w-4 h-4 inline mr-1" />
              Save Draft
            </button>
            <button className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap">
              <Upload className="w-4 h-4 inline mr-1" />
              Publish
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 w-full overflow-y-auto">
        {/* Meta Strip */}
        <div className="bg-white border-b border-gray-200 p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Offer Name */}
            <div className="lg:col-span-4">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Offer Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={offerName}
                onChange={(e) => setOfferName(e.target.value)}
                placeholder="e.g., Happy Hour - 30% Off Drinks"
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
            </div>

            {/* Offer Type */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Offer Type <span className="text-red-500">*</span>
              </label>
              <select
                value={offerType}
                onChange={(e) => setOfferType(e.target.value as any)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              >
                <option value="percent">% Discount</option>
                <option value="flat">Flat Discount</option>
                <option value="bogo">BOGO</option>
                <option value="bundle">Bundle</option>
                <option value="happy-hour">Happy Hour</option>
                <option value="free-item">Free Item</option>
              </select>
            </div>

            {/* Offer Code / Auto-apply */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Offer Code
              </label>
              <input
                type="text"
                value={offerCode}
                onChange={(e) => setOfferCode(e.target.value)}
                placeholder="e.g., SAVE20"
                disabled={autoApply}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] disabled:bg-gray-100"
              />
            </div>

            {/* Priority */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Priority
              </label>
              <input
                type="number"
                min="1"
                value={priority}
                onChange={(e) => setPriority(parseInt(e.target.value))}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
            </div>

            {/* Toggles */}
            <div className="lg:col-span-2 flex flex-col gap-2 justify-end">
              <label className="flex items-center gap-2 p-2.5 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={autoApply}
                  onChange={(e) => setAutoApply(e.target.checked)}
                  className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                />
                <span className="text-sm text-gray-700 font-semibold">Auto-apply</span>
              </label>
              <label className="flex items-center gap-2 p-2.5 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={stackable}
                  onChange={(e) => setStackable(e.target.checked)}
                  className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                />
                <span className="text-sm text-gray-700 font-semibold">Stackable</span>
              </label>
            </div>
          </div>
        </div>

        {/* 3-Panel Builder */}
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* LEFT PANEL - Eligibility */}
            <div className="lg:col-span-4 space-y-6">
              {/* Outlet & Channel Scope */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Building2 className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Outlet & Channel Scope</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Outlets</label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>All Outlets</option>
                      <option>Downtown</option>
                      <option>Marina</option>
                      <option>Mall of Emirates</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-3">Channels</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <Store className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-700">Dine-in POS</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <ShoppingBag className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-700">Takeaway</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <Truck className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-700">Delivery</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <Globe className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-700">Online</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Eligibility */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Customer Eligibility</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Who Can Use</label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>All Customers</option>
                      <option>Members Only</option>
                      <option>New Customers Only</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Tier Restriction</label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>All Tiers</option>
                      <option>Silver & Above</option>
                      <option>Gold & Above</option>
                      <option>Platinum Only</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Segments</label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>All Segments</option>
                      <option>VIP Diners</option>
                      <option>At-Risk</option>
                      <option>Champions</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Validity & Schedule */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <CalendarClock className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Validity & Schedule</h3>
                </div>
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Valid From</label>
                      <input
                        type="date"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Valid To</label>
                      <input
                        type="date"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Days of Week</label>
                    <div className="flex gap-1">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
                        <button
                          key={idx}
                          className="flex-1 py-2 text-xs font-bold border border-gray-200 rounded hover:bg-gray-50 min-w-0"
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Time From</label>
                      <input
                        type="time"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Time To</label>
                      <input
                        type="time"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* MIDDLE PANEL - Offer Rules */}
            <div className="lg:col-span-5 space-y-6">
              {/* Trigger/Condition */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Trigger / Condition</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Minimum Bill Amount (AED)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={minBillAmount}
                      onChange={(e) => setMinBillAmount(parseFloat(e.target.value))}
                      placeholder="0.00"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Applies To
                    </label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>Entire Bill</option>
                      <option>Selected Categories</option>
                      <option>Selected Items</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Exclude Categories/Items
                    </label>
                    <input
                      type="text"
                      placeholder="Search to exclude..."
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                </div>
              </div>

              {/* Benefit (changes by offer type) */}
              <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-xl border-2 border-rose-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Gift className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Benefit</h3>
                </div>

                {offerType === 'percent' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Discount Percentage <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.01"
                          value={discountPercent}
                          onChange={(e) => setDiscountPercent(parseFloat(e.target.value))}
                          placeholder="20"
                          className="w-full px-4 py-2.5 pr-10 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        />
                        <Percent className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Max Discount Cap (AED)
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={maxDiscountCap}
                        onChange={(e) => setMaxDiscountCap(parseFloat(e.target.value))}
                        placeholder="50.00"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Include VAT in discount</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Include service charge</span>
                      </label>
                    </div>
                  </div>
                )}

                {offerType === 'flat' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Discount Amount (AED) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={discountFlat}
                        onChange={(e) => setDiscountFlat(parseFloat(e.target.value))}
                        placeholder="25.00"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Minimum Spend Required (AED)
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="75.00"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                  </div>
                )}

                {offerType === 'bogo' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Buy Item/Category
                      </label>
                      <input
                        type="text"
                        placeholder="Search items or categories..."
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Get Item/Category
                      </label>
                      <input
                        type="text"
                        placeholder="Search items or categories..."
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                      />
                      <span className="text-sm text-gray-700">Free item is the cheapest one</span>
                    </label>
                  </div>
                )}

                {offerType === 'bundle' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Bundle Components
                      </label>
                      <div className="space-y-2">
                        <button className="w-full px-4 py-2.5 text-sm font-semibold text-gray-700 border-2 border-dashed border-gray-300 rounded-lg hover:border-rose-400 hover:bg-rose-50">
                          <Plus className="w-4 h-4 inline mr-1" />
                          Add Component
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Bundle Price (AED)
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="99.00"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Redemption & Stacking */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Redemption & Stacking</h3>
                </div>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Allow with other offers</div>
                      <div className="text-xs text-gray-600">Can be combined with other promotions</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Allow with loyalty redemption</div>
                      <div className="text-xs text-gray-600">Can use points while offer applies</div>
                    </div>
                  </label>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Payment Method Restrictions
                    </label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>All Payment Methods</option>
                      <option>Cash Only</option>
                      <option>Card Only</option>
                      <option>Exclude Corporate Cards</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL - Limits, Approval, Preview */}
            <div className="lg:col-span-3 space-y-6">
              {/* Limits & Caps */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Limits & Caps</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Total Redemptions
                    </label>
                    <input
                      type="number"
                      min="0"
                      placeholder="Unlimited"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Per Customer
                    </label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>Unlimited</option>
                      <option>1 per day</option>
                      <option>1 per week</option>
                      <option>1 per month</option>
                      <option>1 total</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Per Bill
                    </label>
                    <input
                      type="number"
                      min="1"
                      defaultValue={1}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                </div>
              </div>

              {/* Approval Policy */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Lock className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Approval Policy</h3>
                </div>
                <div className="space-y-3">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <div className="text-xs font-bold text-amber-900 mb-1">Requires Approval If:</div>
                    <div className="text-xs text-amber-800 space-y-1">
                      <div>• Discount % {'>'} 50%</div>
                      <div>• Max cap {'>'} AED 100</div>
                      <div>• Total redemptions {'>'} 10,000</div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Approver Role
                    </label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>Marketing Manager</option>
                      <option>Operations Manager</option>
                      <option>General Manager</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Test & Preview */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border-2 border-blue-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <TestTube className="w-5 h-5 text-blue-600" />
                  <h3 className="text-base font-bold text-black">Test & Preview</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Test Bill Amount
                    </label>
                    <input
                      type="number"
                      placeholder="100.00"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Customer Tier
                    </label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Silver</option>
                      <option>Gold</option>
                      <option>Platinum</option>
                    </select>
                  </div>
                  <button className="w-full px-4 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg">
                    <PlayCircle className="w-4 h-4 inline mr-1" />
                    Run Test
                  </button>
                  <div className="bg-white rounded-lg p-3 border border-gray-200">
                    <div className="text-xs font-bold text-gray-600 mb-2">Result:</div>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Eligible:</span>
                        <span className="font-semibold text-green-600">Yes</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Discount:</span>
                        <span className="font-semibold text-rose-600">AED 20.00</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Final Bill:</span>
                        <span className="font-semibold text-black">AED 80.00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
