import React, { useState } from 'react';
import {
  ArrowLeft, Plus, Search, Filter, Download, Upload, Save, Eye, History,
  TrendingUp, TrendingDown, Target, DollarSign, AlertTriangle, Send,
  Settings, Edit, Copy, XCircle, MoreVertical, Check, X, Clock,
  Building2, Users, FileText, UserCheck, Gift, MessageSquare, Mail,
  Shield, Bell, Info, ChevronRight, ChevronDown, RefreshCw, Play,
  PlayCircle, Pause, Archive, Calendar, CalendarDays, Zap, Star,
  BarChart3, Activity, TestTube, Share2, Phone, Smartphone, MessageCircle,
  CheckCircle, TrendingUpIcon, Package, Tag, Ticket, Award, Sparkles,
  Radio, Link2, Globe, Timer, CloudOff, CloudCheck, MousePointerClick,
  Receipt, Layers, Sliders, List, Grid3x3, CreditCard, Wallet,
  AlertCircle, ShieldCheck, Lock, Unlock, Bot, Workflow, GitBranch
} from 'lucide-react';

interface CampaignsScreenProps {
  onBack: () => void;
}

export function CampaignsScreen({ onBack }: CampaignsScreenProps) {
  const [view, setView] = useState<'list' | 'create' | 'automation'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'draft' | 'scheduled' | 'running' | 'completed' | 'paused'>('all');
  const [selectedCampaign, setSelectedCampaign] = useState<any | null>(null);
  const [showDrawer, setShowDrawer] = useState(false);
  
  // Create campaign wizard state
  const [wizardStep, setWizardStep] = useState(1);
  const [campaignName, setCampaignName] = useState('');
  const [campaignObjective, setCampaignObjective] = useState<'win-back' | 'upsell' | 'awareness'>('win-back');
  const [selectedChannels, setSelectedChannels] = useState<string[]>(['whatsapp']);
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [messageText, setMessageText] = useState('');
  const [attachedOffer, setAttachedOffer] = useState<string | null>(null);

  // Mock data - KPIs
  const kpiData = [
    { label: 'Active Campaigns', value: '12', icon: Radio, color: 'green' },
    { label: 'Scheduled', value: '5', icon: Calendar, color: 'blue' },
    { label: 'Sent (MTD)', value: '47.2K', icon: Send, color: 'purple' },
    { label: 'Delivery Rate', value: '94.7%', icon: CheckCircle, color: 'teal' },
    { label: 'Redemption Rate', value: '18.3%', icon: Target, color: 'rose' },
    { label: 'Revenue (MTD)', value: 'AED 284K', icon: DollarSign, color: 'amber' }
  ];

  // Mock data - Campaigns
  const campaigns = [
    {
      id: 'CAM-2026-0012',
      name: 'Weekend Special - BOGO Campaign',
      channels: ['whatsapp', 'sms'],
      audienceSize: 12458,
      scheduled: '2026-02-28 09:00',
      status: 'Scheduled',
      deliveryRate: null,
      ctr: null,
      redemptions: null,
      revenue: null,
      objective: 'Upsell',
      offer: 'BOGO Burger Deal',
      outlets: 'All Outlets'
    },
    {
      id: 'CAM-2026-0011',
      name: 'Win-back Lapsed Customers',
      channels: ['email', 'whatsapp'],
      audienceSize: 3247,
      scheduled: '2026-02-24 10:00',
      status: 'Running',
      deliveryRate: 96.2,
      ctr: 24.5,
      redemptions: 187,
      revenue: 'AED 18.4K',
      objective: 'Win-back',
      offer: 'AED 25 Wallet Credit',
      outlets: 'All Outlets'
    },
    {
      id: 'CAM-2026-0010',
      name: 'Gold Tier - Happy Hour Announcement',
      channels: ['whatsapp'],
      audienceSize: 1834,
      scheduled: '2026-02-23 15:30',
      status: 'Completed',
      deliveryRate: 98.1,
      ctr: 32.8,
      redemptions: 421,
      revenue: 'AED 42.3K',
      objective: 'Awareness',
      offer: 'Happy Hour 30% Off',
      outlets: 'Downtown, Marina'
    },
    {
      id: 'CAM-2026-0009',
      name: 'New Menu Launch - VIP Preview',
      channels: ['email', 'whatsapp', 'sms'],
      audienceSize: 892,
      scheduled: '2026-02-20 12:00',
      status: 'Completed',
      deliveryRate: 97.5,
      ctr: 41.2,
      redemptions: 267,
      revenue: 'AED 31.8K',
      objective: 'Awareness',
      offer: 'Free Appetizer',
      outlets: 'All Outlets'
    },
    {
      id: 'CAM-2026-0008',
      name: 'Birthday Rewards - February Batch',
      channels: ['whatsapp'],
      audienceSize: 567,
      scheduled: '2026-02-01 09:00',
      status: 'Completed',
      deliveryRate: 95.8,
      ctr: 52.3,
      redemptions: 234,
      revenue: 'AED 21.5K',
      objective: 'Upsell',
      offer: 'Birthday Bonus 500 Points',
      outlets: 'All Outlets'
    },
    {
      id: 'CAM-2026-0007',
      name: 'Ramadan Pre-Launch Survey',
      channels: ['email'],
      audienceSize: 8945,
      scheduled: '2026-02-15 10:00',
      status: 'Paused',
      deliveryRate: 94.3,
      ctr: 18.7,
      redemptions: null,
      revenue: null,
      objective: 'Awareness',
      offer: null,
      outlets: 'All Outlets'
    },
    {
      id: 'CAM-2026-0006',
      name: 'Draft - Valentine Day Special',
      channels: ['whatsapp', 'sms'],
      audienceSize: 0,
      scheduled: null,
      status: 'Draft',
      deliveryRate: null,
      ctr: null,
      redemptions: null,
      revenue: null,
      objective: 'Upsell',
      offer: 'Couple Dinner AED 199',
      outlets: 'All Outlets'
    }
  ];

  // Filter campaigns
  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = !searchQuery || 
      campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || 
      campaign.status.toLowerCase() === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  // Get status badge
  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon?: any }> = {
      'Running': { bg: 'bg-green-100', text: 'text-green-700', icon: Radio },
      'Scheduled': { bg: 'bg-blue-100', text: 'text-blue-700', icon: Clock },
      'Completed': { bg: 'bg-gray-100', text: 'text-gray-700', icon: CheckCircle },
      'Paused': { bg: 'bg-orange-100', text: 'text-orange-700', icon: Pause },
      'Draft': { bg: 'bg-amber-100', text: 'text-amber-700', icon: Edit }
    };
    return badges[status] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // Get channel icon
  const getChannelIcon = (channel: string) => {
    const icons: Record<string, any> = {
      'whatsapp': MessageCircle,
      'sms': Smartphone,
      'email': Mail
    };
    return icons[channel] || MessageSquare;
  };

  // CAMPAIGNS LIST SCREEN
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
                <h1 className="text-xl font-bold text-black">Campaigns</h1>
                <p className="text-xs text-gray-600">Marketing & retention messaging</p>
              </div>
            </div>

            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              {/* Search */}
              <div className="relative max-sm:w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search campaigns..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-64 pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>

              <button
                onClick={() => setView('automation')}
                className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                <Workflow className="w-4 h-4 inline mr-1" />
                Automation
              </button>
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <FileText className="w-4 h-4 inline mr-1" />
                Templates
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
                New Campaign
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
                  <option value="scheduled">Scheduled</option>
                  <option value="running">Running</option>
                  <option value="completed">Completed</option>
                  <option value="paused">Paused</option>
                </select>

                {/* Channel */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Channel: All</option>
                  <option>WhatsApp</option>
                  <option>SMS</option>
                  <option>Email</option>
                </select>

                {/* Audience */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Audience: All</option>
                  <option>VIP Segment</option>
                  <option>At-Risk</option>
                  <option>Champions</option>
                  <option>Gold Tier</option>
                  <option>Platinum Tier</option>
                </select>

                {/* Offer */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Offer: All</option>
                  <option>With Offer</option>
                  <option>No Offer</option>
                </select>

                {/* Outlet */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Outlet: All</option>
                  <option>Downtown</option>
                  <option>Marina</option>
                  <option>Mall of Emirates</option>
                </select>

                {/* Date Range */}
                <input
                  type="date"
                  className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
                <span className="text-sm text-gray-500">to</span>
                <input
                  type="date"
                  className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />

                <button className="ml-auto px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <RefreshCw className="w-4 h-4 inline mr-1" />
                  Reset
                </button>
              </div>
            </div>

            {/* Campaigns Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px]">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Campaign Name
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Channels
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Audience
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Scheduled
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Delivery
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        CTR
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Redemptions
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Revenue
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredCampaigns.map((campaign) => {
                      const statusBadge = getStatusBadge(campaign.status);
                      const StatusIcon = statusBadge.icon;

                      return (
                        <tr
                          key={campaign.id}
                          className="hover:bg-gray-50 cursor-pointer"
                          onClick={() => {
                            setSelectedCampaign(campaign);
                            setShowDrawer(true);
                          }}
                        >
                          <td className="px-4 py-3">
                            <div className="text-sm font-bold text-black">{campaign.name}</div>
                            <div className="text-xs text-gray-500">{campaign.id}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1">
                              {campaign.channels.map((channel, idx) => {
                                const ChannelIcon = getChannelIcon(channel);
                                return (
                                  <div
                                    key={idx}
                                    className="p-1.5 bg-gray-100 rounded"
                                    title={channel}
                                  >
                                    <ChannelIcon className="w-3.5 h-3.5 text-gray-600" />
                                  </div>
                                );
                              })}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <div className="text-sm font-bold text-black">
                              {campaign.audienceSize > 0 ? campaign.audienceSize.toLocaleString() : '-'}
                            </div>
                            <div className="text-xs text-gray-500">recipients</div>
                          </td>
                          <td className="px-4 py-3">
                            {campaign.scheduled ? (
                              <div className="text-xs text-gray-700">
                                <div>{campaign.scheduled.split(' ')[0]}</div>
                                <div className="text-gray-500">{campaign.scheduled.split(' ')[1]}</div>
                              </div>
                            ) : (
                              <span className="text-xs text-gray-400">Not scheduled</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${statusBadge.bg} ${statusBadge.text} text-xs font-bold rounded-full`}>
                              {StatusIcon && <StatusIcon className="w-3 h-3" />}
                              {campaign.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {campaign.deliveryRate !== null ? (
                              <div>
                                <div className="text-sm font-bold text-black">{campaign.deliveryRate}%</div>
                                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                                  <div
                                    className="bg-teal-500 h-1.5 rounded-full"
                                    style={{ width: `${campaign.deliveryRate}%` }}
                                  />
                                </div>
                              </div>
                            ) : (
                              <span className="text-xs text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            {campaign.ctr !== null ? (
                              <div className="text-sm font-bold text-purple-600">{campaign.ctr}%</div>
                            ) : (
                              <span className="text-xs text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            {campaign.redemptions !== null ? (
                              <div className="text-sm font-bold text-rose-600">{campaign.redemptions}</div>
                            ) : (
                              <span className="text-xs text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right">
                            {campaign.revenue ? (
                              <div className="text-sm font-bold text-green-600">{campaign.revenue}</div>
                            ) : (
                              <span className="text-xs text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedCampaign(campaign);
                                  setShowDrawer(true);
                                }}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                                title="View details"
                              >
                                <Eye className="w-4 h-4 text-gray-600" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                }}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                                title="Duplicate campaign"
                              >
                                <Copy className="w-4 h-4 text-gray-600" />
                              </button>
                              {campaign.status === 'Running' && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                  }}
                                  className="p-1.5 hover:bg-gray-100 rounded-lg"
                                  title="Pause campaign"
                                >
                                  <Pause className="w-4 h-4 text-orange-600" />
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
                  Showing <span className="font-bold text-black">{filteredCampaigns.length}</span> of{' '}
                  <span className="font-bold text-black">{campaigns.length}</span> campaigns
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

        {/* Right Drawer - Campaign Details */}
        {showDrawer && selectedCampaign && (
          <div className="fixed inset-0 bg-black/50 z-40 flex justify-end">
            <div className="w-[520px] bg-white shadow-2xl overflow-y-auto max-w-full">
              {/* Drawer Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 z-10">
                <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                  <h2 className="text-xl font-bold text-black min-w-0">Campaign Details</h2>
                  <button
                    onClick={() => setShowDrawer(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-500">{selectedCampaign.id}</span>
                  {(() => {
                    const badge = getStatusBadge(selectedCampaign.status);
                    const Icon = badge.icon;
                    return (
                      <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${badge.bg} ${badge.text} text-xs font-bold rounded-full`}>
                        {Icon && <Icon className="w-3 h-3" />}
                        {selectedCampaign.status}
                      </span>
                    );
                  })()}
                </div>
              </div>

              {/* Drawer Content */}
              <div className="p-4 sm:p-6 space-y-6">
                {/* Campaign Name */}
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">{selectedCampaign.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full whitespace-nowrap">
                      {selectedCampaign.objective}
                    </span>
                    <span className="text-xs text-gray-600">{selectedCampaign.outlets}</span>
                  </div>
                </div>

                {/* Channels */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs font-bold text-gray-500 uppercase mb-3">Channels</div>
                  <div className="flex items-center gap-3">
                    {selectedCampaign.channels.map((channel: string, idx: number) => {
                      const ChannelIcon = getChannelIcon(channel);
                      return (
                        <div key={idx} className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200">
                          <ChannelIcon className="w-4 h-4 text-gray-600" />
                          <span className="text-sm font-semibold text-black capitalize">{channel}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Audience */}
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase mb-2">Audience</div>
                  <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                    <div className="text-2xl sm:text-3xl font-bold text-black mb-1">
                      {selectedCampaign.audienceSize.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Total Recipients</div>
                  </div>
                </div>

                {/* Schedule */}
                {selectedCampaign.scheduled && (
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Schedule</div>
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span>{selectedCampaign.scheduled}</span>
                    </div>
                  </div>
                )}

                {/* Offer Attached */}
                {selectedCampaign.offer && (
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Offer Attached</div>
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border-2 border-green-200">
                      <Gift className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-semibold text-black">{selectedCampaign.offer}</span>
                    </div>
                  </div>
                )}

                {/* Performance Metrics */}
                {selectedCampaign.status !== 'Draft' && selectedCampaign.status !== 'Scheduled' && (
                  <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-lg p-5">
                    <div className="text-xs font-bold text-gray-500 uppercase mb-4">Performance</div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-teal-600">
                          {selectedCampaign.deliveryRate ? `${selectedCampaign.deliveryRate}%` : '-'}
                        </div>
                        <div className="text-xs text-gray-600">Delivery Rate</div>
                      </div>
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-purple-600">
                          {selectedCampaign.ctr ? `${selectedCampaign.ctr}%` : '-'}
                        </div>
                        <div className="text-xs text-gray-600">Click Rate</div>
                      </div>
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-rose-600">
                          {selectedCampaign.redemptions || '-'}
                        </div>
                        <div className="text-xs text-gray-600">Redemptions</div>
                      </div>
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-green-600">
                          {selectedCampaign.revenue || '-'}
                        </div>
                        <div className="text-xs text-gray-600">Revenue</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200 max-sm:flex-wrap">
                  {selectedCampaign.status === 'Draft' && (
                    <>
                      <button className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                        <Edit className="w-4 h-4 inline mr-1" />
                        Edit Campaign
                      </button>
                      <button className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                        <Send className="w-4 h-4 inline mr-1" />
                        Launch
                      </button>
                    </>
                  )}
                  {selectedCampaign.status !== 'Draft' && (
                    <>
                      <button className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap">
                        <BarChart3 className="w-4 h-4 inline mr-1" />
                        View Analytics
                      </button>
                      <button className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                        <Copy className="w-4 h-4 inline mr-1" />
                        Duplicate
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // AUTOMATION JOURNEYS SCREEN
  if (view === 'automation') {
    const automations = [
      { id: 'AUTO-001', name: 'Birthday Reward', status: 'Active', trigger: 'Birthday date', sent: 234, active: true },
      { id: 'AUTO-002', name: 'Welcome Series', status: 'Active', trigger: 'New customer signup', sent: 1456, active: true },
      { id: 'AUTO-003', name: 'Win-back 30 Days', status: 'Active', trigger: 'No visit 30 days', sent: 892, active: true },
      { id: 'AUTO-004', name: 'Win-back 60 Days', status: 'Active', trigger: 'No visit 60 days', sent: 567, active: true },
      { id: 'AUTO-005', name: 'Post-Visit Feedback', status: 'Active', trigger: 'After visit', sent: 3421, active: true },
      { id: 'AUTO-006', name: 'Points Expiring', status: 'Paused', trigger: 'Points expire in 7 days', sent: 123, active: false }
    ];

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
                <h1 className="text-xl font-bold text-black">Automation Journeys</h1>
                <p className="text-xs text-gray-600">Triggered messaging workflows</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap">
                <Plus className="w-4 h-4 inline mr-1" />
                New Automation
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-0 w-full overflow-y-auto">
          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {automations.map((automation) => (
                <div key={automation.id} className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <Bot className="w-6 h-6 text-purple-600" />
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={automation.active}
                        className="sr-only peer"
                        readOnly
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-rose-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#F43F5E]"></div>
                    </label>
                  </div>

                  <h3 className="text-lg font-bold text-black mb-2">{automation.name}</h3>
                  <div className="text-xs text-gray-500 mb-4">{automation.id}</div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-2">
                      <Zap className="w-4 h-4 text-amber-600 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-gray-500">Trigger</div>
                        <div className="text-sm text-gray-700">{automation.trigger}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Send className="w-4 h-4 text-blue-600 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-gray-500">Sent (MTD)</div>
                        <div className="text-sm font-bold text-black">{automation.sent}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 max-sm:flex-wrap">
                    <button className="flex-1 px-3 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                      <Edit className="w-3 h-3 inline mr-1" />
                      Edit
                    </button>
                    <button className="flex-1 px-3 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                      <BarChart3 className="w-3 h-3 inline mr-1" />
                      Stats
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CREATE CAMPAIGN WIZARD
  const totalSteps = 5;
  const stepLabels = ['Details', 'Audience', 'Message', 'Schedule', 'Review'];

  return (
    <div className="flex flex-col h-dvh bg-gray-50">
      {/* Sticky Header */}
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
              <h1 className="text-xl font-bold text-black">New Campaign</h1>
              <p className="text-xs text-gray-600">Step {wizardStep} of {totalSteps}: {stepLabels[wizardStep - 1]}</p>
            </div>
          </div>

          {/* Stepper */}
          <div className="flex items-center gap-2">
            {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
              <React.Fragment key={step}>
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm transition-colors ${
                    step === wizardStep
                      ? 'bg-[#F43F5E] text-white'
                      : step < wizardStep
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {step < wizardStep ? <Check className="w-5 h-5" /> : step}
                </div>
                {step < totalSteps && (
                  <div className={`w-12 h-1 rounded ${step < wizardStep ? 'bg-green-500' : 'bg-gray-200'}`} />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <Save className="w-4 h-4 inline mr-1" />
              Save Draft
            </button>
            {wizardStep < totalSteps ? (
              <button
                onClick={() => setWizardStep(wizardStep + 1)}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap"
              >
                Next Step
                <ChevronRight className="w-4 h-4 inline ml-1" />
              </button>
            ) : (
              <button className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap">
                <Send className="w-4 h-4 inline mr-1" />
                Launch Campaign
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 w-full overflow-y-auto">
        <div className="p-4 sm:p-6">
          {/* STEP 1: Campaign Details */}
          {wizardStep === 1 && (
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-black mb-6">Campaign Details</h2>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-6 space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Campaign Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={campaignName}
                        onChange={(e) => setCampaignName(e.target.value)}
                        placeholder="e.g., Weekend Special Promotion"
                        className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Campaign Objective <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={campaignObjective}
                        onChange={(e) => setCampaignObjective(e.target.value as any)}
                        className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      >
                        <option value="win-back">Win-back</option>
                        <option value="upsell">Upsell</option>
                        <option value="awareness">Awareness</option>
                      </select>
                    </div>
                  </div>

                  <div className="lg:col-span-3">
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Outlet Scope
                    </label>
                    <select className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>All Outlets</option>
                      <option>Downtown</option>
                      <option>Marina</option>
                      <option>Mall of Emirates</option>
                    </select>
                  </div>

                  <div className="lg:col-span-3">
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Channels <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="checkbox"
                          checked={selectedChannels.includes('whatsapp')}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedChannels([...selectedChannels, 'whatsapp']);
                            } else {
                              setSelectedChannels(selectedChannels.filter(c => c !== 'whatsapp'));
                            }
                          }}
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <MessageCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-semibold text-gray-700">WhatsApp</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="checkbox"
                          checked={selectedChannels.includes('sms')}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedChannels([...selectedChannels, 'sms']);
                            } else {
                              setSelectedChannels(selectedChannels.filter(c => c !== 'sms'));
                            }
                          }}
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <Smartphone className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-semibold text-gray-700">SMS</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="checkbox"
                          checked={selectedChannels.includes('email')}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedChannels([...selectedChannels, 'email']);
                            } else {
                              setSelectedChannels(selectedChannels.filter(c => c !== 'email'));
                            }
                          }}
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <Mail className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-semibold text-gray-700">Email</span>
                      </label>
                    </div>
                  </div>

                  <div className="lg:col-span-12">
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Internal notes about this campaign..."
                      className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Audience */}
          {wizardStep === 2 && (
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                {/* Segment Builder */}
                <div className="xl:col-span-8">
                  <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                    <h2 className="text-xl font-bold text-black mb-6">Select Audience</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Saved Segment
                        </label>
                        <select
                          value={selectedSegment}
                          onChange={(e) => setSelectedSegment(e.target.value)}
                          className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        >
                          <option value="all">All Customers</option>
                          <option value="vip">VIP Diners</option>
                          <option value="at-risk">At-Risk Customers</option>
                          <option value="champions">Champions</option>
                          <option value="lapsed-30">Lapsed 30 Days</option>
                          <option value="lapsed-60">Lapsed 60 Days</option>
                          <option value="new">New Customers</option>
                          <option value="high-spenders">High Spenders</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Tier Filter
                        </label>
                        <div className="flex gap-2 max-sm:flex-wrap">
                          <button className="flex-1 px-4 py-3 text-sm font-semibold border border-gray-200 rounded-lg hover:border-rose-300 hover:bg-rose-50 whitespace-nowrap">
                            Silver
                          </button>
                          <button className="flex-1 px-4 py-3 text-sm font-semibold border border-gray-200 rounded-lg hover:border-rose-300 hover:bg-rose-50 whitespace-nowrap">
                            Gold
                          </button>
                          <button className="flex-1 px-4 py-3 text-sm font-semibold border-2 border-rose-300 bg-rose-50 rounded-lg whitespace-nowrap">
                            Platinum
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Exclusions
                        </label>
                        <div className="space-y-2">
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                            />
                            <span className="text-sm text-gray-700">Exclude opted-out customers</span>
                          </label>
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                            />
                            <span className="text-sm text-gray-700">Exclude recently contacted (last 7 days)</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Audience Preview */}
                <div className="xl:col-span-4">
                  <div className="bg-gradient-to-br from-purple-50 to-rose-50 rounded-xl border-2 border-purple-200 p-4 sm:p-6 sticky top-6">
                    <h3 className="text-lg font-bold text-black mb-4">Audience Preview</h3>
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4">
                        <div className="text-2xl sm:text-3xl font-bold text-black mb-1">12,458</div>
                        <div className="text-sm text-gray-600">Estimated Recipients</div>
                      </div>

                      <div className="bg-white rounded-lg p-4">
                        <div className="text-sm font-bold text-gray-500 mb-2">Consent Coverage</div>
                        <div className="space-y-2">
                          <div>
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="text-gray-600">WhatsApp</span>
                              <span className="font-bold text-green-600">87.3%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-green-500 h-2 rounded-full" style={{ width: '87.3%' }} />
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="text-gray-600">SMS</span>
                              <span className="font-bold text-blue-600">92.1%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92.1%' }} />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-4">
                        <div className="text-sm font-bold text-gray-500 mb-2">Sample Recipients</div>
                        <div className="space-y-1 text-xs text-gray-700">
                          <div>Sarah Johnson</div>
                          <div>Ahmed Ali</div>
                          <div>Maria Garcia</div>
                          <div>James Wilson</div>
                          <div>Fatima Hassan</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Message & Offer */}
          {wizardStep === 3 && (
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                {/* Message Composer */}
                <div className="xl:col-span-8">
                  <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                    <h2 className="text-xl font-bold text-black mb-6">Message & Offer</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Message Template
                        </label>
                        <select className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                          <option>Win-back Template</option>
                          <option>Promotional Template</option>
                          <option>Birthday Template</option>
                          <option>Custom Message</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Message Text
                        </label>
                        <textarea
                          value={messageText}
                          onChange={(e) => setMessageText(e.target.value)}
                          rows={6}
                          placeholder="Hi {{first_name}}, we miss you! Come back and enjoy our special offer..."
                          className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] resize-none"
                        />
                        <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                          <Info className="w-3 h-3" />
                          <span>Available tokens: {`{{first_name}}, {{points_balance}}, {{last_visit}}, {{favorite_item}}`}</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Trackable Link
                        </label>
                        <input
                          type="text"
                          placeholder="https://dashdine.app/offer/..."
                          className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Offer Attachment */}
                <div className="xl:col-span-4">
                  <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                    <h3 className="text-lg font-bold text-black mb-4">Attach Offer</h3>
                    <div className="space-y-3">
                      <button className="w-full p-4 text-left border-2 border-dashed border-gray-300 rounded-lg hover:border-rose-400 hover:bg-rose-50 transition-all">
                        <div className="flex items-center gap-3">
                          <Gift className="w-5 h-5 text-gray-400" />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-bold text-gray-700">Select Offer</div>
                            <div className="text-xs text-gray-500">From Offer Builder</div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </div>
                      </button>

                      <div className="text-center text-sm text-gray-500 py-2">OR</div>

                      <div className="space-y-2">
                        <button className="w-full p-3 text-left border border-gray-200 rounded-lg hover:border-rose-300 hover:bg-rose-50">
                          <div className="flex items-center gap-2">
                            <Wallet className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-semibold text-gray-700">Grant Wallet Credit</span>
                          </div>
                        </button>
                        <button className="w-full p-3 text-left border border-gray-200 rounded-lg hover:border-rose-300 hover:bg-rose-50">
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-amber-600" />
                            <span className="text-sm font-semibold text-gray-700">Grant Bonus Points</span>
                          </div>
                        </button>
                        <button className="w-full p-3 text-left border border-gray-200 rounded-lg hover:border-rose-300 hover:bg-rose-50">
                          <div className="flex items-center gap-2">
                            <Ticket className="w-4 h-4 text-green-600" />
                            <span className="text-sm font-semibold text-gray-700">Gift Card Code</span>
                          </div>
                        </button>
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Redemption Window
                        </label>
                        <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                          <option>7 days</option>
                          <option>14 days</option>
                          <option>30 days</option>
                          <option>No expiry</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Schedule & Compliance */}
          {wizardStep === 4 && (
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Schedule */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                  <h2 className="text-xl font-bold text-black mb-6">Schedule</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="flex items-center gap-2 mb-4">
                        <input
                          type="radio"
                          name="schedule"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm font-semibold text-gray-700">Send Now</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="schedule"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm font-semibold text-gray-700">Schedule for Later</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-gray-600 mb-2">Date</label>
                        <input
                          type="date"
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-600 mb-2">Time</label>
                        <input
                          type="time"
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        />
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-start gap-2">
                        <Info className="w-4 h-4 text-blue-600 mt-0.5" />
                        <div className="text-xs text-blue-800">
                          Messages will respect quiet hours (9 AM - 9 PM) and outlet timezones automatically.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compliance */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                  <h2 className="text-xl font-bold text-black mb-6">Compliance</h2>
                  <div className="space-y-4">
                    <label className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E] mt-0.5"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-black">Consent required</div>
                        <div className="text-xs text-gray-600">Only send to customers who opted in</div>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E] mt-0.5"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-black">Auto-append opt-out text</div>
                        <div className="text-xs text-gray-600">Add "Reply STOP to unsubscribe"</div>
                      </div>
                    </label>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Cooldown Rule
                      </label>
                      <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                        <option>No cooldown</option>
                        <option>3 days minimum</option>
                        <option>7 days minimum</option>
                        <option>14 days minimum</option>
                      </select>
                      <p className="text-xs text-gray-500 mt-1">
                        Don't message same customer too frequently
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Review & Launch */}
          {wizardStep === 5 && (
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                {/* Summary */}
                <div className="xl:col-span-8">
                  <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                    <h2 className="text-2xl font-bold text-black mb-6">Review Campaign</h2>
                    
                    <div className="space-y-6">
                      {/* Campaign Info */}
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase mb-2">Campaign</div>
                        <div className="text-lg font-bold text-black">{campaignName || 'Untitled Campaign'}</div>
                        <div className="text-sm text-gray-600">Objective: {campaignObjective}</div>
                      </div>

                      {/* Audience */}
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase mb-2">Audience</div>
                        <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                          <div className="text-2xl sm:text-3xl font-bold text-black mb-1">12,458</div>
                          <div className="text-sm text-gray-600">Recipients across {selectedChannels.length} channel(s)</div>
                        </div>
                      </div>

                      {/* Channels */}
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase mb-2">Channels</div>
                        <div className="flex items-center gap-2">
                          {selectedChannels.map((channel) => {
                            const ChannelIcon = getChannelIcon(channel);
                            return (
                              <div key={channel} className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
                                <ChannelIcon className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-semibold text-black capitalize">{channel}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Message Preview */}
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase mb-2">Message Preview</div>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <div className="text-sm text-gray-700 whitespace-pre-wrap">
                            {messageText || 'No message composed yet'}
                          </div>
                        </div>
                      </div>

                      {/* Cost Estimate */}
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase mb-2">Estimated Cost</div>
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="text-xl sm:text-2xl font-bold text-black">AED 248</div>
                            <div className="text-xs text-gray-500">SMS + WhatsApp credits</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Risk Checks */}
                <div className="xl:col-span-4">
                  <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                    <h3 className="text-lg font-bold text-black mb-4">Pre-Launch Checks</h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-green-900">Consent coverage OK</div>
                          <div className="text-xs text-green-700">91.2% have opted in</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-green-900">No offer conflicts</div>
                          <div className="text-xs text-green-700">All rules validated</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
                        <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-amber-900">Missing consent</div>
                          <div className="text-xs text-amber-700">1,094 customers (8.8%) will be excluded</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-blue-900">Budget status</div>
                          <div className="text-xs text-blue-700">Within monthly limit</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-gradient-to-br from-rose-50 to-purple-50 rounded-xl border-2 border-rose-200">
                    <div className="text-center mb-4">
                      <Send className="w-12 h-12 text-rose-600 mx-auto mb-2" />
                      <div className="text-lg font-bold text-black">Ready to Launch?</div>
                      <div className="text-sm text-gray-600">Campaign will start immediately</div>
                    </div>
                    <button className="w-full px-5 py-3 text-base font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-lg">
                      <Send className="w-5 h-5 inline mr-2" />
                      Launch Campaign
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      {wizardStep > 1 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-20">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button
              onClick={() => setWizardStep(wizardStep - 1)}
              className="px-5 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
            >
              <ChevronRight className="w-4 h-4 inline mr-1 rotate-180" />
              Previous Step
            </button>
            <div className="text-sm text-gray-600">
              Step {wizardStep} of {totalSteps}
            </div>
            <div className="w-32" /> {/* Spacer */}
          </div>
        </div>
      )}
    </div>
  );
}
