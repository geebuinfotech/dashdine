import React, { useState } from 'react';
import {
  ArrowLeft, Plus, Search, Filter, Download, Upload, Save, Eye, History,
  CreditCard, TrendingUp, TrendingDown, Users, DollarSign, AlertTriangle,
  Settings, Edit, Copy, XCircle, MoreVertical, Check, X, Calendar,
  Clock, Building2, Tag, Receipt, FileText, UserCheck, Gift,
  Shield, Bell, Info, ChevronRight, ChevronDown, Paperclip, Ban,
  RefreshCw, PlayCircle, Lock, CheckCircle, QrCode, Mail, MessageSquare,
  Printer, Send, Smartphone, Percent, ShieldAlert, Archive, Pause
} from 'lucide-react';

interface GiftCardsScreenProps {
  onBack: () => void;
}

export function GiftCardsScreen({ onBack }: GiftCardsScreenProps) {
  const [view, setView] = useState<'home' | 'issue' | 'programs'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'active' | 'redeemed' | 'expired' | 'voided' | 'on-hold'>('all');
  const [selectedChannel, setSelectedChannel] = useState<'all' | 'pos' | 'online' | 'manual' | 'corporate'>('all');
  const [selectedCard, setSelectedCard] = useState<any | null>(null);
  const [showDrawer, setShowDrawer] = useState(false);

  // Form state for Issue Gift Card
  const [customer, setCustomer] = useState<any | null>(null);
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('standard');
  const [amount, setAmount] = useState(0);
  const [customAmount, setCustomAmount] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<'qr' | 'code' | 'print'>('qr');
  const [giftMessage, setGiftMessage] = useState('');

  // Mock data - KPIs
  const kpiData = [
    { label: 'Active Cards', value: '2,843', icon: CreditCard, color: 'rose' },
    { label: 'Outstanding Liability', value: 'AED 284.5K', icon: DollarSign, color: 'purple' },
    { label: 'Sold (MTD)', value: 'AED 127.3K', icon: TrendingUp, color: 'green' },
    { label: 'Redeemed (MTD)', value: 'AED 98.6K', icon: TrendingDown, color: 'blue' },
    { label: 'Expiring in 30 Days', value: 'AED 23.4K', icon: AlertTriangle, color: 'orange' },
    { label: 'Suspicious Activity', value: 3, icon: ShieldAlert, color: 'red' }
  ];

  // Mock data - Gift Cards
  const giftCards = [
    {
      id: 'GC-2026-00234',
      code: 'GIFT-XXXX-X789',
      fullCode: 'GIFT-5432-A789',
      type: 'Digital',
      denomination: 500,
      balance: 500,
      expiryDate: '2027-02-24',
      status: 'Active',
      customer: { name: 'Sarah Johnson', phone: '+971 50 123 4567' },
      issuedDate: '2026-02-24 14:35',
      lastRedemption: null,
      issuedBy: 'Cashier - Emma Brown',
      outlet: 'Downtown',
      notes: 'Birthday gift',
      transactions: [
        { date: '2026-02-24 14:35', type: 'Issue/Sale', reference: 'INV-7823', amount: 500, balance: 500, actor: 'Emma Brown' }
      ]
    },
    {
      id: 'GC-2026-00233',
      code: 'GIFT-XXXX-X456',
      fullCode: 'GIFT-8901-B456',
      type: 'Physical',
      denomination: 200,
      balance: 85.50,
      expiryDate: '2026-12-31',
      status: 'Active',
      customer: { name: 'Ahmed Ali', phone: '+971 55 987 6543' },
      issuedDate: '2026-02-20 10:15',
      lastRedemption: '2026-02-23 18:45',
      issuedBy: 'Manager - John Smith',
      outlet: 'All Outlets',
      notes: null,
      transactions: [
        { date: '2026-02-20 10:15', type: 'Issue/Sale', reference: 'INV-7654', amount: 200, balance: 200, actor: 'John Smith' },
        { date: '2026-02-23 18:45', type: 'Redemption', reference: 'INV-7812', amount: -114.50, balance: 85.50, actor: 'Cashier - Mike' }
      ]
    },
    {
      id: 'GC-2026-00232',
      code: 'GIFT-XXXX-X123',
      fullCode: 'GIFT-2345-C123',
      type: 'Corporate',
      denomination: 100,
      balance: 100,
      expiryDate: '2026-06-30',
      status: 'Active',
      customer: null,
      issuedDate: '2026-02-18 09:00',
      lastRedemption: null,
      issuedBy: 'System - Bulk Import',
      outlet: 'All Outlets',
      notes: 'Corporate bulk order - Tech Corp PJSC',
      transactions: [
        { date: '2026-02-18 09:00', type: 'Issue/Sale', reference: 'BULK-TEC-001', amount: 100, balance: 100, actor: 'System Auto' }
      ]
    },
    {
      id: 'GC-2026-00231',
      code: 'GIFT-XXXX-X987',
      fullCode: 'GIFT-6789-D987',
      type: 'Digital',
      denomination: 300,
      balance: 0,
      expiryDate: '2026-11-15',
      status: 'Redeemed',
      customer: { name: 'Maria Garcia', phone: '+971 52 345 6789' },
      issuedDate: '2026-02-15 16:20',
      lastRedemption: '2026-02-22 19:30',
      issuedBy: 'Cashier - Lisa Wang',
      outlet: 'Marina',
      notes: null,
      transactions: [
        { date: '2026-02-15 16:20', type: 'Issue/Sale', reference: 'INV-7432', amount: 300, balance: 300, actor: 'Lisa Wang' },
        { date: '2026-02-18 12:15', type: 'Redemption', reference: 'INV-7598', amount: -125, balance: 175, actor: 'Cashier - Ahmed' },
        { date: '2026-02-22 19:30', type: 'Redemption', reference: 'INV-7789', amount: -175, balance: 0, actor: 'Cashier - Sarah' }
      ]
    },
    {
      id: 'GC-2026-00230',
      code: 'GIFT-XXXX-X654',
      fullCode: 'GIFT-3456-E654',
      type: 'Physical',
      denomination: 150,
      balance: 0,
      expiryDate: '2026-01-31',
      status: 'Expired',
      customer: { name: 'James Wilson', phone: '+971 56 789 0123' },
      issuedDate: '2025-01-31 11:45',
      lastRedemption: null,
      issuedBy: 'Cashier - Emma Brown',
      outlet: 'Downtown',
      notes: 'Never used - expired',
      transactions: [
        { date: '2025-01-31 11:45', type: 'Issue/Sale', reference: 'INV-6234', amount: 150, balance: 150, actor: 'Emma Brown' },
        { date: '2026-01-31 23:59', type: 'Expiry', reference: 'SYS-AUTO', amount: -150, balance: 0, actor: 'System Auto' }
      ]
    },
    {
      id: 'GC-2026-00229',
      code: 'GIFT-XXXX-X321',
      fullCode: 'GIFT-7890-F321',
      type: 'Digital',
      denomination: 500,
      balance: 0,
      expiryDate: '2026-08-15',
      status: 'Voided',
      customer: { name: 'Fatima Hassan', phone: '+971 54 234 5678' },
      issuedDate: '2026-02-10 14:00',
      lastRedemption: null,
      issuedBy: 'Manager - John Smith',
      outlet: 'Marina',
      notes: 'Voided - duplicate purchase error',
      transactions: [
        { date: '2026-02-10 14:00', type: 'Issue/Sale', reference: 'INV-7223', amount: 500, balance: 500, actor: 'John Smith' },
        { date: '2026-02-10 14:15', type: 'Void', reference: 'VOID-001', amount: -500, balance: 0, actor: 'John Smith - MGR' }
      ]
    },
    {
      id: 'GC-2026-00228',
      code: 'GIFT-XXXX-X555',
      fullCode: 'GIFT-1111-G555',
      type: 'Digital',
      denomination: 250,
      balance: 250,
      expiryDate: '2026-09-20',
      status: 'On Hold',
      customer: null,
      issuedDate: '2026-02-23 16:45',
      lastRedemption: null,
      issuedBy: 'Cashier - Mike Chen',
      outlet: 'Downtown',
      notes: 'On hold - suspicious payment detected',
      transactions: [
        { date: '2026-02-23 16:45', type: 'Issue/Sale', reference: 'INV-7899', amount: 250, balance: 250, actor: 'Mike Chen' },
        { date: '2026-02-23 17:00', type: 'Hold', reference: 'FRAUD-CHECK', amount: 0, balance: 250, actor: 'Security Team' }
      ]
    }
  ];

  // Mock gift card programs
  const programs = [
    {
      id: 'standard',
      name: 'DashDine Gift Card UAE',
      currency: 'AED',
      outlets: 'All Outlets',
      expiryPolicy: '12 months from purchase',
      denominations: [50, 100, 200, 500, 1000],
      allowCustom: true,
      discountOnSale: 0,
      status: 'Active'
    },
    {
      id: 'corporate',
      name: 'Corporate Bulk Program',
      currency: 'AED',
      outlets: 'All Outlets',
      expiryPolicy: '6 months from purchase',
      denominations: [100, 200, 500],
      allowCustom: false,
      discountOnSale: 5,
      status: 'Active'
    }
  ];

  // Filter gift cards
  const filteredCards = giftCards.filter(card => {
    const matchesSearch = !searchQuery || 
      card.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.fullCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.customer?.phone.includes(searchQuery) ||
      card.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || 
      card.status.toLowerCase().replace(' ', '-') === selectedStatus;
    
    const matchesChannel = selectedChannel === 'all' || 
      card.type.toLowerCase() === selectedChannel;
    
    return matchesSearch && matchesStatus && matchesChannel;
  });

  // Get card type badge color
  const getCardTypeBadge = (type: string) => {
    const badges: Record<string, { bg: string; text: string }> = {
      'Digital': { bg: 'bg-blue-100', text: 'text-blue-700' },
      'Physical': { bg: 'bg-purple-100', text: 'text-purple-700' },
      'Corporate': { bg: 'bg-teal-100', text: 'text-teal-700' }
    };
    return badges[type] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // Get status badge
  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon?: any }> = {
      'Active': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
      'Redeemed': { bg: 'bg-blue-100', text: 'text-blue-700', icon: Check },
      'Expired': { bg: 'bg-gray-100', text: 'text-gray-700', icon: Clock },
      'Voided': { bg: 'bg-red-100', text: 'text-red-700', icon: XCircle },
      'On Hold': { bg: 'bg-orange-100', text: 'text-orange-700', icon: Pause }
    };
    return badges[status] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // GIFT CARDS HOME SCREEN
  if (view === 'home') {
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
                <h1 className="text-xl font-bold text-black">Gift Cards</h1>
                <p className="text-xs text-gray-600">Manage gift card sales & redemptions</p>
              </div>
            </div>

            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              {/* Search */}
              <div className="relative max-sm:w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search card code, customer, phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-80 pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>
              
              <button
                onClick={() => setView('programs')}
                className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                <Settings className="w-4 h-4 inline mr-1" />
                Programs
              </button>
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Upload className="w-4 h-4 inline mr-1" />
                Bulk Issue
              </button>
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Download className="w-4 h-4 inline mr-1" />
                Export
              </button>
              <button
                onClick={() => setView('issue')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                Issue Gift Card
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
                  <option value="active">Active</option>
                  <option value="redeemed">Redeemed</option>
                  <option value="expired">Expired</option>
                  <option value="voided">Voided</option>
                  <option value="on-hold">On Hold</option>
                </select>

                {/* Channel/Type */}
                <select
                  value={selectedChannel}
                  onChange={(e) => setSelectedChannel(e.target.value as any)}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                >
                  <option value="all">All Types</option>
                  <option value="digital">Digital</option>
                  <option value="physical">Physical</option>
                  <option value="corporate">Corporate</option>
                </select>

                {/* Outlet Scope */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>All Outlets</option>
                  <option>Downtown</option>
                  <option>Marina</option>
                  <option>Mall of Emirates</option>
                </select>

                {/* Denomination */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>All Denominations</option>
                  <option>AED 50</option>
                  <option>AED 100</option>
                  <option>AED 200</option>
                  <option>AED 500</option>
                  <option>AED 1000</option>
                </select>

                {/* Expiry Window */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Expiry: All</option>
                  <option>Expiring in 7 days</option>
                  <option>Expiring in 30 days</option>
                  <option>Expiring in 90 days</option>
                </select>

                {/* Issued By */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Issued by: All</option>
                  <option>Emma Brown</option>
                  <option>John Smith</option>
                  <option>Lisa Wang</option>
                  <option>System - Bulk</option>
                </select>

                {/* Has Owner Toggle */}
                <label className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                  />
                  <span className="text-sm text-gray-700">Has owner</span>
                </label>

                <button className="ml-auto px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <RefreshCw className="w-4 h-4 inline mr-1" />
                  Reset
                </button>
              </div>
            </div>

            {/* Gift Cards Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px]">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Card Code
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Denomination
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Balance
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Expiry Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Linked Customer
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Issued Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Last Redemption
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredCards.map((card) => {
                      const typeBadge = getCardTypeBadge(card.type);
                      const statusBadge = getStatusBadge(card.status);
                      const StatusIcon = statusBadge.icon;
                      
                      return (
                        <tr
                          key={card.id}
                          className="hover:bg-gray-50 cursor-pointer transition-colors"
                          onClick={() => {
                            setSelectedCard(card);
                            setShowDrawer(true);
                          }}
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              {card.type === 'Digital' && (
                                <QrCode className="w-4 h-4 text-rose-600" />
                              )}
                              <div>
                                <div className="text-sm font-bold text-black">{card.code}</div>
                                <div className="text-xs text-gray-500">{card.id}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`whitespace-nowrap px-2 py-1 ${typeBadge.bg} ${typeBadge.text} text-xs font-bold rounded-full`}>
                              {card.type}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-semibold text-black">
                            AED {card.denomination}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="text-sm font-bold text-black">AED {card.balance.toFixed(2)}</div>
                            {card.balance !== card.denomination && (
                              <div className="text-xs text-gray-500">
                                {((card.balance / card.denomination) * 100).toFixed(0)}% remaining
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700">
                            {card.expiryDate}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${statusBadge.bg} ${statusBadge.text} text-xs font-bold rounded-full`}>
                              {StatusIcon && <StatusIcon className="w-3 h-3" />}
                              {card.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            {card.customer ? (
                              <div>
                                <div className="text-sm font-semibold text-black">{card.customer.name}</div>
                                <div className="text-xs text-gray-500">{card.customer.phone}</div>
                              </div>
                            ) : (
                              <span className="text-xs text-gray-400 italic">No customer linked</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700">
                            {card.issuedDate}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700">
                            {card.lastRedemption || <span className="text-gray-400">Never</span>}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedCard(card);
                                  setShowDrawer(true);
                                }}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                                title="View details"
                              >
                                <Eye className="w-4 h-4 text-gray-600" />
                              </button>
                              {card.type === 'Digital' && card.status === 'Active' && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    // Resend card
                                  }}
                                  className="p-1.5 hover:bg-gray-100 rounded-lg"
                                  title="Resend card"
                                >
                                  <Send className="w-4 h-4 text-gray-600" />
                                </button>
                              )}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // More actions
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
                  Showing <span className="font-bold text-black">{filteredCards.length}</span> of{' '}
                  <span className="font-bold text-black">{giftCards.length}</span> gift cards
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <button className="px-3 py-1.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-white whitespace-nowrap">
                    Previous
                  </button>
                  <button className="px-3 py-1.5 text-sm font-bold text-white bg-[#F43F5E] rounded-lg whitespace-nowrap">
                    1
                  </button>
                  <button className="px-3 py-1.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-white whitespace-nowrap">
                    2
                  </button>
                  <button className="px-3 py-1.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-white whitespace-nowrap">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Drawer - Card Details */}
        {showDrawer && selectedCard && (
          <div className="fixed inset-0 bg-black/50 z-40 flex justify-end">
            <div className="w-[520px] bg-white shadow-2xl overflow-y-auto max-w-full">
              {/* Drawer Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 z-10">
                <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                  <h2 className="text-xl font-bold text-black min-w-0">Gift Card Details</h2>
                  <button
                    onClick={() => setShowDrawer(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-500">{selectedCard.id}</span>
                  <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${getStatusBadge(selectedCard.status).bg} ${getStatusBadge(selectedCard.status).text} text-xs font-bold rounded-full`}>
                    {selectedCard.status}
                  </span>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="p-4 sm:p-6 space-y-6">
                {/* Card Code & QR */}
                <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-xl p-4 sm:p-6 text-center">
                  {selectedCard.type === 'Digital' && (
                    <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-lg flex items-center justify-center border border-gray-200">
                      <QrCode className="w-24 h-24 text-gray-400" />
                    </div>
                  )}
                  <div className="text-xl sm:text-2xl font-bold text-black mb-2 tracking-wider">
                    {selectedCard.fullCode}
                  </div>
                  <button className="text-sm font-semibold text-[#F43F5E] hover:underline">
                    <Copy className="w-3 h-3 inline mr-1" />
                    Copy Code
                  </button>
                </div>

                {/* Balance Info */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs font-bold text-gray-500 uppercase mb-3">Balance</div>
                  <div className="flex items-end justify-between mb-3">
                    <div>
                      <div className="text-2xl sm:text-3xl font-bold text-black">AED {selectedCard.balance.toFixed(2)}</div>
                      <div className="text-sm text-gray-600">of AED {selectedCard.denomination} original</div>
                    </div>
                    {selectedCard.balance > 0 && selectedCard.balance < selectedCard.denomination && (
                      <div className="text-right">
                        <div className="text-lg font-bold text-rose-600">
                          {((selectedCard.balance / selectedCard.denomination) * 100).toFixed(0)}%
                        </div>
                        <div className="text-xs text-gray-600">remaining</div>
                      </div>
                    )}
                  </div>
                  {selectedCard.balance > 0 && (
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-rose-600 h-2 rounded-full transition-all"
                        style={{ width: `${(selectedCard.balance / selectedCard.denomination) * 100}%` }}
                      />
                    </div>
                  )}
                </div>

                {/* Card Info */}
                <div className="space-y-4">
                  <div className="text-xs font-bold text-gray-500 uppercase">Card Info</div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Type</div>
                      <span className={`whitespace-nowrap px-2 py-1 ${getCardTypeBadge(selectedCard.type).bg} ${getCardTypeBadge(selectedCard.type).text} text-xs font-bold rounded-full`}>
                        {selectedCard.type}
                      </span>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Expiry Date</div>
                      <div className="text-sm font-semibold text-black">{selectedCard.expiryDate}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Issued Date</div>
                      <div className="text-sm font-semibold text-black">{selectedCard.issuedDate}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Issued By</div>
                      <div className="text-sm font-semibold text-black">{selectedCard.issuedBy}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Outlet</div>
                      <div className="text-sm font-semibold text-black">{selectedCard.outlet}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Last Redemption</div>
                      <div className="text-sm font-semibold text-black">
                        {selectedCard.lastRedemption || <span className="text-gray-400">Never</span>}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Customer Info */}
                {selectedCard.customer && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-xs font-bold text-gray-500 uppercase mb-3">Linked Customer</div>
                    <div className="space-y-2">
                      <div className="text-base font-bold text-black">{selectedCard.customer.name}</div>
                      <div className="text-sm text-gray-700">{selectedCard.customer.phone}</div>
                      <button className="text-sm font-semibold text-[#F43F5E] hover:underline">
                        View Customer Profile →
                      </button>
                    </div>
                  </div>
                )}

                {/* Notes */}
                {selectedCard.notes && (
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Notes</div>
                    <div className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                      {selectedCard.notes}
                    </div>
                  </div>
                )}

                {/* Transaction Ledger */}
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase mb-3">Transaction History</div>
                  <div className="space-y-3">
                    {selectedCard.transactions.map((tx: any, index: number) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-3">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="text-sm font-bold text-black">{tx.type}</div>
                            <div className="text-xs text-gray-600">{tx.date}</div>
                          </div>
                          <div className="text-right">
                            <div className={`text-sm font-bold ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {tx.amount > 0 ? '+' : ''}AED {Math.abs(tx.amount).toFixed(2)}
                            </div>
                            <div className="text-xs text-gray-600">Bal: AED {tx.balance.toFixed(2)}</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-600">
                          <span>Ref: {tx.reference}</span>
                          <span>{tx.actor}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200 max-sm:flex-wrap">
                  {selectedCard.type === 'Digital' && selectedCard.status === 'Active' && (
                    <button className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                      <Send className="w-4 h-4 inline mr-1" />
                      Resend Card
                    </button>
                  )}
                  {selectedCard.status === 'Active' && selectedCard.balance > 0 && (
                    <button className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                      <Pause className="w-4 h-4 inline mr-1" />
                      Hold Card
                    </button>
                  )}
                  {selectedCard.status === 'Active' && (
                    <button className="flex-1 px-4 py-2.5 text-sm font-bold text-red-600 border-2 border-red-200 rounded-lg hover:bg-red-50 whitespace-nowrap">
                      <XCircle className="w-4 h-4 inline mr-1" />
                      Void Card
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // PROGRAMS/SETTINGS SCREEN
  if (view === 'programs') {
    return (
      <div className="flex flex-col h-dvh bg-gray-50">
        {/* Sticky Top Bar */}
        <div className=" relative flex-shrink-0 min-h-18 bg-white border-b border-gray-200 z-30 shadow-sm">
          <div className="min-h-18 px-4 sm:px-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setView('home')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-black">Gift Card Programs</h1>
                <p className="text-xs text-gray-600">Configure denominations & rules</p>
              </div>
            </div>
            <button className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap">
              <Plus className="w-4 h-4 inline mr-1" />
              Create Program
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-0 w-full overflow-y-auto">
          <div className="p-4 sm:p-6 space-y-6">
            {/* Programs List */}
            {programs.map((program) => (
              <div key={program.id} className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <div>
                    <h3 className="text-lg font-bold text-black mb-1">{program.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600 max-sm:flex-wrap">
                      <span>{program.currency}</span>
                      <span>•</span>
                      <span>{program.outlets}</span>
                      <span>•</span>
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full whitespace-nowrap">
                        {program.status}
                      </span>
                    </div>
                  </div>
                  <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                    <Edit className="w-4 h-4 inline mr-1" />
                    Edit
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  {/* Denominations */}
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Denominations</div>
                    <div className="flex flex-wrap gap-2">
                      {program.denominations.map((denom) => (
                        <span key={denom} className="px-3 py-1.5 bg-rose-100 text-rose-700 text-sm font-bold rounded-lg">
                          AED {denom}
                        </span>
                      ))}
                    </div>
                    {program.allowCustom && (
                      <div className="mt-2 text-xs text-gray-600">
                        <Check className="w-3 h-3 inline text-green-600 mr-1" />
                        Custom amounts allowed
                      </div>
                    )}
                  </div>

                  {/* Expiry Policy */}
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Expiry Policy</div>
                    <div className="text-sm text-gray-700">{program.expiryPolicy}</div>
                  </div>

                  {/* Discount */}
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Discount on Sale</div>
                    <div className="text-sm text-gray-700">
                      {program.discountOnSale > 0 ? `${program.discountOnSale}%` : 'None'}
                    </div>
                  </div>
                </div>

                {/* Additional Settings Preview */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-4 text-xs text-gray-600 max-sm:flex-wrap">
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                      Partial redemption allowed
                    </div>
                    <div className="flex items-center gap-1">
                      <Shield className="w-3 h-3 text-blue-600" />
                      Fraud controls enabled
                    </div>
                    <div className="flex items-center gap-1">
                      <Lock className="w-3 h-3 text-orange-600" />
                      Manager approval required for void
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ISSUE GIFT CARD SCREEN
  return (
    <div className="flex flex-col h-dvh bg-gray-50">
      {/* Sticky Header */}
      <div className=" relative flex-shrink-0 min-h-18 bg-white border-b border-gray-200 z-30 shadow-sm">
        <div className="min-h-18 px-4 sm:px-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
          <div className="flex items-center gap-4 max-2xl:flex-wrap">
            <button
              onClick={() => setView('home')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">Issue Gift Card</h1>
              <p className="text-xs text-gray-600">Create and sell new gift card</p>
            </div>
            <span className="px-3 py-1.5 bg-amber-100 text-amber-700 text-xs font-bold rounded-full whitespace-nowrap">
              Draft
            </span>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <Save className="w-4 h-4 inline mr-1" />
              Save Draft
            </button>
            <button className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap">
              <Gift className="w-4 h-4 inline mr-1" />
              Issue & Sell
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 w-full overflow-y-auto">
        {/* Sale Meta Strip */}
        <div className="bg-white border-b border-gray-200 p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Customer */}
            <div className="lg:col-span-3">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Customer (Optional)
              </label>
              <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option value="">Select customer</option>
                <option>Sarah Johnson - +971 50 123 4567</option>
                <option>Ahmed Ali - +971 55 987 6543</option>
                <option>Maria Garcia - +971 52 345 6789</option>
              </select>
            </div>

            {/* Recipient Name */}
            <div className="lg:col-span-3">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Recipient Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Gift recipient name"
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
            </div>

            {/* Program */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Program <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              >
                <option value="standard">Standard UAE</option>
                <option value="corporate">Corporate Bulk</option>
              </select>
            </div>

            {/* Amount */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Amount (AED) <span className="text-red-500">*</span>
              </label>
              {!customAmount ? (
                <select
                  value={amount}
                  onChange={(e) => setAmount(parseFloat(e.target.value))}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                >
                  <option value={0}>Select amount</option>
                  <option value={50}>AED 50</option>
                  <option value={100}>AED 100</option>
                  <option value={200}>AED 200</option>
                  <option value={500}>AED 500</option>
                  <option value={1000}>AED 1000</option>
                </select>
              ) : (
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(parseFloat(e.target.value))}
                  placeholder="Custom amount"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              )}
            </div>

            {/* Custom Amount Toggle */}
            <div className="lg:col-span-2 flex items-end">
              <label className="flex items-center gap-2 p-2.5 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 w-full">
                <input
                  type="checkbox"
                  checked={customAmount}
                  onChange={(e) => setCustomAmount(e.target.checked)}
                  className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                />
                <span className="text-sm text-gray-700">Custom</span>
              </label>
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-4">
            {/* Recipient Phone */}
            <div className="lg:col-span-3">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Recipient Phone
              </label>
              <input
                type="tel"
                value={recipientPhone}
                onChange={(e) => setRecipientPhone(e.target.value)}
                placeholder="+971 50 XXX XXXX"
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
            </div>

            {/* Recipient Email */}
            <div className="lg:col-span-3">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Recipient Email
              </label>
              <input
                type="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
            </div>

            {/* Expiry */}
            <div className="lg:col-span-3">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Expiry Date
              </label>
              <input
                type="date"
                disabled
                placeholder="Auto from program"
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-500"
              />
              <p className="text-xs text-gray-500 mt-1">Auto: 12 months from issue</p>
            </div>

            {/* Outlet Scope */}
            <div className="lg:col-span-3">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Valid At
              </label>
              <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>All Outlets</option>
                <option>Downtown Only</option>
                <option>Marina Only</option>
                <option>Mall of Emirates Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* Details Split */}
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* LEFT PANEL - Delivery & Message */}
            <div className="xl:col-span-8 space-y-6">
              {/* Delivery Method Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-5">
                  <Send className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Delivery & Message</h3>
                </div>

                <div className="space-y-4">
                  {/* Delivery Method */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-3">
                      Delivery Method <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <label
                        className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          deliveryMethod === 'qr'
                            ? 'border-rose-500 bg-rose-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="delivery"
                          value="qr"
                          checked={deliveryMethod === 'qr'}
                          onChange={(e) => setDeliveryMethod(e.target.value as any)}
                          className="sr-only"
                        />
                        <QrCode className="w-8 h-8 text-rose-600" />
                        <div className="text-center">
                          <div className="text-sm font-bold text-black">QR Link</div>
                          <div className="text-xs text-gray-600">SMS/WhatsApp</div>
                        </div>
                      </label>

                      <label
                        className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          deliveryMethod === 'code'
                            ? 'border-rose-500 bg-rose-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="delivery"
                          value="code"
                          checked={deliveryMethod === 'code'}
                          onChange={(e) => setDeliveryMethod(e.target.value as any)}
                          className="sr-only"
                        />
                        <Tag className="w-8 h-8 text-rose-600" />
                        <div className="text-center">
                          <div className="text-sm font-bold text-black">Code Only</div>
                          <div className="text-xs text-gray-600">Email/SMS</div>
                        </div>
                      </label>

                      <label
                        className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          deliveryMethod === 'print'
                            ? 'border-rose-500 bg-rose-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="delivery"
                          value="print"
                          checked={deliveryMethod === 'print'}
                          onChange={(e) => setDeliveryMethod(e.target.value as any)}
                          className="sr-only"
                        />
                        <Printer className="w-8 h-8 text-rose-600" />
                        <div className="text-center">
                          <div className="text-sm font-bold text-black">Print</div>
                          <div className="text-xs text-gray-600">Physical card</div>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Gift Message */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Gift Message (Optional)
                    </label>
                    <textarea
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      placeholder="Add a personalized message for the recipient..."
                      rows={4}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] resize-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      This message will be included in the gift card delivery
                    </p>
                  </div>

                  {/* Message Templates */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Quick Templates
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setGiftMessage('Happy Birthday! Enjoy your special day with us!')}
                        className="px-3 py-1.5 text-xs font-semibold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
                      >
                        Birthday
                      </button>
                      <button
                        onClick={() => setGiftMessage('Congratulations! Wishing you all the best!')}
                        className="px-3 py-1.5 text-xs font-semibold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
                      >
                        Congratulations
                      </button>
                      <button
                        onClick={() => setGiftMessage('Thank you for your support!')}
                        className="px-3 py-1.5 text-xs font-semibold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
                      >
                        Thank You
                      </button>
                      <button
                        onClick={() => setGiftMessage('Season\'s Greetings! Enjoy your gift!')}
                        className="px-3 py-1.5 text-xs font-semibold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
                      >
                        Holiday
                      </button>
                    </div>
                  </div>

                  {/* Schedule Send */}
                  <div>
                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-black">Schedule delivery</div>
                        <div className="text-xs text-gray-600">Send gift card at a later date</div>
                      </div>
                      <Calendar className="w-4 h-4 text-gray-400" />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL - Payment & Confirmation */}
            <div className="xl:col-span-4 space-y-6">
              {/* Payment Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-5">
                  <DollarSign className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Payment</h3>
                </div>

                <div className="space-y-4">
                  {/* Payment Method */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Payment Method
                    </label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>Cash</option>
                      <option>Credit Card</option>
                      <option>Debit Card</option>
                      <option>Online Payment</option>
                    </select>
                  </div>

                  {/* Amount Summary */}
                  <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-lg p-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">Card Value</span>
                        <span className="font-semibold text-black">AED {amount.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">Discount</span>
                        <span className="font-semibold text-black">AED 0.00</span>
                      </div>
                      <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
                        <span className="text-sm font-bold text-gray-700">Amount to Collect</span>
                        <span className="text-xl font-bold text-rose-600">AED {amount.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Print Receipt */}
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Print receipt</div>
                      <div className="text-xs text-gray-600">Print after sale</div>
                    </div>
                    <Printer className="w-4 h-4 text-gray-400" />
                  </label>
                </div>
              </div>

              {/* Issue Summary */}
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Info className="w-5 h-5 text-blue-600" />
                  <h3 className="text-base font-bold text-black">Summary</h3>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Recipient</span>
                    <span className="font-semibold text-black">
                      {recipientName || 'Not set'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Card Value</span>
                    <span className="font-semibold text-black">AED {amount.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Delivery</span>
                    <span className="font-semibold text-black capitalize">{deliveryMethod}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Expiry</span>
                    <span className="font-semibold text-black">12 months</span>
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
