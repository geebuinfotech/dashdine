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
  CheckCircle2, Repeat, ArrowUpCircle, Paperclip, Camera
} from 'lucide-react';

interface TicketsResolutionsScreenProps {
  onBack: () => void;
}

export function TicketsResolutionsScreen({ onBack }: TicketsResolutionsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');
  const [selectedTicket, setSelectedTicket] = useState<any | null>(null);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [showCompensationModal, setShowCompensationModal] = useState(false);
  const [detailTab, setDetailTab] = useState<'summary' | 'timeline' | 'contact' | 'compensation' | 'root-cause' | 'audit'>('summary');

  // Mock data - KPIs
  const kpiData = [
    { label: 'Open Tickets', value: '47', icon: Ticket, color: 'blue' },
    { label: 'New Today', value: '12', icon: Inbox, color: 'purple' },
    { label: 'SLA At Risk', value: '8', icon: Clock, color: 'orange' },
    { label: 'SLA Breached', value: '3', icon: AlertTriangle, color: 'red' },
    { label: 'Avg Response Time', value: '1.2h', icon: Timer, color: 'teal' },
    { label: 'Avg Resolution Time', value: '4.8h', icon: CheckCircle2, color: 'green' }
  ];

  // Mock data - Tickets
  const tickets = [
    {
      id: 'TKT-2026-0234',
      created: '2026-02-26 16:45',
      createdAgo: '2h ago',
      outlet: 'Downtown',
      source: 'Review',
      sourceIcon: MessageSquare,
      customer: 'Ahmed K.',
      customerId: 'CUST-7821',
      phone: '+971 50 123 4567',
      issueType: 'Food Quality',
      tags: ['Cold food', 'Slow service'],
      severity: 'high',
      status: 'in-progress',
      owner: 'Marina Manager',
      slaState: 'at-risk',
      slaDue: '2026-02-26 18:30',
      slaRemaining: '45 min',
      lastAction: 'Manager assigned',
      lastActionTime: '30 min ago',
      orderRef: 'ORD-DEL-8934',
      orderTotal: 'AED 145',
      hasCompensation: true,
      isRepeat: false,
      description: 'Food was cold when it arrived. Customer waited 45 minutes for delivery.'
    },
    {
      id: 'TKT-2026-0233',
      created: '2026-02-26 15:30',
      createdAgo: '3h ago',
      outlet: 'Downtown',
      source: 'Manual',
      sourceIcon: User,
      customer: 'Mohammed A.',
      customerId: 'CUST-6543',
      phone: '+971 55 987 6543',
      issueType: 'Service',
      tags: ['Rude staff', 'Refund requested'],
      severity: 'high',
      status: 'new',
      owner: null,
      slaState: 'breached',
      slaDue: '2026-02-26 17:00',
      slaRemaining: 'Breached 1h ago',
      lastAction: 'Ticket created',
      lastActionTime: '3h ago',
      orderRef: 'ORD-ONL-5678',
      orderTotal: 'AED 215',
      hasCompensation: false,
      isRepeat: false,
      description: 'Customer complained about rude staff behavior and requested refund.'
    },
    {
      id: 'TKT-2026-0232',
      created: '2026-02-26 14:20',
      createdAgo: '4h ago',
      outlet: 'Marina',
      source: 'Delivery',
      sourceIcon: Truck,
      customer: 'Fatima H.',
      customerId: 'CUST-5543',
      phone: '+971 52 456 7890',
      issueType: 'Delivery',
      tags: ['Missing items', 'Late delivery'],
      severity: 'medium',
      status: 'in-progress',
      owner: 'Delivery Manager',
      slaState: 'on-track',
      slaDue: '2026-02-26 20:20',
      slaRemaining: '2h 15min',
      lastAction: 'Customer contacted',
      lastActionTime: '1h ago',
      orderRef: 'ORD-DEL-7823',
      orderTotal: 'AED 195',
      hasCompensation: true,
      isRepeat: false,
      description: 'Two items missing from delivery order. Customer called but no answer.'
    },
    {
      id: 'TKT-2026-0231',
      created: '2026-02-26 13:15',
      createdAgo: '5h ago',
      outlet: 'Mall of Emirates',
      source: 'Pulse',
      sourceIcon: Activity,
      customer: 'Sarah M.',
      customerId: 'CUST-8234',
      phone: '+971 50 234 5678',
      issueType: 'Billing',
      tags: ['Wrong charge', 'Discount issue'],
      severity: 'low',
      status: 'waiting-customer',
      owner: 'MOE Manager',
      slaState: 'on-track',
      slaDue: '2026-02-27 13:15',
      slaRemaining: '18h',
      lastAction: 'Awaiting customer response',
      lastActionTime: '2h ago',
      orderRef: 'ORD-MOE-1234',
      orderTotal: 'AED 120',
      hasCompensation: false,
      isRepeat: false,
      description: 'Customer charged full price despite presenting loyalty card.'
    },
    {
      id: 'TKT-2026-0230',
      created: '2026-02-26 12:30',
      createdAgo: '6h ago',
      outlet: 'JBR',
      source: 'Online',
      sourceIcon: Globe,
      customer: 'David L.',
      customerId: 'CUST-2198',
      phone: '+971 55 345 6789',
      issueType: 'Food Quality',
      tags: ['Wrong order', 'Cold food'],
      severity: 'medium',
      status: 'resolved',
      owner: 'JBR Manager',
      slaState: 'on-track',
      slaDue: '2026-02-27 12:30',
      slaRemaining: 'Resolved',
      lastAction: 'Ticket resolved',
      lastActionTime: '1h ago',
      orderRef: 'ORD-JBR-9012',
      orderTotal: 'AED 340',
      hasCompensation: true,
      isRepeat: false,
      description: 'Received wrong order. Replacement sent with apology voucher.'
    },
    {
      id: 'TKT-2026-0229',
      created: '2026-02-26 11:45',
      createdAgo: '7h ago',
      outlet: 'Downtown',
      source: 'Review',
      sourceIcon: MessageSquare,
      customer: 'Lisa T.',
      customerId: 'CUST-9012',
      phone: '+971 50 456 7890',
      issueType: 'Hygiene',
      tags: ['Cleanliness', 'Table dirty'],
      severity: 'high',
      status: 'closed',
      owner: 'Downtown Manager',
      slaState: 'on-track',
      slaDue: '2026-02-26 15:45',
      slaRemaining: 'Closed',
      lastAction: 'Ticket closed',
      lastActionTime: '3h ago',
      orderRef: 'ORD-DT-4567',
      orderTotal: 'AED 180',
      hasCompensation: true,
      isRepeat: true,
      description: 'Table was not cleaned properly. Third complaint this week.'
    }
  ];

  // Filter tickets
  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = !searchQuery || 
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.phone.includes(searchQuery) ||
      ticket.orderRef.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  // Get severity badge
  const getSeverityBadge = (severity: string) => {
    const badges: Record<string, { bg: string; text: string }> = {
      'high': { bg: 'bg-red-100', text: 'text-red-700' },
      'medium': { bg: 'bg-orange-100', text: 'text-orange-700' },
      'low': { bg: 'bg-blue-100', text: 'text-blue-700' }
    };
    return badges[severity] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // Get status badge
  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon?: any }> = {
      'new': { bg: 'bg-blue-100', text: 'text-blue-700', icon: Inbox },
      'assigned': { bg: 'bg-purple-100', text: 'text-purple-700', icon: UserCheck },
      'in-progress': { bg: 'bg-amber-100', text: 'text-amber-700', icon: Activity },
      'waiting-customer': { bg: 'bg-orange-100', text: 'text-orange-700', icon: Clock },
      'resolved': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
      'closed': { bg: 'bg-gray-100', text: 'text-gray-700', icon: Archive }
    };
    return badges[status] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // Get SLA state badge
  const getSLABadge = (slaState: string) => {
    const badges: Record<string, { bg: string; text: string; icon: any }> = {
      'on-track': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
      'at-risk': { bg: 'bg-orange-100', text: 'text-orange-700', icon: Clock },
      'breached': { bg: 'bg-red-100', text: 'text-red-700', icon: AlertTriangle }
    };
    return badges[slaState] || { bg: 'bg-gray-100', text: 'text-gray-700', icon: Info };
  };

  // Group tickets by status for Kanban
  const kanbanColumns = {
    'new': filteredTickets.filter(t => t.status === 'new'),
    'assigned': filteredTickets.filter(t => t.status === 'assigned'),
    'in-progress': filteredTickets.filter(t => t.status === 'in-progress'),
    'waiting-customer': filteredTickets.filter(t => t.status === 'waiting-customer'),
    'resolved': filteredTickets.filter(t => t.status === 'resolved')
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
              <h1 className="text-xl font-bold text-black">Tickets & Resolutions</h1>
              <p className="text-xs text-gray-600">Service recovery & issue tracking</p>
            </div>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Search */}
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tickets, customers, orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-80 pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
            </div>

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
              New Ticket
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

          {/* Filters Bar */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-bold text-gray-700">Filters:</span>
              </div>

              {/* Outlet */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Outlet: All</option>
                <option>Downtown</option>
                <option>Marina</option>
                <option>Mall of Emirates</option>
                <option>JBR</option>
              </select>

              {/* Source */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Source: All</option>
                <option>Pulse Survey</option>
                <option>Review</option>
                <option>Delivery</option>
                <option>Online</option>
                <option>Manual</option>
              </select>

              {/* Type */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Type: All</option>
                <option>Food Quality</option>
                <option>Service</option>
                <option>Delivery</option>
                <option>Billing</option>
                <option>Hygiene</option>
                <option>Other</option>
              </select>

              {/* Severity */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Severity: All</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              {/* Status */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Status: All</option>
                <option>New</option>
                <option>Assigned</option>
                <option>In Progress</option>
                <option>Waiting Customer</option>
                <option>Resolved</option>
                <option>Closed</option>
              </select>

              {/* Owner */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Owner: All</option>
                <option>Unassigned</option>
                <option>Me</option>
                <option>My Team</option>
              </select>

              {/* SLA */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>SLA: All</option>
                <option>On Track</option>
                <option>At Risk</option>
                <option>Breached</option>
              </select>

              {/* Has Compensation */}
              <label className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                />
                <span className="text-gray-700 font-semibold">Has Compensation</span>
              </label>

              {/* Repeat Issue */}
              <label className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                />
                <span className="text-gray-700 font-semibold">Repeat Issue</span>
              </label>

              <button className="ml-auto px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <RefreshCw className="w-4 h-4 inline mr-1" />
                Reset
              </button>
            </div>
          </div>

          {/* View Toggle */}
          <div className="bg-white rounded-xl border border-gray-200 p-3">
            <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <button
                  onClick={() => setViewMode('table')}
                  className={`whitespace-nowrap px-4 py-2 text-sm font-bold rounded-lg transition-colors ${
                    viewMode === 'table'
                      ? 'bg-[#F43F5E] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <List className="w-4 h-4 inline mr-1" />
                  Table View
                </button>
                <button
                  onClick={() => setViewMode('kanban')}
                  className={`whitespace-nowrap px-4 py-2 text-sm font-bold rounded-lg transition-colors ${
                    viewMode === 'kanban'
                      ? 'bg-[#F43F5E] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Grid3x3 className="w-4 h-4 inline mr-1" />
                  Kanban View
                </button>
              </div>

              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <button className="px-3 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <UserCheck className="w-4 h-4 inline mr-1" />
                  Assign to Me
                </button>
                <button className="px-3 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <Tag className="w-4 h-4 inline mr-1" />
                  Add Tags
                </button>
              </div>
            </div>
          </div>

          {/* TABLE VIEW */}
          {viewMode === 'table' && (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1200px]">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">
                        <input type="checkbox" className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]" />
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Ticket ID</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Created</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Outlet</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Source</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Customer</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Issue Type</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Severity</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Owner</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">SLA</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredTickets.map((ticket) => {
                      const severityBadge = getSeverityBadge(ticket.severity);
                      const statusBadge = getStatusBadge(ticket.status);
                      const slaBadge = getSLABadge(ticket.slaState);
                      const SourceIcon = ticket.sourceIcon;
                      const StatusIcon = statusBadge.icon;
                      const SLAIcon = slaBadge.icon;

                      return (
                        <tr
                          key={ticket.id}
                          className="hover:bg-gray-50 cursor-pointer"
                          onClick={() => {
                            setSelectedTicket(ticket);
                            setShowDrawer(true);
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
                            <div className="flex items-center gap-2">
                              <div className="text-sm font-bold text-black">{ticket.id}</div>
                              {ticket.isRepeat && (
                                <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-bold rounded-full flex items-center gap-1 whitespace-nowrap">
                                  <Repeat className="w-3 h-3" />
                                  Repeat
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm text-gray-700">{ticket.created.split(' ')[0]}</div>
                            <div className="text-xs text-gray-500">{ticket.createdAgo}</div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm font-semibold text-black">{ticket.outlet}</span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <SourceIcon className="w-4 h-4 text-gray-600" />
                              <span className="text-sm text-gray-700">{ticket.source}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm font-semibold text-black">{ticket.customer}</div>
                            <div className="text-xs text-gray-500">{ticket.customerId}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm font-semibold text-black mb-1">{ticket.issueType}</div>
                            <div className="flex flex-wrap gap-1">
                              {ticket.tags.slice(0, 2).map((tag, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs font-semibold rounded whitespace-nowrap">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`whitespace-nowrap inline-flex px-3 py-1 ${severityBadge.bg} ${severityBadge.text} text-xs font-bold rounded-full uppercase`}>
                              {ticket.severity}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${statusBadge.bg} ${statusBadge.text} text-xs font-bold rounded-full`}>
                              {StatusIcon && <StatusIcon className="w-3 h-3" />}
                              {ticket.status.replace('-', ' ')}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm text-gray-700">
                              {ticket.owner || <span className="text-gray-400 italic">Unassigned</span>}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-col items-center gap-1">
                              <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${slaBadge.bg} ${slaBadge.text} text-xs font-bold rounded-full`}>
                                <SLAIcon className="w-3 h-3" />
                                {ticket.slaState}
                              </span>
                              <span className="text-xs text-gray-500">{ticket.slaRemaining}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedTicket(ticket);
                                  setShowDrawer(true);
                                }}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                                title="View details"
                              >
                                <Eye className="w-4 h-4 text-gray-600" />
                              </button>
                              {!ticket.owner && (
                                <button
                                  onClick={(e) => e.stopPropagation()}
                                  className="p-1.5 hover:bg-gray-100 rounded-lg"
                                  title="Assign to me"
                                >
                                  <UserCheck className="w-4 h-4 text-blue-600" />
                                </button>
                              )}
                              {(ticket.status === 'in-progress' || ticket.status === 'waiting-customer') && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedTicket(ticket);
                                    setShowResolveModal(true);
                                  }}
                                  className="p-1.5 hover:bg-gray-100 rounded-lg"
                                  title="Resolve"
                                >
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                </button>
                              )}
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
                  Showing <span className="font-bold text-black">{filteredTickets.length}</span> of{' '}
                  <span className="font-bold text-black">{tickets.length}</span> tickets
                </div>
              </div>
            </div>
          )}

          {/* KANBAN VIEW */}
          {viewMode === 'kanban' && (
            <div className="flex gap-4 overflow-x-auto pb-4">
              {Object.entries(kanbanColumns).map(([status, tickets]) => {
                const statusBadge = getStatusBadge(status);
                const StatusIcon = statusBadge.icon;

                return (
                  <div key={status} className="flex-shrink-0 w-80 max-w-[calc(100vw-2rem)]">
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                      {/* Column Header */}
                      <div className={`px-4 py-3 ${statusBadge.bg} border-b border-gray-200`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {StatusIcon && <StatusIcon className={`w-4 h-4 ${statusBadge.text}`} />}
                            <span className={`text-sm font-bold ${statusBadge.text} uppercase`}>
                              {status.replace('-', ' ')}
                            </span>
                          </div>
                          <span className={`whitespace-nowrap px-2 py-0.5 ${statusBadge.bg} ${statusBadge.text} text-xs font-bold rounded-full`}>
                            {tickets.length}
                          </span>
                        </div>
                      </div>

                      {/* Column Cards */}
                      <div className="p-3 space-y-3 max-h-[calc(100vh-500px)] overflow-y-auto">
                        {tickets.map((ticket) => {
                          const severityBadge = getSeverityBadge(ticket.severity);
                          const slaBadge = getSLABadge(ticket.slaState);
                          const SLAIcon = slaBadge.icon;

                          return (
                            <button
                              key={ticket.id}
                              onClick={() => {
                                setSelectedTicket(ticket);
                                setShowDrawer(true);
                              }}
                              className="w-full bg-gray-50 rounded-lg border border-gray-200 p-3 hover:shadow-md hover:border-rose-300 transition-all text-left"
                            >
                              {/* Card Header */}
                              <div className="flex items-start justify-between mb-2">
                                <div className="text-sm font-bold text-black">{ticket.id}</div>
                                <span className={`whitespace-nowrap px-2 py-0.5 ${severityBadge.bg} ${severityBadge.text} text-xs font-bold rounded uppercase`}>
                                  {ticket.severity}
                                </span>
                              </div>

                              {/* SLA Timer */}
                              <div className={`flex items-center gap-1 mb-2 px-2 py-1 ${slaBadge.bg} rounded`}>
                                <SLAIcon className={`w-3 h-3 ${slaBadge.text}`} />
                                <span className={`text-xs font-bold ${slaBadge.text}`}>
                                  {ticket.slaRemaining}
                                </span>
                              </div>

                              {/* Outlet & Customer */}
                              <div className="text-sm text-gray-700 mb-1">
                                <Building2 className="w-3.5 h-3.5 inline mr-1 text-gray-500" />
                                {ticket.outlet}
                              </div>
                              <div className="text-sm font-semibold text-black mb-2">{ticket.customer}</div>

                              {/* Issue Summary */}
                              <div className="text-xs text-gray-600 line-clamp-2 mb-2">{ticket.description}</div>

                              {/* Tags */}
                              <div className="flex flex-wrap gap-1">
                                {ticket.tags.map((tag, idx) => (
                                  <span key={idx} className="px-2 py-0.5 bg-gray-200 text-gray-700 text-xs font-semibold rounded whitespace-nowrap">
                                    {tag}
                                  </span>
                                ))}
                              </div>

                              {/* Footer */}
                              <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-200">
                                <span className="text-xs text-gray-500">{ticket.createdAgo}</span>
                                {ticket.hasCompensation && (
                                  <Gift className="w-4 h-4 text-green-600" />
                                )}
                                {ticket.isRepeat && (
                                  <Repeat className="w-4 h-4 text-orange-600" />
                                )}
                              </div>
                            </button>
                          );
                        })}

                        {tickets.length === 0 && (
                          <div className="text-center py-8 text-sm text-gray-500">
                            No tickets in this stage
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Ticket Detail Drawer */}
      {showDrawer && selectedTicket && (
        <div className="fixed inset-0 bg-black/50 z-40 flex justify-end">
          <div className="w-[640px] bg-white shadow-2xl overflow-y-auto max-w-full">
            {/* Drawer Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 z-10">
              <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                <div className="flex items-center gap-3 max-2xl:flex-wrap min-w-0">
                  <h2 className="text-xl font-bold text-black">{selectedTicket.id}</h2>
                  {(() => {
                    const badge = getSeverityBadge(selectedTicket.severity);
                    return (
                      <span className={`whitespace-nowrap px-3 py-1 ${badge.bg} ${badge.text} text-xs font-bold rounded-full uppercase`}>
                        {selectedTicket.severity}
                      </span>
                    );
                  })()}
                  {(() => {
                    const slaBadge = getSLABadge(selectedTicket.slaState);
                    const Icon = slaBadge.icon;
                    return (
                      <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${slaBadge.bg} ${slaBadge.text} text-xs font-bold rounded-full`}>
                        <Icon className="w-3 h-3" />
                        {selectedTicket.slaRemaining}
                      </span>
                    );
                  })()}
                </div>
                <button
                  onClick={() => setShowDrawer(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center gap-2 mb-4 max-2xl:flex-wrap">
                <select
                  value={selectedTicket.status}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                >
                  <option value="new">New</option>
                  <option value="assigned">Assigned</option>
                  <option value="in-progress">In Progress</option>
                  <option value="waiting-customer">Waiting Customer</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>

                <select
                  defaultValue={selectedTicket.owner || ''}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                >
                  <option value="">Assign to...</option>
                  <option value="me">Me</option>
                  <option value="manager">Outlet Manager</option>
                  <option value="team">Team</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <button
                  onClick={() => setShowResolveModal(true)}
                  className="px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap"
                >
                  <CheckCircle className="w-4 h-4 inline mr-1" />
                  Resolve
                </button>
                <button
                  onClick={() => setShowCompensationModal(true)}
                  className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
                >
                  <Gift className="w-4 h-4 inline mr-1" />
                  Add Compensation
                </button>
                <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <ArrowUpCircle className="w-4 h-4 inline mr-1" />
                  Escalate
                </button>
                <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <Link2 className="w-4 h-4 inline mr-1" />
                  Link Order
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
              <div className="flex items-center px-4 sm:px-6 overflow-x-auto">
                {[
                  { id: 'summary', label: 'Summary', icon: Info },
                  { id: 'timeline', label: 'Timeline', icon: Activity },
                  { id: 'contact', label: 'Contact', icon: Phone },
                  { id: 'compensation', label: 'Compensation', icon: Gift },
                  { id: 'root-cause', label: 'Root Cause', icon: Target },
                  { id: 'audit', label: 'Audit', icon: History }
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setDetailTab(tab.id as any)}
                      className={`flex-shrink-0 whitespace-nowrap flex items-center gap-2 px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                        detailTab === tab.id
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
              {/* Summary Tab */}
              {detailTab === 'summary' && (
                <>
                  {/* Issue Details */}
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="text-sm font-bold text-black mb-3">Issue Details</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Category</span>
                        <span className="font-semibold text-black">{selectedTicket.issueType}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Outlet</span>
                        <span className="font-semibold text-black">{selectedTicket.outlet}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Source</span>
                        <span className="font-semibold text-black">{selectedTicket.source}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Created</span>
                        <span className="font-semibold text-black">{selectedTicket.created}</span>
                      </div>
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                    <div className="text-sm font-bold text-black mb-3">Customer Information</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Name</span>
                        <span className="font-semibold text-black">{selectedTicket.customer}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Customer ID</span>
                        <span className="font-semibold text-black">{selectedTicket.customerId}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Phone</span>
                        <span className="font-semibold text-black">{selectedTicket.phone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Linked Entities */}
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="text-sm font-bold text-black mb-3">Linked Order</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Order Reference</span>
                        <span className="font-semibold text-black">{selectedTicket.orderRef}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Order Total</span>
                        <span className="font-bold text-black">{selectedTicket.orderTotal}</span>
                      </div>
                      <button className="w-full mt-2 px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-white">
                        <ExternalLink className="w-4 h-4 inline mr-1" />
                        View Order Details
                      </button>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Issue Description</div>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="text-sm text-gray-800 leading-relaxed">{selectedTicket.description}</p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Tags</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedTicket.tags.map((tag: string, idx: number) => (
                        <span key={idx} className="px-3 py-1.5 bg-gray-200 text-gray-700 text-sm font-semibold rounded-lg">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Timeline Tab */}
              {detailTab === 'timeline' && (
                <div className="space-y-4">
                  <div className="text-xs font-bold text-gray-500 uppercase mb-2">Activity Timeline</div>
                  
                  {/* Timeline Items */}
                  <div className="space-y-3">
                    {[
                      { action: 'Ticket created from review', user: 'System', time: selectedTicket.createdAgo, type: 'system' },
                      { action: 'Assigned to Marina Manager', user: 'Admin', time: '2h ago', type: 'assignment' },
                      { action: 'Status changed to In Progress', user: 'Marina Manager', time: '1h 30min ago', type: 'status' },
                      { action: 'Customer contacted via phone', user: 'Marina Manager', time: '1h ago', type: 'contact' },
                      { action: 'Internal note added', user: 'Marina Manager', time: '45min ago', type: 'note' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-3">
                        <div className={`w-2 h-2 mt-1.5 rounded-full ${
                          item.type === 'system' ? 'bg-blue-500' :
                          item.type === 'assignment' ? 'bg-purple-500' :
                          item.type === 'status' ? 'bg-amber-500' :
                          item.type === 'contact' ? 'bg-green-500' :
                          'bg-gray-500'
                        }`} />
                        <div className="flex-1 bg-gray-50 rounded-lg p-3 border border-gray-200 min-w-0">
                          <div className="text-sm font-semibold text-black">{item.action}</div>
                          <div className="text-xs text-gray-500">by {item.user} • {item.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add Note */}
                  <div className="pt-4">
                    <textarea
                      placeholder="Add internal note or update..."
                      rows={4}
                      className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                    <div className="flex items-center justify-between mt-2">
                      <button className="p-2 text-gray-500 hover:text-gray-700">
                        <Paperclip className="w-5 h-5" />
                      </button>
                      <button className="px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                        Add Note
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Contact Tab */}
              {detailTab === 'contact' && (
                <div className="space-y-6">
                  <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm font-bold text-black">Customer Contacted</div>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Yes</span>
                      </label>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Method</span>
                        <span className="font-semibold text-black">Phone Call</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Date/Time</span>
                        <span className="font-semibold text-black">2026-02-26 17:30</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Contacted By</span>
                        <span className="font-semibold text-black">Marina Manager</span>
                      </div>
                    </div>
                  </div>

                  {/* Contact Log */}
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Contact Log</div>
                    <div className="space-y-3">
                      <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Phone className="w-4 h-4 text-gray-600" />
                          <span className="text-sm font-bold text-black">Phone Call</span>
                          <span className="text-xs text-gray-500 ml-auto">1h ago</span>
                        </div>
                        <p className="text-sm text-gray-700">Spoke with customer, apologized for the delay. Customer accepted explanation and agreed to replacement order.</p>
                      </div>
                    </div>
                  </div>

                  {/* Add Contact Entry */}
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Log New Contact</div>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] mb-3">
                      <option>Phone Call</option>
                      <option>WhatsApp</option>
                      <option>Email</option>
                      <option>SMS</option>
                    </select>
                    <textarea
                      placeholder="Contact outcome and notes..."
                      rows={3}
                      className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                    <button className="mt-2 px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                      Log Contact
                    </button>
                  </div>
                </div>
              )}

              {/* Compensation Tab */}
              {detailTab === 'compensation' && (
                <div className="space-y-6">
                  {selectedTicket.hasCompensation ? (
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-5 border-2 border-green-200">
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-black">Compensation Issued</div>
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full whitespace-nowrap">
                          Approved
                        </span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Type</span>
                          <span className="font-semibold text-black">Wallet Credit</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Amount</span>
                          <span className="font-bold text-green-600">AED 50</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Reference</span>
                          <span className="font-semibold text-black">COMP-2026-0456</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Approved By</span>
                          <span className="font-semibold text-black">Regional Manager</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Issued On</span>
                          <span className="font-semibold text-black">2026-02-26 17:45</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Gift className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-bold text-gray-700 mb-2">No Compensation Yet</h3>
                      <p className="text-sm text-gray-500 mb-4">Add compensation to resolve this ticket</p>
                      <button
                        onClick={() => setShowCompensationModal(true)}
                        className="px-5 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap"
                      >
                        Add Compensation
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Root Cause Tab */}
              {detailTab === 'root-cause' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Primary Root Cause</label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>Select root cause...</option>
                      <option>Food Quality - Cold food</option>
                      <option>Food Quality - Wrong order</option>
                      <option>Service - Slow service</option>
                      <option>Service - Rude staff</option>
                      <option>Delivery - Late delivery</option>
                      <option>Delivery - Missing items</option>
                      <option>Billing - Wrong charge</option>
                      <option>Hygiene - Cleanliness issue</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Contributing Factors</label>
                    <div className="space-y-2">
                      {[
                        'Kitchen delay',
                        'Delivery partner issue',
                        'Staff training needed',
                        'Equipment malfunction',
                        'High volume period'
                      ].map((factor, idx) => (
                        <label key={idx} className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                          <input
                            type="checkbox"
                            className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                          />
                          <span className="text-sm text-gray-700">{factor}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Staff/Station Involved (Optional)</label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>Select staff member...</option>
                      <option>John D. - Waiter</option>
                      <option>Sarah M. - Cashier</option>
                      <option>Ahmed K. - Kitchen</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Corrective Actions Taken</label>
                    <textarea
                      rows={4}
                      placeholder="Describe what was done to prevent recurrence..."
                      className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>

                  <button className="w-full px-4 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg">
                    Save Root Cause Analysis
                  </button>
                </div>
              )}

              {/* Audit Tab */}
              {detailTab === 'audit' && (
                <div className="space-y-4">
                  <div className="text-xs font-bold text-gray-500 uppercase mb-2">Change History</div>
                  <div className="space-y-3">
                    {[
                      { action: 'Compensation approved', user: 'Regional Manager', time: '45min ago', type: 'approval' },
                      { action: 'Status changed to In Progress', user: 'Marina Manager', time: '1h 30min ago', type: 'status' },
                      { action: 'Assigned to Marina Manager', user: 'Admin', time: '2h ago', type: 'assignment' },
                      { action: 'Ticket created', user: 'System', time: selectedTicket.createdAgo, type: 'system' }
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
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Resolve Modal */}
      {showResolveModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <h2 className="text-xl font-bold text-black min-w-0">Resolve Ticket</h2>
                <button
                  onClick={() => setShowResolveModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Resolution Type</label>
                <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Apology only</option>
                  <option>Replaced item</option>
                  <option>Refund processed</option>
                  <option>Voucher issued</option>
                  <option>Wallet credit issued</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Root Cause (Required)</label>
                <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Select root cause...</option>
                  <option>Food quality</option>
                  <option>Service delay</option>
                  <option>Wrong order</option>
                  <option>Delivery delay</option>
                  <option>Billing issue</option>
                  <option>Hygiene</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Resolution Notes (Required)</label>
                <textarea
                  rows={4}
                  placeholder="Describe how the issue was resolved..."
                  className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>

              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                <label className="flex items-center gap-2 mb-3">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                  />
                  <span className="text-sm font-bold text-black">Follow-up Required</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="date"
                    className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white"
                  />
                  <select className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                    <option>Assign to...</option>
                    <option>Me</option>
                    <option>Manager</option>
                    <option>Team</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Close As</label>
                <div className="flex gap-3">
                  <label className="flex-1 flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 min-w-0">
                    <input
                      type="radio"
                      name="closeAs"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                    />
                    <div>
                      <div className="text-sm font-bold text-black">Resolved</div>
                      <div className="text-xs text-gray-500">Awaiting confirmation</div>
                    </div>
                  </label>
                  <label className="flex-1 flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 min-w-0">
                    <input
                      type="radio"
                      name="closeAs"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                    />
                    <div>
                      <div className="text-sm font-bold text-black">Closed</div>
                      <div className="text-xs text-gray-500">Final status</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowResolveModal(false)}
                className="px-5 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowResolveModal(false)}
                className="px-5 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap"
              >
                Resolve Ticket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compensation Modal */}
      {showCompensationModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <h2 className="text-xl font-bold text-black min-w-0">Add Compensation</h2>
                <button
                  onClick={() => setShowCompensationModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Compensation Type</label>
                <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Wallet Credit</option>
                  <option>Bonus Points</option>
                  <option>Voucher/Coupon</option>
                  <option>Refund</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Amount / Value</label>
                <div className="flex gap-3 max-2xl:flex-wrap">
                  <input
                    type="number"
                    placeholder="Amount"
                    className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] max-sm:basis-full min-w-0"
                  />
                  <select className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                    <option>AED</option>
                    <option>Points</option>
                    <option>%</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Reason for Compensation</label>
                <textarea
                  rows={3}
                  placeholder="Explain why compensation is being offered..."
                  className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>

              <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-200">
                <div className="flex items-start gap-3 mb-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-black mb-1">Approval Required</div>
                    <div className="text-xs text-amber-700">
                      Compensation over AED 25 or high severity tickets require manager approval
                    </div>
                  </div>
                </div>
                <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                  <option>Request approval from...</option>
                  <option>Outlet Manager</option>
                  <option>Regional Manager</option>
                  <option>GM</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Expiry Date (Optional)</label>
                <input
                  type="date"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>
            </div>

            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowCompensationModal(false)}
                className="px-5 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowCompensationModal(false)}
                className="px-5 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap"
              >
                Submit for Approval
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
