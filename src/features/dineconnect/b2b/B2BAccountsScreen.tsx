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
  FileDown, FileSpreadsheet, Maximize2, Minimize2, PhoneCall,
  BadgeDollarSign, Briefcase, Factory, Hotel, GraduationCap,
  PartyPopper, Home, FileCheck, Landmark, BanknoteIcon
} from 'lucide-react';

interface B2BAccountsScreenProps {
  onBack: () => void;
}

export function B2BAccountsScreen({ onBack }: B2BAccountsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAccount, setSelectedAccount] = useState<any | null>(null);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);
  const [showAccountProfile, setShowAccountProfile] = useState(false);
  const [profileTab, setProfileTab] = useState<'overview' | 'contacts' | 'contract' | 'orders' | 'statements' | 'collections' | 'disputes' | 'audit'>('overview');

  // Mock data - KPIs
  const kpiData = [
    { label: 'Total Accounts', value: '87', trend: '+5', icon: Building2, color: 'blue' },
    { label: 'Active Contracts', value: '72', trend: '+3', icon: FileCheck, color: 'green' },
    { label: 'Total AR Outstanding', value: 'AED 542K', trend: '+12K', icon: BadgeDollarSign, color: 'purple' },
    { label: 'Overdue AR', value: 'AED 89K', trend: '-5K', icon: AlertTriangle, color: 'red' },
    { label: 'On Credit Hold', value: '4', trend: '-1', icon: Lock, color: 'orange' },
    { label: 'Follow-ups Due Today', value: '12', trend: '+2', icon: PhoneCall, color: 'rose' }
  ];

  // Mock data - B2B Accounts
  const accounts = [
    {
      id: 'B2B-2026-0089',
      name: 'Jumeirah Hotels Group',
      trn: 'TRN-100067890123',
      industry: 'Hotel',
      industryIcon: Hotel,
      primaryContact: 'Sarah Ahmed',
      contactPhone: '+971 50 123 4567',
      creditLimit: 'AED 500,000',
      creditLimitValue: 500000,
      outstanding: 'AED 142,450',
      outstandingValue: 142450,
      overdue: 'AED 28,500',
      overdueValue: 28500,
      terms: 'Net 30',
      termsValue: 30,
      status: 'active',
      nextFollowUp: '2026-02-27',
      nextFollowUpDate: 'Tomorrow',
      lastOrder: '2026-02-25',
      contractExpiry: '2026-08-15',
      outlets: ['Downtown', 'Marina'],
      poRequired: true,
      accountHealth: 82
    },
    {
      id: 'B2B-2026-0078',
      name: 'Emirates Corporate Office',
      trn: 'TRN-100067890456',
      industry: 'Office',
      industryIcon: Briefcase,
      primaryContact: 'Mohammed Hassan',
      contactPhone: '+971 55 234 5678',
      creditLimit: 'AED 250,000',
      creditLimitValue: 250000,
      outstanding: 'AED 87,200',
      outstandingValue: 87200,
      overdue: 'AED 0',
      overdueValue: 0,
      terms: 'Net 15',
      termsValue: 15,
      status: 'active',
      nextFollowUp: '2026-03-01',
      nextFollowUpDate: 'Mar 1',
      lastOrder: '2026-02-26',
      contractExpiry: '2026-12-31',
      outlets: ['All'],
      poRequired: true,
      accountHealth: 95
    },
    {
      id: 'B2B-2026-0067',
      name: 'Dubai Events & Catering LLC',
      trn: 'TRN-100067890789',
      industry: 'Event',
      industryIcon: PartyPopper,
      primaryContact: 'Fatima Ali',
      contactPhone: '+971 52 345 6789',
      creditLimit: 'AED 150,000',
      creditLimitValue: 150000,
      outstanding: 'AED 124,800',
      outstandingValue: 124800,
      overdue: 'AED 45,200',
      overdueValue: 45200,
      terms: 'Net 30',
      termsValue: 30,
      status: 'hold',
      nextFollowUp: '2026-02-26',
      nextFollowUpDate: 'Today',
      lastOrder: '2026-02-18',
      contractExpiry: '2026-06-30',
      outlets: ['Downtown'],
      poRequired: false,
      accountHealth: 48
    },
    {
      id: 'B2B-2026-0056',
      name: 'International School Dubai',
      trn: 'TRN-100067891012',
      industry: 'School',
      industryIcon: GraduationCap,
      primaryContact: 'John Williams',
      contactPhone: '+971 50 456 7890',
      creditLimit: 'AED 100,000',
      creditLimitValue: 100000,
      outstanding: 'AED 45,600',
      outstandingValue: 45600,
      overdue: 'AED 8,900',
      overdueValue: 8900,
      terms: 'Net 7',
      termsValue: 7,
      status: 'active',
      nextFollowUp: '2026-02-28',
      nextFollowUpDate: 'Feb 28',
      lastOrder: '2026-02-25',
      contractExpiry: '2026-09-30',
      outlets: ['All'],
      poRequired: true,
      accountHealth: 78
    },
    {
      id: 'B2B-2026-0045',
      name: 'Palm Tower Residences',
      trn: 'TRN-100067891345',
      industry: 'Office',
      industryIcon: Building2,
      primaryContact: 'Ahmed Khan',
      contactPhone: '+971 55 567 8901',
      creditLimit: 'AED 80,000',
      creditLimitValue: 80000,
      outstanding: 'AED 32,400',
      outstandingValue: 32400,
      overdue: 'AED 6,700',
      overdueValue: 6700,
      terms: 'Net 30',
      termsValue: 30,
      status: 'active',
      nextFollowUp: '2026-03-05',
      nextFollowUpDate: 'Mar 5',
      lastOrder: '2026-02-24',
      contractExpiry: '2026-11-15',
      outlets: ['Marina'],
      poRequired: false,
      accountHealth: 85
    }
  ];

  // Filter accounts
  const filteredAccounts = accounts.filter(account => {
    const matchesSearch = !searchQuery || 
      account.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      account.trn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      account.primaryContact.toLowerCase().includes(searchQuery.toLowerCase()) ||
      account.contactPhone.includes(searchQuery);
    
    return matchesSearch;
  });

  // Get status badge
  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon: any }> = {
      'active': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
      'hold': { bg: 'bg-red-100', text: 'text-red-700', icon: Lock },
      'inactive': { bg: 'bg-gray-100', text: 'text-gray-700', icon: Pause }
    };
    return badges[status] || { bg: 'bg-gray-100', text: 'text-gray-700', icon: Info };
  };

  // Get account health color
  const getHealthColor = (health: number) => {
    if (health >= 80) return 'text-green-600';
    if (health >= 60) return 'text-amber-600';
    return 'text-red-600';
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
              <h1 className="text-xl font-bold text-black">B2B Accounts</h1>
              <p className="text-xs text-gray-600">Corporate clients & catering contracts</p>
            </div>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Search */}
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search company, TRN, contact..."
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
              <Bookmark className="w-4 h-4 inline mr-1" />
              Saved Views
            </button>
            <button className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap">
              <Plus className="w-4 h-4 inline mr-1" />
              New Account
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
                  <div className={`text-xs font-bold ${
                    kpi.trend.startsWith('+') && kpi.label.includes('Outstanding') ? 'text-red-600' :
                    kpi.trend.startsWith('+') && kpi.label.includes('Hold') ? 'text-red-600' :
                    kpi.trend.startsWith('+') ? 'text-green-600' : 
                    kpi.trend.startsWith('-') && kpi.label.includes('Overdue') ? 'text-green-600' :
                    kpi.trend.startsWith('-') && kpi.label.includes('Hold') ? 'text-green-600' :
                    'text-red-600'
                  }`}>
                    {kpi.trend}
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-black mb-1">{kpi.value}</div>
                <div className="text-xs text-gray-600">{kpi.label}</div>
              </div>
            ))}
          </div>

          {/* Filters Bar */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-bold text-gray-700">Filters:</span>
              </div>

              {/* Outlet/Region */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Outlet: All</option>
                <option>Downtown</option>
                <option>Marina</option>
                <option>Mall of Emirates</option>
                <option>JBR</option>
              </select>

              {/* Status */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Status: All</option>
                <option>Active</option>
                <option>On Hold</option>
                <option>Inactive</option>
              </select>

              {/* Credit Hold */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Credit Hold: All</option>
                <option>Yes</option>
                <option>No</option>
              </select>

              {/* Payment Terms */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Terms: All</option>
                <option>Net 7</option>
                <option>Net 15</option>
                <option>Net 30</option>
                <option>Net 60</option>
              </select>

              {/* Contract Expiry */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Contract Expiry: All</option>
                <option>Within 30 days</option>
                <option>Within 60 days</option>
                <option>Within 90 days</option>
              </select>

              {/* Outstanding */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Outstanding: All</option>
                <option>&gt; AED 50K</option>
                <option>&gt; AED 100K</option>
                <option>&gt; AED 200K</option>
              </select>

              {/* Industry */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Industry: All</option>
                <option>Office</option>
                <option>Hotel</option>
                <option>Event</option>
                <option>School</option>
              </select>

              <button className="ml-auto px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <RefreshCw className="w-4 h-4 inline mr-1" />
                Reset
              </button>
            </div>
          </div>

          {/* Accounts Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1200px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">
                      <input type="checkbox" className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]" />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Account Name</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">TRN</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Primary Contact</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-gray-600 uppercase">Credit Limit</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-gray-600 uppercase">Outstanding</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-gray-600 uppercase">Overdue</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Terms</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Next Follow-up</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Health</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredAccounts.map((account) => {
                    const statusBadge = getStatusBadge(account.status);
                    const StatusIcon = statusBadge.icon;
                    const IndustryIcon = account.industryIcon;
                    const utilizationPercent = (account.outstandingValue / account.creditLimitValue) * 100;

                    return (
                      <tr
                        key={account.id}
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => {
                          setSelectedAccount(account);
                          setShowAccountProfile(true);
                        }}
                      >
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            onClick={(e) => e.stopPropagation()}
                            className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <IndustryIcon className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-black">{account.name}</div>
                              <div className="text-xs text-gray-500">{account.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm font-mono text-gray-700">{account.trn}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-sm font-semibold text-black">{account.primaryContact}</div>
                          <div className="text-xs text-gray-500">{account.contactPhone}</div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="text-sm font-bold text-black">{account.creditLimit}</div>
                          <div className="text-xs text-gray-500">{utilizationPercent.toFixed(0)}% used</div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className={`text-sm font-bold ${
                            account.outstandingValue > 0 ? 'text-purple-600' : 'text-gray-400'
                          }`}>
                            {account.outstanding}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className={`text-sm font-bold ${
                            account.overdueValue > 0 ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {account.overdueValue > 0 ? account.overdue : '—'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="inline-flex px-2 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded whitespace-nowrap">
                            {account.terms}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${statusBadge.bg} ${statusBadge.text} text-xs font-bold rounded-full`}>
                            <StatusIcon className="w-3 h-3" />
                            {account.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-sm text-gray-700">{account.nextFollowUpDate}</div>
                          <div className="text-xs text-gray-500">{account.nextFollowUp}</div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex flex-col items-center">
                            <span className={`text-lg font-bold ${getHealthColor(account.accountHealth)}`}>
                              {account.accountHealth}
                            </span>
                            <div className="w-12 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  account.accountHealth >= 80 ? 'bg-green-500' :
                                  account.accountHealth >= 60 ? 'bg-amber-500' :
                                  'bg-red-500'
                                }`}
                                style={{ width: `${account.accountHealth}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedAccount(account);
                                setShowAccountProfile(true);
                              }}
                              className="p-1.5 hover:bg-gray-100 rounded-lg"
                              title="View profile"
                            >
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                            <button
                              onClick={(e) => e.stopPropagation()}
                              className="p-1.5 hover:bg-gray-100 rounded-lg"
                              title="Generate statement"
                            >
                              <FileText className="w-4 h-4 text-blue-600" />
                            </button>
                            <button
                              onClick={(e) => e.stopPropagation()}
                              className="p-1.5 hover:bg-gray-100 rounded-lg"
                              title="Create invoice"
                            >
                              <Receipt className="w-4 h-4 text-green-600" />
                            </button>
                            <button
                              onClick={(e) => e.stopPropagation()}
                              className="p-1.5 hover:bg-gray-100 rounded-lg"
                              title="Log follow-up"
                            >
                              <PhoneCall className="w-4 h-4 text-rose-600" />
                            </button>
                            <button
                              onClick={(e) => e.stopPropagation()}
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
            <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing <span className="font-bold text-black">{filteredAccounts.length}</span> of{' '}
                <span className="font-bold text-black">{accounts.length}</span> accounts
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Account Profile View (Full Screen) */}
      {showAccountProfile && selectedAccount && (
        <div className="fixed inset-0 bg-gray-50 z-40 overflow-y-auto">
          {/* Profile Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 z-10 shadow-sm">
            <div className="px-4 sm:px-6 py-4 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div className="flex items-center gap-4 max-2xl:flex-wrap">
                <button
                  onClick={() => setShowAccountProfile(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <div>
                  <h1 className="text-xl font-bold text-black">{selectedAccount.name}</h1>
                  <p className="text-sm text-gray-600">B2B Account Profile • {selectedAccount.id}</p>
                </div>
                {(() => {
                  const badge = getStatusBadge(selectedAccount.status);
                  const Icon = badge.icon;
                  return (
                    <span className={`inline-flex items-center gap-1 px-3 py-1.5 ${badge.bg} ${badge.text} text-sm font-bold rounded-full`}>
                      <Icon className="w-4 h-4" />
                      {selectedAccount.status}
                    </span>
                  );
                })()}
              </div>

              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <Save className="w-4 h-4 inline mr-1" />
                  Save
                </button>
                <button className="px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                  <Receipt className="w-4 h-4 inline mr-1" />
                  Create Invoice
                </button>
                <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <PhoneCall className="w-4 h-4 inline mr-1" />
                  Log Activity
                </button>
                <div className="relative group">
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <MoreVertical className="w-5 h-5 text-gray-600" />
                  </button>
                  <div className="hidden group-hover:block absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-10">
                    <button className="w-full px-4 py-2 text-left text-sm font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                      <Lock className="w-4 h-4 text-red-600" />
                      Credit Hold
                    </button>
                    <button className="w-full px-4 py-2 text-left text-sm font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                      <Edit className="w-4 h-4 text-blue-600" />
                      Edit Account
                    </button>
                    <button className="w-full px-4 py-2 text-left text-sm font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                      <Archive className="w-4 h-4 text-gray-600" />
                      Archive
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              {/* Header Cards Row */}
              <div className="xl:col-span-6 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                <h3 className="text-lg font-bold text-black mb-4">Account Summary</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Company Name</span>
                    <span className="text-sm font-bold text-black">{selectedAccount.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">TRN</span>
                    <span className="text-sm font-mono text-black">{selectedAccount.trn}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Industry</span>
                    <span className="text-sm font-semibold text-black">{selectedAccount.industry}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Service Areas</span>
                    <span className="text-sm font-semibold text-black">{selectedAccount.outlets.join(', ')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Contract Expiry</span>
                    <span className="text-sm font-bold text-orange-600">{selectedAccount.contractExpiry}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">PO Required</span>
                    <span className={`text-sm font-bold ${selectedAccount.poRequired ? 'text-amber-600' : 'text-gray-400'}`}>
                      {selectedAccount.poRequired ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="xl:col-span-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border-2 border-purple-200 p-4 sm:p-6">
                <h3 className="text-lg font-bold text-black mb-4">AR Snapshot</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Outstanding</div>
                    <div className="text-xl sm:text-2xl font-bold text-purple-600">{selectedAccount.outstanding}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Overdue</div>
                    <div className="text-xl font-bold text-red-600">{selectedAccount.overdue}</div>
                  </div>
                  <div className="pt-2 border-t border-purple-300">
                    <div className="text-xs text-gray-600 mb-1">Aging Bucket</div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-purple-200 rounded-full overflow-hidden min-w-0">
                        <div className="h-full bg-red-500 rounded-full" style={{ width: '65%' }} />
                      </div>
                      <span className="text-xs font-bold text-gray-700">30+ days</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="xl:col-span-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200 p-4 sm:p-6">
                <h3 className="text-lg font-bold text-black mb-4">Credit Controls</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Credit Limit</div>
                    <div className="text-xl sm:text-2xl font-bold text-black">{selectedAccount.creditLimit}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Payment Terms</div>
                    <div className="text-xl font-bold text-blue-600">{selectedAccount.terms}</div>
                  </div>
                  <div className="pt-2 border-t border-blue-300">
                    <div className="text-xs text-gray-600 mb-1">Utilization</div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-blue-200 rounded-full overflow-hidden min-w-0">
                        <div 
                          className="h-full bg-blue-600 rounded-full" 
                          style={{ width: `${(selectedAccount.outstandingValue / selectedAccount.creditLimitValue) * 100}%` }} 
                        />
                      </div>
                      <span className="text-xs font-bold text-gray-700">
                        {((selectedAccount.outstandingValue / selectedAccount.creditLimitValue) * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Content Area */}
              <div className="xl:col-span-9">
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  {/* Tabs */}
                  <div className="border-b border-gray-200">
                    <div className="flex items-center px-4 sm:px-6 overflow-x-auto">
                      {[
                        { id: 'overview', label: 'Overview', icon: Info },
                        { id: 'contacts', label: 'Contacts', icon: Users },
                        { id: 'contract', label: 'Contract & Terms', icon: FileCheck },
                        { id: 'orders', label: 'Orders & Invoices', icon: Receipt },
                        { id: 'statements', label: 'Statements & Aging', icon: BarChart3 },
                        { id: 'collections', label: 'Collections', icon: PhoneCall },
                        { id: 'disputes', label: 'Disputes & Tickets', icon: AlertTriangle },
                        { id: 'audit', label: 'Audit', icon: History }
                      ].map((tab) => {
                        const Icon = tab.icon;
                        return (
                          <button
                            key={tab.id}
                            onClick={() => setProfileTab(tab.id as any)}
                            className={`flex-shrink-0 flex items-center gap-2 px-4 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
                              profileTab === tab.id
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
                  <div className="p-4 sm:p-6 min-h-[500px]">
                    {/* Overview Tab */}
                    {profileTab === 'overview' && (
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-sm font-bold text-gray-700 mb-3">Account Notes</h4>
                          <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-200">
                            <p className="text-sm text-gray-800">
                              Premium corporate client with consistent monthly orders. Requires advance notice for large events (500+ pax). 
                              Preferred delivery window: 11:00 AM - 12:00 PM. Contact procurement team 24h before delivery.
                            </p>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-gray-700 mb-3">Industry Tags</h4>
                          <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1.5 bg-blue-100 text-blue-700 text-sm font-bold rounded-lg">
                              {selectedAccount.industry}
                            </span>
                            <span className="px-3 py-1.5 bg-purple-100 text-purple-700 text-sm font-bold rounded-lg">
                              Corporate Catering
                            </span>
                            <span className="px-3 py-1.5 bg-green-100 text-green-700 text-sm font-bold rounded-lg">
                              VIP Client
                            </span>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-gray-700 mb-3">Service Preferences</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                              <div className="text-xs text-gray-600 mb-1">Delivery Windows</div>
                              <div className="text-sm font-bold text-black">Mon-Fri: 11:00 AM - 12:00 PM</div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                              <div className="text-xs text-gray-600 mb-1">PO Requirement</div>
                              <div className="text-sm font-bold text-amber-600">
                                {selectedAccount.poRequired ? 'Required for all orders' : 'Not required'}
                              </div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                              <div className="text-xs text-gray-600 mb-1">Minimum Order Value</div>
                              <div className="text-sm font-bold text-black">AED 1,500</div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                              <div className="text-xs text-gray-600 mb-1">Advance Notice</div>
                              <div className="text-sm font-bold text-black">24 hours</div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-gray-700 mb-3">Delivery Locations</h4>
                          <div className="space-y-2">
                            {[
                              { name: 'Main Office - Downtown', address: 'Emirates Towers, Sheikh Zayed Road, Dubai', isDefault: true },
                              { name: 'Branch Office - Marina', address: 'Marina Mall, Dubai Marina, Dubai', isDefault: false }
                            ].map((location, idx) => (
                              <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <MapPin className="w-5 h-5 text-gray-500" />
                                  <div>
                                    <div className="text-sm font-bold text-black">{location.name}</div>
                                    <div className="text-xs text-gray-600">{location.address}</div>
                                  </div>
                                </div>
                                {location.isDefault && (
                                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded whitespace-nowrap">
                                    Default
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Contacts Tab */}
                    {profileTab === 'contacts' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-sm font-bold text-gray-700">Account Contacts</h4>
                          <button className="px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                            <Plus className="w-4 h-4 inline mr-1" />
                            Add Contact
                          </button>
                        </div>

                        {[
                          { 
                            name: 'Sarah Ahmed', 
                            role: 'Procurement Manager', 
                            email: 'sarah.ahmed@jumeirah.com', 
                            phone: '+971 50 123 4567',
                            isPrimary: true,
                            isBilling: true,
                            canApprove: true
                          },
                          { 
                            name: 'Mohammed Hassan', 
                            role: 'Accounts Payable', 
                            email: 'accounts@jumeirah.com', 
                            phone: '+971 55 234 5678',
                            isPrimary: false,
                            isBilling: true,
                            canApprove: false
                          },
                          { 
                            name: 'Fatima Ali', 
                            role: 'Operations Coordinator', 
                            email: 'operations@jumeirah.com', 
                            phone: '+971 52 345 6789',
                            isPrimary: false,
                            isBilling: false,
                            canApprove: false
                          }
                        ].map((contact, idx) => (
                          <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-3 gap-y-2">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                                  <User className="w-6 h-6 text-blue-700" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-black">{contact.name}</span>
                                    {contact.isPrimary && (
                                      <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-xs font-bold rounded whitespace-nowrap">
                                        Primary
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-xs text-gray-600">{contact.role}</div>
                                </div>
                              </div>
                              <button className="p-1.5 hover:bg-gray-200 rounded-lg flex-shrink-0">
                                <Edit className="w-4 h-4 text-gray-600" />
                              </button>
                            </div>
                            <div className="grid grid-cols-2 gap-3 text-xs">
                              <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-gray-500" />
                                <span className="text-gray-700">{contact.email}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-gray-500" />
                                <span className="text-gray-700">{contact.phone}</span>
                              </div>
                            </div>
                            <div className="flex gap-2 mt-3">
                              {contact.isBilling && (
                                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded whitespace-nowrap">
                                  Billing Contact
                                </span>
                              )}
                              {contact.canApprove && (
                                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded whitespace-nowrap">
                                  PO Approver
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Contract & Terms Tab */}
                    {profileTab === 'contract' && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-sm font-bold text-gray-700 mb-3">Payment Terms</h4>
                            <div className="space-y-3">
                              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <div className="text-xs text-gray-600 mb-1">Credit Terms</div>
                                <div className="text-lg font-bold text-black">{selectedAccount.terms}</div>
                              </div>
                              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <div className="text-xs text-gray-600 mb-1">Invoice Cycle</div>
                                <div className="text-lg font-bold text-black">Monthly (1st of month)</div>
                              </div>
                              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <div className="text-xs text-gray-600 mb-1">Credit Limit</div>
                                <div className="text-lg font-bold text-black">{selectedAccount.creditLimit}</div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="text-sm font-bold text-gray-700 mb-3">Pricing</h4>
                            <div className="space-y-3">
                              <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                                <div className="text-xs text-gray-600 mb-1">Assigned Price List</div>
                                <div className="text-sm font-bold text-black mb-2">Corporate Premium</div>
                                <button className="text-xs font-bold text-blue-600 hover:underline">
                                  View Price List Details →
                                </button>
                              </div>
                              <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                                <div className="text-xs text-gray-600 mb-1">Special Discount</div>
                                <div className="text-lg font-bold text-green-600">15% on bulk orders (500+ pax)</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-gray-700 mb-3">Contract Details</h4>
                          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="grid grid-cols-3 gap-4">
                              <div>
                                <div className="text-xs text-gray-600 mb-1">Start Date</div>
                                <div className="text-sm font-bold text-black">2025-08-15</div>
                              </div>
                              <div>
                                <div className="text-xs text-gray-600 mb-1">Expiry Date</div>
                                <div className="text-sm font-bold text-orange-600">{selectedAccount.contractExpiry}</div>
                              </div>
                              <div>
                                <div className="text-xs text-gray-600 mb-1">Auto Renewal</div>
                                <div className="text-sm font-bold text-green-600">Yes</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-gray-700 mb-3">Delivery Schedule Rules</h4>
                          <div className="p-4 bg-amber-50 rounded-lg border-2 border-amber-200">
                            <div className="space-y-2 text-sm">
                              <div className="flex items-start gap-2">
                                <Clock className="w-4 h-4 text-amber-600 mt-0.5" />
                                <span className="text-gray-800"><span className="font-bold">Mon-Fri:</span> 11:00 AM - 12:00 PM</span>
                              </div>
                              <div className="flex items-start gap-2">
                                <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5" />
                                <span className="text-gray-800"><span className="font-bold">Advance Notice:</span> Minimum 24 hours</span>
                              </div>
                              <div className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 text-amber-600 mt-0.5" />
                                <span className="text-gray-800"><span className="font-bold">Drop Location:</span> Loading Bay, Basement Level</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-gray-700 mb-3">Attached Documents</h4>
                          <div className="space-y-2">
                            {[
                              { name: 'Signed Service Agreement.pdf', size: '2.4 MB', date: '2025-08-15' },
                              { name: 'Trade License Copy.pdf', size: '1.2 MB', date: '2025-08-15' },
                              { name: 'PO Template.xlsx', size: '45 KB', date: '2025-08-20' }
                            ].map((doc, idx) => (
                              <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between hover:shadow-md transition-shadow gap-y-2">
                                <div className="flex items-center gap-3 min-w-0">
                                  <FileText className="w-5 h-5 text-blue-600" />
                                  <div>
                                    <div className="text-sm font-bold text-black">{doc.name}</div>
                                    <div className="text-xs text-gray-500">{doc.size} • Uploaded {doc.date}</div>
                                  </div>
                                </div>
                                <button className="p-1.5 hover:bg-gray-200 rounded-lg flex-shrink-0">
                                  <Download className="w-4 h-4 text-gray-600" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Orders & Invoices Tab */}
                    {profileTab === 'orders' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-gray-700">Recent Transactions</h4>
                          <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                            View All in BillPro →
                          </button>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[690px]">
                            <thead className="bg-gray-50 border-b border-gray-200">
                              <tr>
                                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Date</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Doc Type</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Reference</th>
                                <th className="px-4 py-3 text-right text-xs font-bold text-gray-600 uppercase">Amount</th>
                                <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Status</th>
                                <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                              {[
                                { date: '2026-02-25', type: 'Invoice', ref: 'INV-2026-4589', amount: 'AED 12,450', status: 'Outstanding', statusColor: 'orange' },
                                { date: '2026-02-20', type: 'Invoice', ref: 'INV-2026-4512', amount: 'AED 8,900', status: 'Paid', statusColor: 'green' },
                                { date: '2026-02-18', type: 'Sales Order', ref: 'SO-2026-1234', amount: 'AED 15,200', status: 'Delivered', statusColor: 'blue' },
                                { date: '2026-02-15', type: 'Invoice', ref: 'INV-2026-4445', amount: 'AED 24,100', status: 'Overdue', statusColor: 'red' },
                                { date: '2026-02-10', type: 'Credit Note', ref: 'CN-2026-0089', amount: '(AED 1,200)', status: 'Applied', statusColor: 'purple' }
                              ].map((txn, idx) => (
                                <tr key={idx} className="hover:bg-gray-50">
                                  <td className="px-4 py-3 text-sm text-gray-700">{txn.date}</td>
                                  <td className="px-4 py-3">
                                    <span className="text-sm font-semibold text-black">{txn.type}</span>
                                  </td>
                                  <td className="px-4 py-3">
                                    <span className="text-sm font-mono text-blue-600">{txn.ref}</span>
                                  </td>
                                  <td className="px-4 py-3 text-right">
                                    <span className="text-sm font-bold text-black">{txn.amount}</span>
                                  </td>
                                  <td className="px-4 py-3 text-center">
                                    <span className={`whitespace-nowrap inline-flex px-2 py-1 bg-${txn.statusColor}-100 text-${txn.statusColor}-700 text-xs font-bold rounded-full`}>
                                      {txn.status}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3 text-center">
                                    <button className="p-1.5 hover:bg-gray-100 rounded-lg">
                                      <Eye className="w-4 h-4 text-gray-600" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* Statements & Aging Tab */}
                    {profileTab === 'statements' && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-gray-700">Account Statement</h4>
                          <button className="px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                            <FileDown className="w-4 h-4 inline mr-1" />
                            Generate Statement PDF
                          </button>
                        </div>

                        {/* Aging Summary */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                          {[
                            { label: 'Current', amount: 'AED 45,200', color: 'green' },
                            { label: '1-30 Days', amount: 'AED 32,450', color: 'blue' },
                            { label: '31-60 Days', amount: 'AED 28,500', color: 'amber' },
                            { label: '61-90 Days', amount: 'AED 18,700', color: 'orange' },
                            { label: '90+ Days', amount: 'AED 17,600', color: 'red' }
                          ].map((bucket, idx) => (
                            <div key={idx} className={`p-4 bg-${bucket.color}-50 rounded-lg border-2 border-${bucket.color}-200`}>
                              <div className="text-xs text-gray-600 mb-1">{bucket.label}</div>
                              <div className={`text-lg font-bold text-${bucket.color}-600`}>{bucket.amount}</div>
                            </div>
                          ))}
                        </div>

                        {/* Ledger View */}
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="text-sm font-bold text-black mb-3">Ledger Statement</div>
                          <div className="text-xs text-gray-600 mb-4">
                            For detailed ledger entries, aging report, and allocation history, view in LedgerOne module
                          </div>
                          <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-white whitespace-nowrap">
                            <ExternalLink className="w-4 h-4 inline mr-1" />
                            Open Customer Aging in LedgerOne
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Collections Tab */}
                    {profileTab === 'collections' && (
                      <div className="space-y-6">
                        <div className="p-4 bg-gradient-to-br from-rose-50 to-pink-50 rounded-lg border-2 border-rose-200">
                          <div className="flex items-center justify-between mb-3">
                            <div className="text-sm font-bold text-black">Next Follow-up Scheduled</div>
                            <span className="px-3 py-1 bg-rose-100 text-rose-700 text-xs font-bold rounded-full whitespace-nowrap">
                              {selectedAccount.nextFollowUpDate}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-xs text-gray-600">Date & Time</div>
                              <div className="font-bold text-black">{selectedAccount.nextFollowUp} • 10:00 AM</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-600">Assigned To</div>
                              <div className="font-bold text-black">Collections Team</div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-sm font-bold text-gray-700">Call Log & Follow-ups</h4>
                            <button className="px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                              <PhoneCall className="w-4 h-4 inline mr-1" />
                              Log Call
                            </button>
                          </div>

                          <div className="space-y-3">
                            {[
                              { 
                                date: '2026-02-24 14:30', 
                                user: 'Collections Manager', 
                                outcome: 'Promised payment by Feb 27', 
                                amount: 'AED 28,500',
                                method: 'Phone Call',
                                notes: 'Spoke with accounts payable. Payment approved and will be processed by Friday.'
                              },
                              { 
                                date: '2026-02-20 11:15', 
                                user: 'Collections Team', 
                                outcome: 'Payment received', 
                                amount: 'AED 8,900',
                                method: 'Bank Transfer',
                                notes: 'Payment received and allocated to INV-2026-4512.'
                              },
                              { 
                                date: '2026-02-18 16:00', 
                                user: 'Collections Manager', 
                                outcome: 'Sent reminder email', 
                                amount: null,
                                method: 'Email',
                                notes: 'Sent payment reminder with outstanding invoice details.'
                              }
                            ].map((log, idx) => (
                              <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <div className="flex items-start justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <PhoneCall className="w-4 h-4 text-gray-600" />
                                    <span className="text-sm font-bold text-black">{log.outcome}</span>
                                  </div>
                                  <span className="text-xs text-gray-500">{log.date}</span>
                                </div>
                                {log.amount && (
                                  <div className="text-sm font-bold text-green-600 mb-2">{log.amount}</div>
                                )}
                                <div className="text-xs text-gray-700 mb-2">{log.notes}</div>
                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                  <span>• {log.method}</span>
                                  <span>• by {log.user}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-gray-700 mb-3">Send Payment Reminder</h4>
                          <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                            <div className="mb-3">
                              <label className="block text-sm font-bold text-gray-700 mb-2">Template</label>
                              <select className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                                <option>Friendly Payment Reminder</option>
                                <option>First Overdue Notice</option>
                                <option>Final Notice Before Hold</option>
                                <option>Custom Message</option>
                              </select>
                            </div>
                            <div className="flex gap-2 max-sm:flex-wrap">
                              <button className="flex-1 px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-white whitespace-nowrap">
                                <Mail className="w-4 h-4 inline mr-1" />
                                Send via Email
                              </button>
                              <button className="flex-1 px-4 py-2 text-sm font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg whitespace-nowrap">
                                <MessageSquare className="w-4 h-4 inline mr-1" />
                                Send via WhatsApp
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Disputes & Tickets Tab */}
                    {profileTab === 'disputes' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-gray-700">Service Issues & Invoice Disputes</h4>
                          <button className="px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                            <Plus className="w-4 h-4 inline mr-1" />
                            Create Ticket
                          </button>
                        </div>

                        <div className="text-center py-12">
                          <CheckCircle className="w-16 h-16 text-green-300 mx-auto mb-4" />
                          <h3 className="text-lg font-bold text-gray-700 mb-2">No Active Disputes</h3>
                          <p className="text-sm text-gray-500">All service issues and invoice disputes have been resolved</p>
                        </div>
                      </div>
                    )}

                    {/* Audit Tab */}
                    {profileTab === 'audit' && (
                      <div className="space-y-3">
                        <h4 className="text-sm font-bold text-gray-700">Change History</h4>
                        {[
                          { action: 'Payment received and allocated', user: 'System', time: '2026-02-20 15:30', type: 'payment' },
                          { action: 'Follow-up call logged', user: 'Collections Manager', time: '2026-02-20 11:15', type: 'activity' },
                          { action: 'Invoice INV-2026-4512 created', user: 'System', time: '2026-02-20 09:00', type: 'transaction' },
                          { action: 'Credit limit increased to AED 500,000', user: 'Admin', time: '2026-02-15 14:00', type: 'credit' },
                          { action: 'Contract renewed', user: 'Sales Manager', time: '2026-02-10 10:00', type: 'contract' }
                        ].map((log, idx) => (
                          <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <History className="w-4 h-4 text-gray-500 mt-0.5" />
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-semibold text-black">{log.action}</div>
                              <div className="text-xs text-gray-500">by {log.user} • {log.time}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Sticky Panel */}
              <div className="xl:col-span-3 space-y-6">
                {/* Next Action Card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 sticky top-6">
                  <h4 className="text-sm font-bold text-gray-700 mb-4">Quick Actions</h4>
                  <div className="space-y-2">
                    <button className="w-full px-4 py-2.5 text-left text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3">
                      <FileDown className="w-4 h-4 text-blue-600" />
                      Generate Statement PDF
                    </button>
                    <button className="w-full px-4 py-2.5 text-left text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3">
                      <CreditCard className="w-4 h-4 text-green-600" />
                      Allocate Receipt to Invoices
                    </button>
                    <button className="w-full px-4 py-2.5 text-left text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3">
                      <Send className="w-4 h-4 text-purple-600" />
                      Send Payment Reminder
                    </button>
                    <button className="w-full px-4 py-2.5 text-left text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3">
                      <FileText className="w-4 h-4 text-amber-600" />
                      Create Pro-Forma Invoice
                    </button>
                    <button className="w-full px-4 py-2.5 text-left text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3">
                      <Receipt className="w-4 h-4 text-rose-600" />
                      Create Sales Order
                    </button>
                  </div>
                </div>

                {/* Alerts Card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                  <h4 className="text-sm font-bold text-gray-700 mb-4">Alerts</h4>
                  <div className="space-y-3">
                    {selectedAccount.overdueValue > 0 && (
                      <div className="p-3 bg-red-50 rounded-lg border-2 border-red-200">
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                          <div>
                            <div className="text-sm font-bold text-red-700">Overdue Amount</div>
                            <div className="text-xs text-red-600">{selectedAccount.overdue} overdue for 30+ days</div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="p-3 bg-amber-50 rounded-lg border-2 border-amber-200">
                      <div className="flex items-start gap-2">
                        <Calendar className="w-4 h-4 text-amber-600 mt-0.5" />
                        <div>
                          <div className="text-sm font-bold text-amber-700">Contract Expiring</div>
                          <div className="text-xs text-amber-600">Expires on {selectedAccount.contractExpiry} (170 days)</div>
                        </div>
                      </div>
                    </div>
                    {((selectedAccount.outstandingValue / selectedAccount.creditLimitValue) * 100) > 80 && (
                      <div className="p-3 bg-orange-50 rounded-lg border-2 border-orange-200">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5" />
                          <div>
                            <div className="text-sm font-bold text-orange-700">Credit Utilization High</div>
                            <div className="text-xs text-orange-600">
                              {((selectedAccount.outstandingValue / selectedAccount.creditLimitValue) * 100).toFixed(0)}% of credit limit used
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
