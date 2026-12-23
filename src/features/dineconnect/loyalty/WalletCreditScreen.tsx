import React, { useState } from 'react';
import {
  ArrowLeft, Plus, Search, Filter, Download, Upload, Save, Eye, History,
  Wallet, TrendingUp, TrendingDown, Users, DollarSign, AlertTriangle,
  Settings, Edit, Copy, XCircle, MoreVertical, Check, X, Calendar,
  Clock, Building2, Tag, CreditCard, Receipt, FileText, UserCheck,
  Shield, Bell, Info, ChevronRight, ChevronDown, Paperclip, Ban,
  RefreshCw, PlayCircle, Lock, CheckCircle
} from 'lucide-react';

interface WalletCreditScreenProps {
  onBack: () => void;
}

export function WalletCreditScreen({ onBack }: WalletCreditScreenProps) {
  const [view, setView] = useState<'home' | 'issue'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWalletType, setSelectedWalletType] = useState<'all' | 'store' | 'refund' | 'deposit' | 'promo' | 'gift'>('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'active' | 'expired' | 'voided'>('all');
  const [selectedTransaction, setSelectedTransaction] = useState<any | null>(null);
  const [showDrawer, setShowDrawer] = useState(false);

  // Form state for Issue Credit
  const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);
  const [walletType, setWalletType] = useState<'store' | 'refund' | 'deposit' | 'promo'>('store');
  const [amount, setAmount] = useState(0);
  const [expiryType, setExpiryType] = useState<'none' | 'date'>('none');
  const [expiryDate, setExpiryDate] = useState('');
  const [reason, setReason] = useState<'goodwill' | 'complaint' | 'refund' | 'deposit' | 'marketing'>('goodwill');
  const [notes, setNotes] = useState('');

  // Mock data - KPIs
  const kpiData = [
    { label: 'Total Wallet Liability', value: 'AED 127.8K', icon: Wallet, color: 'rose' },
    { label: 'Credits Issued (MTD)', value: 'AED 45.2K', icon: TrendingUp, color: 'green' },
    { label: 'Credits Redeemed (MTD)', value: 'AED 38.4K', icon: TrendingDown, color: 'blue' },
    { label: 'Expiring in 30 Days', value: 'AED 12.5K', icon: AlertTriangle, color: 'orange' },
    { label: 'Active Customers', value: '1,247', icon: Users, color: 'purple' },
    { label: 'Holds/Disputes', value: 8, icon: Ban, color: 'red' }
  ];

  // Mock data - Wallet Transactions
  const walletTransactions = [
    {
      id: 'WC-2026-0234',
      date: '2026-02-24 14:35',
      customer: { name: 'Sarah Johnson', phone: '+971 50 123 4567' },
      walletType: 'Store Credit',
      reference: 'Goodwill',
      credit: 150,
      debit: 0,
      balance: 150,
      expiryDate: '2026-08-24',
      status: 'Active',
      issuedBy: 'Manager - John Smith',
      outlet: 'Downtown',
      notes: 'Service recovery for delayed order'
    },
    {
      id: 'WC-2026-0233',
      date: '2026-02-24 12:20',
      customer: { name: 'Ahmed Ali', phone: '+971 55 987 6543' },
      walletType: 'Refund Credit',
      reference: 'RET-2026-0089',
      credit: 85.50,
      debit: 0,
      balance: 85.50,
      expiryDate: '2027-02-24',
      status: 'Active',
      issuedBy: 'System - Auto',
      outlet: 'Marina',
      notes: 'Item return - Food allergy'
    },
    {
      id: 'WC-2026-0232',
      date: '2026-02-23 18:45',
      customer: { name: 'Maria Garcia', phone: '+971 52 345 6789' },
      walletType: 'Promotional',
      reference: 'CAMP-VALENTINE',
      credit: 50,
      debit: 0,
      balance: 50,
      expiryDate: '2026-03-15',
      status: 'Active',
      issuedBy: 'Campaign - Auto',
      outlet: 'All Outlets',
      notes: "Valentine's Day promotion"
    },
    {
      id: 'WC-2026-0231',
      date: '2026-02-23 15:30',
      customer: { name: 'James Wilson', phone: '+971 56 789 0123' },
      walletType: 'Store Credit',
      reference: 'Goodwill',
      credit: 0,
      debit: 120,
      balance: 30,
      expiryDate: '2026-06-15',
      status: 'Active',
      issuedBy: 'Cashier - Emma Brown',
      outlet: 'Downtown',
      notes: 'Redemption - Order #7823'
    },
    {
      id: 'WC-2026-0230',
      date: '2026-02-23 11:15',
      customer: { name: 'Fatima Hassan', phone: '+971 54 234 5678' },
      walletType: 'Deposit',
      reference: 'DEP-CAT-0045',
      credit: 500,
      debit: 0,
      balance: 500,
      expiryDate: 'No expiry',
      status: 'Active',
      issuedBy: 'Manager - John Smith',
      outlet: 'Catering',
      notes: 'Advance for corporate event on 2026-03-10'
    },
    {
      id: 'WC-2026-0229',
      date: '2026-02-22 16:50',
      customer: { name: 'Michael Chen', phone: '+971 50 876 5432' },
      walletType: 'Promotional',
      reference: 'CAMP-LOYALTY',
      credit: 25,
      debit: 25,
      balance: 0,
      expiryDate: '2026-02-28',
      status: 'Expired',
      issuedBy: 'Campaign - Auto',
      outlet: 'All Outlets',
      notes: 'Tier upgrade bonus - Fully redeemed'
    }
  ];

  // Mock customers for dropdown
  const mockCustomers = [
    { id: '1', name: 'Sarah Johnson', phone: '+971 50 123 4567', email: 'sarah@email.com' },
    { id: '2', name: 'Ahmed Ali', phone: '+971 55 987 6543', email: 'ahmed@email.com' },
    { id: '3', name: 'Maria Garcia', phone: '+971 52 345 6789', email: 'maria@email.com' },
    { id: '4', name: 'James Wilson', phone: '+971 56 789 0123', email: 'james@email.com' }
  ];

  // Filter transactions
  const filteredTransactions = walletTransactions.filter(tx => {
    const matchesSearch = !searchQuery || 
      tx.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.customer.phone.includes(searchQuery) ||
      tx.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = selectedWalletType === 'all' || 
      tx.walletType.toLowerCase().includes(selectedWalletType);
    
    const matchesStatus = selectedStatus === 'all' || 
      tx.status.toLowerCase() === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Get wallet type badge color
  const getWalletTypeBadge = (type: string) => {
    const badges: Record<string, { bg: string; text: string }> = {
      'Store Credit': { bg: 'bg-rose-100', text: 'text-rose-700' },
      'Refund Credit': { bg: 'bg-blue-100', text: 'text-blue-700' },
      'Promotional': { bg: 'bg-purple-100', text: 'text-purple-700' },
      'Deposit': { bg: 'bg-green-100', text: 'text-green-700' },
      'Gift Card': { bg: 'bg-amber-100', text: 'text-amber-700' }
    };
    return badges[type] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // Get status badge
  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string }> = {
      'Active': { bg: 'bg-green-100', text: 'text-green-700' },
      'Expired': { bg: 'bg-gray-100', text: 'text-gray-700' },
      'Voided': { bg: 'bg-red-100', text: 'text-red-700' }
    };
    return badges[status] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // WALLET CREDIT HOME SCREEN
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
                <h1 className="text-xl font-bold text-black">Wallet Credit</h1>
                <p className="text-xs text-gray-600">Store credit & refunds management</p>
              </div>
            </div>

            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              {/* Search */}
              <div className="relative max-sm:w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search customer, phone, ref..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-80 pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>
              
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Upload className="w-4 h-4 inline mr-1" />
                Import
              </button>
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Download className="w-4 h-4 inline mr-1" />
                Export
              </button>
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Settings className="w-4 h-4 inline mr-1" />
                Settings
              </button>
              <button
                onClick={() => setView('issue')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                Issue Credit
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

                {/* Outlet Scope */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>All Outlets</option>
                  <option>Downtown</option>
                  <option>Marina</option>
                  <option>Mall of Emirates</option>
                </select>

                {/* Wallet Type */}
                <select
                  value={selectedWalletType}
                  onChange={(e) => setSelectedWalletType(e.target.value as any)}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                >
                  <option value="all">All Types</option>
                  <option value="store">Store Credit</option>
                  <option value="refund">Refund Credit</option>
                  <option value="deposit">Deposit</option>
                  <option value="promo">Promotional</option>
                  <option value="gift">Gift Card</option>
                </select>

                {/* Status */}
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as any)}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="expired">Expired</option>
                  <option value="voided">Voided</option>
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
                  <option>John Smith</option>
                  <option>Emma Brown</option>
                  <option>System - Auto</option>
                  <option>Campaign - Auto</option>
                </select>

                {/* Channel */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Channel: All</option>
                  <option>POS</option>
                  <option>Online</option>
                  <option>Manual</option>
                </select>

                {/* Amount Range */}
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <input
                    type="number"
                    placeholder="Min"
                    className="w-24 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                  />
                  <span className="text-sm text-gray-500">to</span>
                  <input
                    type="number"
                    placeholder="Max"
                    className="w-24 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                  />
                </div>

                <button className="ml-auto px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <RefreshCw className="w-4 h-4 inline mr-1" />
                  Reset
                </button>
              </div>
            </div>

            {/* Wallet Ledger Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px]">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Wallet Type
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Reference
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Credit
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Debit
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Balance
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Expiry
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
                    {filteredTransactions.map((tx) => {
                      const typeBadge = getWalletTypeBadge(tx.walletType);
                      const statusBadge = getStatusBadge(tx.status);
                      
                      return (
                        <tr
                          key={tx.id}
                          className="hover:bg-gray-50 cursor-pointer transition-colors"
                          onClick={() => {
                            setSelectedTransaction(tx);
                            setShowDrawer(true);
                          }}
                        >
                          <td className="px-4 py-3 text-sm text-gray-700">
                            {tx.date}
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm font-semibold text-black">{tx.customer.name}</div>
                            <div className="text-xs text-gray-500">{tx.customer.phone}</div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`whitespace-nowrap px-2 py-1 ${typeBadge.bg} ${typeBadge.text} text-xs font-bold rounded-full`}>
                              {tx.walletType}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700">
                            {tx.reference}
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-semibold text-green-600">
                            {tx.credit > 0 ? `+AED ${tx.credit.toFixed(2)}` : '-'}
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-semibold text-red-600">
                            {tx.debit > 0 ? `-AED ${tx.debit.toFixed(2)}` : '-'}
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-bold text-black">
                            AED {tx.balance.toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700">
                            {tx.expiryDate}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`whitespace-nowrap px-2 py-1 ${statusBadge.bg} ${statusBadge.text} text-xs font-bold rounded-full`}>
                              {tx.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // View customer action
                                }}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                              >
                                <Eye className="w-4 h-4 text-gray-600" />
                              </button>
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
                  Showing <span className="font-bold text-black">{filteredTransactions.length}</span> of{' '}
                  <span className="font-bold text-black">{walletTransactions.length}</span> transactions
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

        {/* Right Drawer - Transaction Details */}
        {showDrawer && selectedTransaction && (
          <div className="fixed inset-0 bg-black/50 z-40 flex justify-end">
            <div className="w-[480px] bg-white shadow-2xl overflow-y-auto max-w-full">
              {/* Drawer Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 z-10">
                <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                  <h2 className="text-xl font-bold text-black min-w-0">Transaction Details</h2>
                  <button
                    onClick={() => setShowDrawer(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-500">{selectedTransaction.id}</span>
                  <span className={`whitespace-nowrap px-2 py-1 ${getStatusBadge(selectedTransaction.status).bg} ${getStatusBadge(selectedTransaction.status).text} text-xs font-bold rounded-full`}>
                    {selectedTransaction.status}
                  </span>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="p-4 sm:p-6 space-y-6">
                {/* Customer Info */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs font-bold text-gray-500 uppercase mb-3">Customer</div>
                  <div className="space-y-2">
                    <div className="text-base font-bold text-black">{selectedTransaction.customer.name}</div>
                    <div className="text-sm text-gray-700">{selectedTransaction.customer.phone}</div>
                    <button className="text-sm font-semibold text-[#F43F5E] hover:underline">
                      View Customer Profile →
                    </button>
                  </div>
                </div>

                {/* Transaction Info */}
                <div className="space-y-4">
                  <div className="text-xs font-bold text-gray-500 uppercase">Transaction Info</div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Date & Time</div>
                      <div className="text-sm font-semibold text-black">{selectedTransaction.date}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Wallet Type</div>
                      <span className={`whitespace-nowrap px-2 py-1 ${getWalletTypeBadge(selectedTransaction.walletType).bg} ${getWalletTypeBadge(selectedTransaction.walletType).text} text-xs font-bold rounded-full`}>
                        {selectedTransaction.walletType}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Reference</div>
                      <div className="text-sm font-semibold text-black">{selectedTransaction.reference}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Outlet</div>
                      <div className="text-sm font-semibold text-black">{selectedTransaction.outlet}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Issued By</div>
                      <div className="text-sm font-semibold text-black">{selectedTransaction.issuedBy}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Expiry Date</div>
                      <div className="text-sm font-semibold text-black">{selectedTransaction.expiryDate}</div>
                    </div>
                  </div>
                </div>

                {/* Amount Breakdown */}
                <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-lg p-4">
                  <div className="text-xs font-bold text-gray-500 uppercase mb-3">Amount</div>
                  <div className="space-y-2">
                    {selectedTransaction.credit > 0 && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Credit Issued</span>
                        <span className="text-lg font-bold text-green-600">+AED {selectedTransaction.credit.toFixed(2)}</span>
                      </div>
                    )}
                    {selectedTransaction.debit > 0 && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Amount Redeemed</span>
                        <span className="text-lg font-bold text-red-600">-AED {selectedTransaction.debit.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
                      <span className="text-sm font-bold text-gray-700">Current Balance</span>
                      <span className="text-xl font-bold text-black">AED {selectedTransaction.balance.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                {selectedTransaction.notes && (
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Notes</div>
                    <div className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                      {selectedTransaction.notes}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200 max-sm:flex-wrap">
                  <button className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                    <Receipt className="w-4 h-4 inline mr-1" />
                    View Receipt
                  </button>
                  {selectedTransaction.status === 'Active' && (
                    <button className="flex-1 px-4 py-2.5 text-sm font-bold text-red-600 border-2 border-red-200 rounded-lg hover:bg-red-50 whitespace-nowrap">
                      <XCircle className="w-4 h-4 inline mr-1" />
                      Void Credit
                    </button>
                  )}
                </div>

                {/* Audit Log */}
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase mb-3">Audit Log</div>
                  <div className="space-y-2">
                    <div className="flex items-start gap-3 text-xs">
                      <div className="p-1.5 bg-green-100 rounded">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-black">Credit Issued</div>
                        <div className="text-gray-600">{selectedTransaction.date} • {selectedTransaction.issuedBy}</div>
                      </div>
                    </div>
                    {selectedTransaction.debit > 0 && (
                      <div className="flex items-start gap-3 text-xs">
                        <div className="p-1.5 bg-blue-100 rounded">
                          <DollarSign className="w-3 h-3 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-black">Partial Redemption</div>
                          <div className="text-gray-600">AED {selectedTransaction.debit} redeemed</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ISSUE CREDIT SCREEN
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
              <h1 className="text-xl font-bold text-black">Issue Wallet Credit</h1>
              <p className="text-xs text-gray-600">Create new wallet credit entry</p>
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
              <Check className="w-4 h-4 inline mr-1" />
              Issue Credit
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 w-full overflow-y-auto">
        {/* Credit Meta Strip */}
        <div className="bg-white border-b border-gray-200 p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Customer Selector */}
            <div className="lg:col-span-4">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Customer <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedCustomer?.id || ''}
                onChange={(e) => {
                  const customer = mockCustomers.find(c => c.id === e.target.value);
                  setSelectedCustomer(customer || null);
                }}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              >
                <option value="">Select customer</option>
                {mockCustomers.map(customer => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name} - {customer.phone}
                  </option>
                ))}
              </select>
            </div>

            {/* Wallet Type */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Wallet Type <span className="text-red-500">*</span>
              </label>
              <select
                value={walletType}
                onChange={(e) => setWalletType(e.target.value as any)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              >
                <option value="store">Store Credit</option>
                <option value="refund">Refund Credit</option>
                <option value="deposit">Deposit</option>
                <option value="promo">Promotional</option>
              </select>
            </div>

            {/* Amount */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Amount (AED) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value))}
                placeholder="0.00"
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
            </div>

            {/* Expiry */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Expiry
              </label>
              <select
                value={expiryType}
                onChange={(e) => setExpiryType(e.target.value as any)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              >
                <option value="none">No expiry</option>
                <option value="date">Set date</option>
              </select>
            </div>

            {/* Outlet Scope */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Outlet Scope
              </label>
              <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>All Outlets</option>
                <option>Downtown</option>
                <option>Marina</option>
                <option>Mall of Emirates</option>
              </select>
            </div>
          </div>

          {/* Expiry Date (conditional) */}
          {expiryType === 'date' && (
            <div className="mt-4">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Expiry Date
              </label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full sm:w-64 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
            </div>
          )}
        </div>

        {/* Details Split */}
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* LEFT PANEL - Reason & Source */}
            <div className="xl:col-span-8 space-y-6">
              {/* Reason & Source Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-5">
                  <FileText className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Reason & Source</h3>
                </div>

                <div className="space-y-4">
                  {/* Reason */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Reason <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={reason}
                      onChange={(e) => setReason(e.target.value as any)}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    >
                      <option value="goodwill">Goodwill / Service Recovery</option>
                      <option value="complaint">Complaint Resolution</option>
                      <option value="refund">Refund / Return</option>
                      <option value="deposit">Advance / Deposit</option>
                      <option value="marketing">Marketing / Promotion</option>
                    </select>
                  </div>

                  {/* Source Link */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Source Link (Optional)
                    </label>
                    <div className="flex gap-2 max-2xl:flex-wrap">
                      <select className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] min-w-0">
                        <option value="">None</option>
                        <option>Invoice</option>
                        <option>Return</option>
                        <option>Campaign</option>
                        <option>Ticket</option>
                      </select>
                      <input
                        type="text"
                        placeholder="Reference number"
                        className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] max-sm:basis-full min-w-0"
                      />
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Notes <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Provide detailed notes for this credit issuance..."
                      rows={4}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] resize-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Required for goodwill and refund override credits
                    </p>
                  </div>

                  {/* Attachments */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Attachments (Optional)
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center hover:border-rose-300 transition-colors">
                      <Paperclip className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-1">Drop files here or click to browse</p>
                      <p className="text-xs text-gray-500">Support: PDF, JPG, PNG (max 5MB)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL - Controls */}
            <div className="xl:col-span-4 space-y-6">
              {/* Controls Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-5">
                  <Settings className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Controls</h3>
                </div>

                <div className="space-y-4">
                  {/* Approval Required */}
                  <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Lock className="w-4 h-4 text-amber-600" />
                      <span className="text-sm font-bold text-amber-900">Approval Required</span>
                    </div>
                    <p className="text-xs text-amber-700">
                      Credits above AED 100 require manager approval
                    </p>
                  </div>

                  {/* Max Redeem Per Bill */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Max Redeem Per Bill
                    </label>
                    <div className="flex gap-2 max-2xl:flex-wrap">
                      <input
                        type="number"
                        placeholder="100"
                        className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] max-sm:basis-full min-w-0"
                      />
                      <select className="w-24 px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                        <option>%</option>
                        <option>AED</option>
                      </select>
                    </div>
                  </div>

                  {/* Stackable with Coupons */}
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Stackable with coupons</div>
                      <div className="text-xs text-gray-600">Can be used with other offers</div>
                    </div>
                  </label>

                  {/* Allowed Channels */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Allowed Channels
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">POS / Dine-in</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Online Ordering</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Delivery</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Issue Confirmation Summary */}
              <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-xl border-2 border-rose-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Summary</h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Customer</span>
                    <span className="font-semibold text-black">
                      {selectedCustomer?.name || 'Not selected'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Type</span>
                    <span className="font-semibold text-black capitalize">{walletType}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Amount</span>
                    <span className="font-semibold text-black">AED {amount.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Expiry</span>
                    <span className="font-semibold text-black">
                      {expiryType === 'none' ? 'No expiry' : expiryDate || 'Not set'}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-700">Credit to Issue</span>
                    <span className="text-xl font-bold text-rose-600">AED {amount.toFixed(2)}</span>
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
