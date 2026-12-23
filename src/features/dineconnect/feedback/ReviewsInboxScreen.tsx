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
  Archive, Trash2, UserCircle, Flag, TrendingUpIcon
} from 'lucide-react';

interface ReviewsInboxScreenProps {
  onBack: () => void;
}

export function ReviewsInboxScreen({ onBack }: ReviewsInboxScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReview, setSelectedReview] = useState<any | null>(null);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [detailTab, setDetailTab] = useState<'review' | 'context' | 'actions' | 'ticket' | 'audit'>('review');

  // Mock data - KPIs
  const kpiData = [
    { label: 'New Today', value: '47', icon: Inbox, color: 'blue' },
    { label: 'Unread', value: '128', icon: MessageSquare, color: 'purple' },
    { label: 'Low Ratings', value: '23', icon: AlertTriangle, color: 'red' },
    { label: 'Open Tickets', value: '18', icon: Ticket, color: 'orange' },
    { label: 'SLA Breaches', value: '3', icon: Clock, color: 'rose' },
    { label: 'Avg Response Time', value: '2.4h', icon: Timer, color: 'teal' }
  ];

  // Mock data - Reviews
  const reviews = [
    {
      id: 'REV-2026-0047',
      customerId: 'CUST-8234',
      customerName: 'Sarah M.',
      rating: 5,
      sentiment: 'positive',
      comment: 'Amazing food and excellent service! The pasta was perfect and our waiter was very attentive. Will definitely come back!',
      snippet: 'Amazing food and excellent service! The pasta was...',
      outlet: 'Downtown',
      channel: 'dine-in-qr',
      channelLabel: 'Dine-in QR',
      time: '2h ago',
      timeAgo: '2 hours ago',
      date: '2026-02-26 16:45',
      status: 'new',
      priority: 'normal',
      ticketStatus: null,
      assignedTo: null,
      tags: ['Great food', 'Fast service'],
      orderRef: 'ORD-DT-2347',
      tableRef: 'Table 12',
      orderTotal: 'AED 285',
      photos: [],
      hasContext: true
    },
    {
      id: 'REV-2026-0046',
      customerId: 'CUST-7821',
      customerName: 'Ahmed K.',
      rating: 2,
      sentiment: 'negative',
      comment: 'Food was cold when it arrived. Waited 45 minutes and when the order came, everything was cold. Very disappointed.',
      snippet: 'Food was cold when it arrived. Waited 45 minutes...',
      outlet: 'Marina',
      channel: 'delivery',
      channelLabel: 'Delivery',
      time: '3h ago',
      timeAgo: '3 hours ago',
      date: '2026-02-26 15:30',
      status: 'in-progress',
      priority: 'high',
      ticketStatus: 'open',
      assignedTo: 'Marina Manager',
      tags: ['Cold food', 'Slow service'],
      orderRef: 'ORD-DEL-8934',
      tableRef: null,
      orderTotal: 'AED 145',
      photos: ['food-photo-1.jpg'],
      hasContext: true
    },
    {
      id: 'REV-2026-0045',
      customerId: 'CUST-9012',
      customerName: 'Lisa T.',
      rating: 4,
      sentiment: 'neutral',
      comment: 'Good food overall. The burger was tasty but the fries were a bit soggy. Nice atmosphere though.',
      snippet: 'Good food overall. The burger was tasty but...',
      outlet: 'Mall of Emirates',
      channel: 'receipt-qr',
      channelLabel: 'Receipt QR',
      time: '4h ago',
      timeAgo: '4 hours ago',
      date: '2026-02-26 14:20',
      status: 'new',
      priority: 'normal',
      ticketStatus: null,
      assignedTo: null,
      tags: ['Good food'],
      orderRef: 'ORD-MOE-1234',
      tableRef: 'Table 8',
      orderTotal: 'AED 120',
      photos: [],
      hasContext: true
    },
    {
      id: 'REV-2026-0044',
      customerId: 'CUST-6543',
      customerName: 'Mohammed A.',
      rating: 1,
      sentiment: 'negative',
      comment: 'Worst experience ever! Waiter was rude and the food was terrible. I asked for a refund and they refused. Never coming back!',
      snippet: 'Worst experience ever! Waiter was rude and...',
      outlet: 'Downtown',
      channel: 'online',
      channelLabel: 'Online',
      time: '5h ago',
      timeAgo: '5 hours ago',
      date: '2026-02-26 13:15',
      status: 'new',
      priority: 'high',
      ticketStatus: null,
      assignedTo: null,
      tags: ['Rude staff', 'Bad food', 'Refund'],
      orderRef: 'ORD-ONL-5678',
      tableRef: null,
      orderTotal: 'AED 215',
      photos: [],
      hasContext: true
    },
    {
      id: 'REV-2026-0043',
      customerId: 'CUST-3421',
      customerName: 'Emma R.',
      rating: 5,
      sentiment: 'positive',
      comment: 'Absolutely loved it! The staff was friendly, food came quickly, and everything tasted fresh. Highly recommend!',
      snippet: 'Absolutely loved it! The staff was friendly...',
      outlet: 'JBR',
      channel: 'dine-in-qr',
      channelLabel: 'Dine-in QR',
      time: '6h ago',
      timeAgo: '6 hours ago',
      date: '2026-02-26 12:30',
      status: 'resolved',
      priority: 'normal',
      ticketStatus: null,
      assignedTo: 'Team',
      tags: ['Excellent service', 'Fresh food'],
      orderRef: 'ORD-JBR-9012',
      tableRef: 'Table 5',
      orderTotal: 'AED 340',
      photos: [],
      hasContext: true
    },
    {
      id: 'REV-2026-0042',
      customerId: 'CUST-2198',
      customerName: 'David L.',
      rating: 3,
      sentiment: 'neutral',
      comment: 'Average experience. Food was okay but nothing special. Service could be faster.',
      snippet: 'Average experience. Food was okay but nothing...',
      outlet: 'Marina',
      channel: 'dine-in-qr',
      channelLabel: 'Dine-in QR',
      time: '7h ago',
      timeAgo: '7 hours ago',
      date: '2026-02-26 11:45',
      status: 'new',
      priority: 'normal',
      ticketStatus: null,
      assignedTo: null,
      tags: ['Average'],
      orderRef: 'ORD-MAR-4567',
      tableRef: 'Table 15',
      orderTotal: 'AED 180',
      photos: [],
      hasContext: true
    },
    {
      id: 'REV-2026-0041',
      customerId: 'CUST-5543',
      customerName: 'Fatima H.',
      rating: 2,
      sentiment: 'negative',
      comment: 'Missing items in my delivery order. Called the restaurant but no one answered. Very frustrating!',
      snippet: 'Missing items in my delivery order. Called...',
      outlet: 'Downtown',
      channel: 'delivery',
      channelLabel: 'Delivery',
      time: '8h ago',
      timeAgo: '8 hours ago',
      date: '2026-02-26 10:30',
      status: 'in-progress',
      priority: 'high',
      ticketStatus: 'open',
      assignedTo: 'Downtown Manager',
      tags: ['Missing items', 'Poor communication'],
      orderRef: 'ORD-DEL-7823',
      tableRef: null,
      orderTotal: 'AED 195',
      photos: [],
      hasContext: true
    }
  ];

  // Filter reviews
  const filteredReviews = reviews.filter(review => {
    const matchesSearch = !searchQuery || 
      review.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.orderRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesSearch;
  });

  // Auto-select first review if none selected
  React.useEffect(() => {
    if (!selectedReview && filteredReviews.length > 0) {
      setSelectedReview(filteredReviews[0]);
    }
  }, [filteredReviews]);

  // Get sentiment badge
  const getSentimentBadge = (sentiment: string) => {
    const badges: Record<string, { bg: string; text: string; icon: any }> = {
      'positive': { bg: 'bg-green-100', text: 'text-green-700', icon: ThumbsUp },
      'neutral': { bg: 'bg-gray-100', text: 'text-gray-700', icon: Meh },
      'negative': { bg: 'bg-red-100', text: 'text-red-700', icon: ThumbsDown }
    };
    return badges[sentiment] || { bg: 'bg-gray-100', text: 'text-gray-700', icon: MessageSquare };
  };

  // Get status badge
  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon?: any }> = {
      'new': { bg: 'bg-blue-100', text: 'text-blue-700', icon: Inbox },
      'in-progress': { bg: 'bg-purple-100', text: 'text-purple-700', icon: Activity },
      'resolved': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
      'archived': { bg: 'bg-gray-100', text: 'text-gray-700', icon: Archive }
    };
    return badges[status] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // Get channel icon
  const getChannelIcon = (channel: string) => {
    const icons: Record<string, any> = {
      'dine-in-qr': QrCode,
      'receipt-qr': Receipt,
      'whatsapp': MessageCircle,
      'sms': Smartphone,
      'online': Globe,
      'delivery': Truck
    };
    return icons[channel] || MessageSquare;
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
              <h1 className="text-xl font-bold text-black">Reviews Inbox</h1>
              <p className="text-xs text-gray-600">Centralized feedback & service recovery</p>
            </div>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Search */}
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search reviews, customers, orders..."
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
            <button
              onClick={() => setShowTicketModal(true)}
              className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap"
            >
              <Plus className="w-4 h-4 inline mr-1" />
              Create Ticket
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

              {/* Channel */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Channel: All</option>
                <option>Dine-in QR</option>
                <option>Receipt QR</option>
                <option>SMS</option>
                <option>WhatsApp</option>
                <option>Online</option>
                <option>Delivery</option>
              </select>

              {/* Rating */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Rating: All</option>
                <option>5 Stars</option>
                <option>4 Stars</option>
                <option>3 Stars</option>
                <option>1-2 Stars (Low)</option>
              </select>

              {/* Status */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Status: All</option>
                <option>New</option>
                <option>In Progress</option>
                <option>Resolved</option>
                <option>Archived</option>
              </select>

              {/* Ticket */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Ticket: All</option>
                <option>Has Ticket</option>
                <option>No Ticket</option>
              </select>

              {/* Assignment */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Assignment: All</option>
                <option>Unassigned</option>
                <option>Assigned to Me</option>
                <option>Assigned to Team</option>
              </select>

              {/* Tags */}
              <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>Tags: All</option>
                <option>Food Quality</option>
                <option>Service</option>
                <option>Delivery</option>
                <option>Pricing</option>
                <option>Cleanliness</option>
              </select>

              <button className="ml-auto px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <RefreshCw className="w-4 h-4 inline mr-1" />
                Reset
              </button>
            </div>
          </div>

          {/* Split View - Inbox List + Detail Panel */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Inbox List (Left) */}
            <div className="xl:col-span-5 bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-sm font-bold text-black">Reviews ({filteredReviews.length})</h3>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-gray-200 rounded">
                      <List className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-y-auto" style={{ maxHeight: 'calc(100vh - 400px)' }}>
                <div className="divide-y divide-gray-200">
                  {filteredReviews.map((review) => {
                    const sentimentBadge = getSentimentBadge(review.sentiment);
                    const statusBadge = getStatusBadge(review.status);
                    const ChannelIcon = getChannelIcon(review.channel);
                    const isSelected = selectedReview?.id === review.id;

                    return (
                      <button
                        key={review.id}
                        onClick={() => setSelectedReview(review)}
                        className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                          isSelected ? 'bg-rose-50 border-l-4 border-rose-500' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3 mb-2">
                          {/* Rating Stars */}
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: review.rating }, (_, i) => (
                              <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                            ))}
                            {Array.from({ length: 5 - review.rating }, (_, i) => (
                              <Star key={i + review.rating} className="w-4 h-4 text-gray-300" />
                            ))}
                          </div>

                          {/* Priority Badge */}
                          {review.priority === 'high' && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded-full whitespace-nowrap">
                              High Priority
                            </span>
                          )}
                        </div>

                        {/* Comment Snippet */}
                        <p className="text-sm text-gray-700 mb-2 line-clamp-2">{review.snippet}</p>

                        {/* Meta Info */}
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <Building2 className="w-3.5 h-3.5 text-gray-500" />
                              <span className="text-xs font-semibold text-gray-600">{review.outlet}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <ChannelIcon className="w-3.5 h-3.5 text-gray-500" />
                              <span className="text-xs text-gray-500">{review.channelLabel}</span>
                            </div>
                          </div>
                          <span className="text-xs text-gray-500">{review.time}</span>
                        </div>

                        {/* Tags & Status */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {review.tags.slice(0, 2).map((tag, idx) => (
                              <span
                                key={idx}
                                className={`whitespace-nowrap px-2 py-0.5 text-xs font-semibold rounded ${
                                  review.sentiment === 'positive'
                                    ? 'bg-green-100 text-green-700'
                                    : review.sentiment === 'negative'
                                    ? 'bg-red-100 text-red-700'
                                    : 'bg-gray-100 text-gray-700'
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-1.5">
                            {review.ticketStatus && (
                              <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-bold rounded ${
                                review.ticketStatus === 'open'
                                  ? 'bg-orange-100 text-orange-700'
                                  : 'bg-green-100 text-green-700'
                              }`}>
                                <Ticket className="w-3 h-3 inline mr-0.5" />
                                {review.ticketStatus}
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Detail Panel (Right) */}
            {selectedReview && (
              <div className="xl:col-span-7 bg-white rounded-xl border border-gray-200 overflow-hidden">
                {/* Header */}
                <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                  <div className="flex items-start justify-between mb-3 max-2xl:flex-wrap gap-y-2">
                    <div>
                      <div className="flex items-center gap-3 mb-2 max-2xl:flex-wrap">
                        {/* Rating */}
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: selectedReview.rating }, (_, i) => (
                            <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                          ))}
                          {Array.from({ length: 5 - selectedReview.rating }, (_, i) => (
                            <Star key={i + selectedReview.rating} className="w-5 h-5 text-gray-300" />
                          ))}
                        </div>
                        {/* Customer */}
                        <span className="text-sm font-bold text-black">{selectedReview.customerName}</span>
                        {selectedReview.priority === 'high' && (
                          <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full whitespace-nowrap">
                            High Priority
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-600 max-2xl:flex-wrap">
                        <div className="flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>{selectedReview.outlet}</span>
                        </div>
                        {selectedReview.orderRef && (
                          <div className="flex items-center gap-1">
                            <Receipt className="w-3.5 h-3.5" />
                            <span>{selectedReview.orderRef}</span>
                          </div>
                        )}
                        {selectedReview.tableRef && (
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{selectedReview.tableRef}</span>
                          </div>
                        )}
                        <span>{selectedReview.timeAgo}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 max-2xl:flex-wrap">
                      {/* Status Dropdown */}
                      <select
                        value={selectedReview.status}
                        className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      >
                        <option value="new">New</option>
                        <option value="in-progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="archived">Archived</option>
                      </select>

                      {/* Assign Owner */}
                      <select
                        defaultValue={selectedReview.assignedTo || ''}
                        className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      >
                        <option value="">Assign to...</option>
                        <option value="me">Me</option>
                        <option value="manager">Outlet Manager</option>
                        <option value="team">Team</option>
                      </select>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <button
                      onClick={() => setShowTicketModal(true)}
                      className="px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap"
                    >
                      <Ticket className="w-4 h-4 inline mr-1" />
                      Create Ticket
                    </button>
                    <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                      <Gift className="w-4 h-4 inline mr-1" />
                      Send Apology Offer
                    </button>
                    <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                      <MessageCircle className="w-4 h-4 inline mr-1" />
                      Reply
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="border-b border-gray-200">
                  <div className="flex items-center px-4 sm:px-6 overflow-x-auto">
                    {[
                      { id: 'review', label: 'Review', icon: MessageSquare },
                      { id: 'context', label: 'Context', icon: Info },
                      { id: 'actions', label: 'Actions', icon: ClipboardList },
                      { id: 'ticket', label: 'Ticket', icon: Ticket },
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
                <div className="p-4 sm:p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 520px)' }}>
                  {/* Review Tab */}
                  {detailTab === 'review' && (
                    <div className="space-y-6">
                      {/* Full Comment */}
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase mb-2">Full Review</div>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="text-sm text-gray-800 leading-relaxed">{selectedReview.comment}</p>
                        </div>
                      </div>

                      {/* Tags */}
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase mb-2">Tags</div>
                        <div className="flex flex-wrap gap-2">
                          {selectedReview.tags.map((tag: string, idx: number) => (
                            <span
                              key={idx}
                              className={`px-3 py-1.5 text-sm font-semibold rounded-lg ${
                                selectedReview.sentiment === 'positive'
                                  ? 'bg-green-100 text-green-700'
                                  : selectedReview.sentiment === 'negative'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-gray-100 text-gray-700'
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Photos */}
                      {selectedReview.photos.length > 0 && (
                        <div>
                          <div className="text-xs font-bold text-gray-500 uppercase mb-2">Photos</div>
                          <div className="grid grid-cols-3 gap-3">
                            {selectedReview.photos.map((photo: string, idx: number) => (
                              <div key={idx} className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                                <Image className="w-8 h-8 text-gray-400" />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Context Tab */}
                  {detailTab === 'context' && (
                    <div className="space-y-6">
                      {/* Order Summary */}
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <div className="text-sm font-bold text-black mb-3">Order Summary</div>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Order ID</span>
                            <span className="font-semibold text-black">{selectedReview.orderRef}</span>
                          </div>
                          {selectedReview.tableRef && (
                            <div className="flex items-center justify-between">
                              <span className="text-gray-600">Table</span>
                              <span className="font-semibold text-black">{selectedReview.tableRef}</span>
                            </div>
                          )}
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Total</span>
                            <span className="font-bold text-black">{selectedReview.orderTotal}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Date/Time</span>
                            <span className="font-semibold text-black">{selectedReview.date}</span>
                          </div>
                        </div>
                      </div>

                      {/* Items */}
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase mb-2">Order Items</div>
                        <div className="space-y-2">
                          {[
                            { name: 'Margherita Pizza', qty: 1, price: 'AED 65' },
                            { name: 'Caesar Salad', qty: 1, price: 'AED 45' },
                            { name: 'Iced Latte', qty: 2, price: 'AED 30' }
                          ].map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                              <div className="flex items-center gap-3">
                                <Utensils className="w-4 h-4 text-gray-500" />
                                <div>
                                  <div className="text-sm font-semibold text-black">{item.name}</div>
                                  <div className="text-xs text-gray-500">Qty: {item.qty}</div>
                                </div>
                              </div>
                              <span className="text-sm font-bold text-black">{item.price}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Staff Info */}
                      <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                        <div className="text-sm font-bold text-black mb-2">Staff Info</div>
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Waiter</span>
                            <span className="font-semibold text-black">John D.</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Cashier</span>
                            <span className="font-semibold text-black">Sarah M.</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Actions Tab */}
                  {detailTab === 'actions' && (
                    <div className="space-y-6">
                      {/* Internal Notes */}
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase mb-2">Internal Notes</div>
                        <div className="space-y-3">
                          <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-blue-500">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-bold text-gray-700">Manager assigned ticket</span>
                              <span className="text-xs text-gray-500">2h ago</span>
                            </div>
                            <p className="text-sm text-gray-700">Following up with kitchen team about cold food complaint.</p>
                          </div>
                        </div>
                      </div>

                      {/* Add Note */}
                      <div>
                        <textarea
                          placeholder="Add internal note..."
                          rows={4}
                          className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        />
                        <button className="mt-2 px-4 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                          Add Note
                        </button>
                      </div>

                      {/* Follow-up Tasks */}
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase mb-2">Follow-up Tasks</div>
                        <div className="space-y-2">
                          {[
                            { task: 'Call customer for apology', status: 'pending' },
                            { task: 'Issue AED 50 voucher', status: 'completed' }
                          ].map((item, idx) => (
                            <label key={idx} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50">
                              <input
                                type="checkbox"
                                checked={item.status === 'completed'}
                                className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                              />
                              <span className={`text-sm ${item.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-700 font-semibold'}`}>
                                {item.task}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Ticket Tab */}
                  {detailTab === 'ticket' && (
                    <div className="space-y-6">
                      {selectedReview.ticketStatus ? (
                        <>
                          <div className="bg-gradient-to-br from-orange-50 to-rose-50 rounded-lg p-5 border-2 border-orange-200">
                            <div className="flex items-center justify-between mb-3">
                              <div className="text-sm font-bold text-black">Ticket #TKT-2026-0234</div>
                              <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full whitespace-nowrap">
                                Open
                              </span>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Type</span>
                                <span className="font-semibold text-black">Food Quality</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Severity</span>
                                <span className="font-semibold text-red-600">High</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Assigned</span>
                                <span className="font-semibold text-black">{selectedReview.assignedTo}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">SLA Target</span>
                                <span className="font-semibold text-black">2 hours</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Time Remaining</span>
                                <span className="font-bold text-orange-600">45 minutes</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <div className="text-xs font-bold text-gray-500 uppercase mb-2">Ticket Timeline</div>
                            <div className="space-y-3">
                              <div className="flex gap-3">
                                <div className="w-2 h-2 mt-1.5 bg-blue-500 rounded-full" />
                                <div className="flex-1 min-w-0">
                                  <div className="text-sm font-semibold text-black">Ticket created</div>
                                  <div className="text-xs text-gray-500">3 hours ago</div>
                                </div>
                              </div>
                              <div className="flex gap-3">
                                <div className="w-2 h-2 mt-1.5 bg-purple-500 rounded-full" />
                                <div className="flex-1 min-w-0">
                                  <div className="text-sm font-semibold text-black">Assigned to Marina Manager</div>
                                  <div className="text-xs text-gray-500">2 hours ago</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="text-center py-12">
                          <Ticket className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                          <h3 className="text-lg font-bold text-gray-700 mb-2">No Ticket Created</h3>
                          <p className="text-sm text-gray-500 mb-4">This review doesn't have an associated ticket yet.</p>
                          <button
                            onClick={() => setShowTicketModal(true)}
                            className="px-5 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap"
                          >
                            Create Ticket
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Audit Tab */}
                  {detailTab === 'audit' && (
                    <div className="space-y-4">
                      <div className="text-xs font-bold text-gray-500 uppercase mb-2">Change History</div>
                      <div className="space-y-3">
                        {[
                          { action: 'Status changed to In Progress', user: 'Marina Manager', time: '2h ago' },
                          { action: 'Assigned to Marina Manager', user: 'System', time: '3h ago' },
                          { action: 'Review received', user: 'System', time: '3h ago' }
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
            )}
          </div>
        </div>
      </div>

      {/* Create Ticket Modal */}
      {showTicketModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <h2 className="text-xl font-bold text-black min-w-0">Create Service Recovery Ticket</h2>
                <button
                  onClick={() => setShowTicketModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Ticket Type</label>
                  <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                    <option>Food Quality</option>
                    <option>Service</option>
                    <option>Delivery Issue</option>
                    <option>Payment/Billing</option>
                    <option>Hygiene</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Severity</label>
                  <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Assign To</label>
                  <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                    <option>Outlet Manager</option>
                    <option>Customer Care Team</option>
                    <option>Kitchen Manager</option>
                    <option>Delivery Manager</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">SLA Target</label>
                  <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                    <option>1 hour</option>
                    <option>2 hours</option>
                    <option>4 hours</option>
                    <option>24 hours</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Action Plan</label>
                <textarea
                  rows={3}
                  placeholder="Describe the action plan..."
                  className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Internal Notes</label>
                <textarea
                  rows={3}
                  placeholder="Add internal notes..."
                  className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>

              <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-200">
                <div className="flex items-start gap-3">
                  <Gift className="w-5 h-5 text-amber-600 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-black mb-2">Compensation (Optional)</div>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Offer compensation</span>
                      </label>
                      <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                        <option>AED 25 Wallet Credit</option>
                        <option>AED 50 Voucher</option>
                        <option>500 Bonus Points</option>
                        <option>20% Off Next Order</option>
                      </select>
                      <div className="text-xs text-amber-700">⚠️ Requires manager approval</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => setShowTicketModal(false)}
                className="px-5 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowTicketModal(false)}
                className="px-5 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap"
              >
                Create Ticket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
