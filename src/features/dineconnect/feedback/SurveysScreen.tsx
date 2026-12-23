import React, { useState } from 'react';
import {
  ArrowLeft, Plus, Search, Settings, Download, Save, Eye, History,
  TrendingUp, TrendingDown, Target, AlertTriangle, MessageSquare,
  Edit, Copy, MoreVertical, Check, X, Clock, Play, Pause,
  Users, Gift, Star, Award, Send, Zap, Bot, Filter,
  RefreshCw, ChevronRight, ChevronDown, Info, Building2,
  Tag, Ticket, Package, BarChart3, TestTube, Upload,
  Layers, Sliders, MousePointerClick, Receipt, Activity,
  ThumbsUp, ThumbsDown, MessageCircle, Mail, Smartphone,
  QrCode, ShoppingBag, Truck, Globe, Link2, Share2,
  FileText, Radio, XCircle, Heart, Sparkles, Coffee,
  Calendar, Bell, Shield, ShieldCheck, Lock, Unlock,
  AlertCircle, CheckCircle, Image, Type, List, Menu,
  Grid3x3, DollarSign, Wallet, CreditCard, Phone, Smile,
  Frown, Meh, TrendingUpIcon, Hash, Percent, ChevronUp
} from 'lucide-react';

interface SurveysScreenProps {
  onBack: () => void;
}

export function SurveysScreen({ onBack }: SurveysScreenProps) {
  const [view, setView] = useState<'list' | 'builder' | 'results'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSurvey, setSelectedSurvey] = useState<any | null>(null);
  const [showDrawer, setShowDrawer] = useState(false);
  
  // Builder state
  const [surveyName, setSurveyName] = useState('');
  const [surveyType, setSurveyType] = useState<'nps' | 'csat' | 'stars' | 'custom'>('nps');
  const [selectedChannels, setSelectedChannels] = useState<string[]>(['dine-in-qr']);
  const [questions, setQuestions] = useState<any[]>([
    { id: 1, type: 'nps', label: 'How likely are you to recommend us?', required: true },
    { id: 2, type: 'multiselect', label: 'What did you love?', required: false },
    { id: 3, type: 'text', label: 'Additional comments', required: false }
  ]);

  // Mock data - KPIs
  const kpiData = [
    { label: 'Active Surveys', value: '7', icon: Radio, color: 'green' },
    { label: 'Responses (MTD)', value: '4,827', icon: MessageSquare, color: 'blue' },
    { label: 'Response Rate', value: '42.3%', icon: Target, color: 'purple' },
    { label: 'Avg Rating', value: '4.2/5', icon: Star, color: 'amber' },
    { label: 'NPS Score', value: '+48', icon: TrendingUp, color: 'teal' },
    { label: 'Open Tickets', value: '23', icon: Ticket, color: 'rose' }
  ];

  // Mock data - Surveys
  const surveys = [
    {
      id: 'SRV-2026-0008',
      name: 'Post-Dine Experience Survey',
      type: 'Stars',
      channels: ['dine-in-qr', 'receipt-qr'],
      trigger: 'Bill closed',
      outlets: 'All Outlets',
      status: 'Active',
      responseRate: 45.2,
      nps: 52,
      csat: 4.3,
      responses: 1247,
      createTicket: true
    },
    {
      id: 'SRV-2026-0007',
      name: 'Delivery Satisfaction',
      type: 'CSAT',
      channels: ['delivery'],
      trigger: 'Delivery completed',
      outlets: 'All Outlets',
      status: 'Active',
      responseRate: 38.7,
      nps: null,
      csat: 4.1,
      responses: 892,
      createTicket: true
    },
    {
      id: 'SRV-2026-0006',
      name: 'Online Order Feedback',
      type: 'NPS',
      channels: ['online'],
      trigger: 'Order completed',
      outlets: 'All Outlets',
      status: 'Active',
      responseRate: 41.5,
      nps: 45,
      csat: null,
      responses: 567,
      createTicket: false
    },
    {
      id: 'SRV-2026-0005',
      name: 'VIP Member Experience',
      type: 'Custom',
      channels: ['whatsapp', 'sms'],
      trigger: 'Post-visit 24h',
      outlets: 'Premium locations',
      status: 'Active',
      responseRate: 58.3,
      nps: 68,
      csat: 4.7,
      responses: 234,
      createTicket: true
    },
    {
      id: 'SRV-2026-0004',
      name: 'Weekend Brunch Feedback',
      type: 'Stars',
      channels: ['dine-in-qr'],
      trigger: 'Bill closed',
      outlets: 'Downtown, Marina',
      status: 'Scheduled',
      responseRate: null,
      nps: null,
      csat: null,
      responses: 0,
      createTicket: false
    },
    {
      id: 'SRV-2026-0003',
      name: 'New Menu Items Survey',
      type: 'CSAT',
      channels: ['receipt-qr', 'whatsapp'],
      trigger: 'Payment completed',
      outlets: 'All Outlets',
      status: 'Paused',
      responseRate: 32.1,
      nps: null,
      csat: 3.9,
      responses: 423,
      createTicket: false
    },
    {
      id: 'SRV-2026-0002',
      name: 'Draft - Service Recovery Survey',
      type: 'Custom',
      channels: ['sms'],
      trigger: null,
      outlets: 'All Outlets',
      status: 'Draft',
      responseRate: null,
      nps: null,
      csat: null,
      responses: 0,
      createTicket: true
    }
  ];

  // Filter surveys
  const filteredSurveys = surveys.filter(survey => {
    const matchesSearch = !searchQuery || 
      survey.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      survey.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  // Get status badge
  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon?: any }> = {
      'Active': { bg: 'bg-green-100', text: 'text-green-700', icon: Radio },
      'Scheduled': { bg: 'bg-blue-100', text: 'text-blue-700', icon: Clock },
      'Paused': { bg: 'bg-orange-100', text: 'text-orange-700', icon: Pause },
      'Draft': { bg: 'bg-amber-100', text: 'text-amber-700', icon: Edit }
    };
    return badges[status] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // Get type badge
  const getTypeBadge = (type: string) => {
    const badges: Record<string, { bg: string; text: string }> = {
      'NPS': { bg: 'bg-teal-100', text: 'text-teal-700' },
      'CSAT': { bg: 'bg-purple-100', text: 'text-purple-700' },
      'Stars': { bg: 'bg-amber-100', text: 'text-amber-700' },
      'Custom': { bg: 'bg-blue-100', text: 'text-blue-700' }
    };
    return badges[type] || { bg: 'bg-gray-100', text: 'text-gray-700' };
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

  // SURVEYS LIST SCREEN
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
                <h1 className="text-xl font-bold text-black">Surveys</h1>
                <p className="text-xs text-gray-600">Customer feedback & satisfaction tracking</p>
              </div>
            </div>

            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              {/* Search */}
              <div className="relative max-sm:w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search surveys..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-64 pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>

              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <QrCode className="w-4 h-4 inline mr-1" />
                QR Manager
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
                onClick={() => setView('builder')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New Survey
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
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Status: All</option>
                  <option>Draft</option>
                  <option>Active</option>
                  <option>Scheduled</option>
                  <option>Paused</option>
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

                {/* Type */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Type: All</option>
                  <option>NPS</option>
                  <option>CSAT</option>
                  <option>Stars</option>
                  <option>Custom</option>
                </select>

                {/* Outlet */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Outlet: All</option>
                  <option>Downtown</option>
                  <option>Marina</option>
                  <option>Mall of Emirates</option>
                </select>

                {/* Language */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Language: All</option>
                  <option>English</option>
                  <option>Arabic</option>
                  <option>Dual</option>
                </select>

                {/* Creates Ticket */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Creates Ticket: All</option>
                  <option>Yes</option>
                  <option>No</option>
                </select>

                <button className="ml-auto px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <RefreshCw className="w-4 h-4 inline mr-1" />
                  Reset
                </button>
              </div>
            </div>

            {/* Surveys Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px]">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Survey Name
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Channels
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Trigger
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Outlets
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Response Rate
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Last 7d Score
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredSurveys.map((survey) => {
                      const statusBadge = getStatusBadge(survey.status);
                      const typeBadge = getTypeBadge(survey.type);
                      const StatusIcon = statusBadge.icon;

                      return (
                        <tr
                          key={survey.id}
                          className="hover:bg-gray-50 cursor-pointer"
                          onClick={() => {
                            setSelectedSurvey(survey);
                            setShowDrawer(true);
                          }}
                        >
                          <td className="px-4 py-3">
                            <div className="text-sm font-bold text-black">{survey.name}</div>
                            <div className="text-xs text-gray-500">{survey.id}</div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`whitespace-nowrap inline-flex px-2 py-1 ${typeBadge.bg} ${typeBadge.text} text-xs font-bold rounded-full`}>
                              {survey.type}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1">
                              {survey.channels.map((channel, idx) => {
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
                          <td className="px-4 py-3">
                            <span className="text-sm text-gray-700">{survey.trigger || '-'}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm text-gray-700">{survey.outlets}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${statusBadge.bg} ${statusBadge.text} text-xs font-bold rounded-full`}>
                              {StatusIcon && <StatusIcon className="w-3 h-3" />}
                              {survey.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {survey.responseRate !== null ? (
                              <div>
                                <div className="text-sm font-bold text-black">{survey.responseRate}%</div>
                                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                                  <div
                                    className="bg-purple-500 h-1.5 rounded-full"
                                    style={{ width: `${survey.responseRate}%` }}
                                  />
                                </div>
                              </div>
                            ) : (
                              <span className="text-xs text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            {survey.nps !== null && (
                              <div className="text-sm font-bold text-teal-600">NPS +{survey.nps}</div>
                            )}
                            {survey.csat !== null && survey.nps === null && (
                              <div className="flex items-center justify-center gap-1">
                                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                                <span className="text-sm font-bold text-amber-600">{survey.csat}</span>
                              </div>
                            )}
                            {survey.nps === null && survey.csat === null && (
                              <span className="text-xs text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setView('builder');
                                }}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                                title="Edit survey"
                              >
                                <Edit className="w-4 h-4 text-gray-600" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                }}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                                title="Duplicate"
                              >
                                <Copy className="w-4 h-4 text-gray-600" />
                              </button>
                              {survey.status === 'Active' && (
                                <>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setView('results');
                                    }}
                                    className="p-1.5 hover:bg-gray-100 rounded-lg"
                                    title="View results"
                                  >
                                    <BarChart3 className="w-4 h-4 text-blue-600" />
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                    }}
                                    className="p-1.5 hover:bg-gray-100 rounded-lg"
                                    title="Pause"
                                  >
                                    <Pause className="w-4 h-4 text-orange-600" />
                                  </button>
                                </>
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
              <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Showing <span className="font-bold text-black">{filteredSurveys.length}</span> of{' '}
                  <span className="font-bold text-black">{surveys.length}</span> surveys
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Drawer - Survey Details */}
        {showDrawer && selectedSurvey && (
          <div className="fixed inset-0 bg-black/50 z-40 flex justify-end">
            <div className="w-[520px] bg-white shadow-2xl overflow-y-auto max-w-full">
              {/* Drawer Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 z-10">
                <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                  <h2 className="text-xl font-bold text-black min-w-0">Survey Details</h2>
                  <button
                    onClick={() => setShowDrawer(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <div className="flex items-center gap-3 max-2xl:flex-wrap">
                  <span className="text-sm font-bold text-gray-500">{selectedSurvey.id}</span>
                  {(() => {
                    const badge = getStatusBadge(selectedSurvey.status);
                    const Icon = badge.icon;
                    return (
                      <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${badge.bg} ${badge.text} text-xs font-bold rounded-full`}>
                        {Icon && <Icon className="w-3 h-3" />}
                        {selectedSurvey.status}
                      </span>
                    );
                  })()}
                  {(() => {
                    const typeBadge = getTypeBadge(selectedSurvey.type);
                    return (
                      <span className={`whitespace-nowrap inline-flex px-2 py-1 ${typeBadge.bg} ${typeBadge.text} text-xs font-bold rounded-full`}>
                        {selectedSurvey.type}
                      </span>
                    );
                  })()}
                </div>
              </div>

              {/* Drawer Content */}
              <div className="p-4 sm:p-6 space-y-6">
                {/* Survey Name */}
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">{selectedSurvey.name}</h3>
                  <div className="text-sm text-gray-600">{selectedSurvey.outlets}</div>
                </div>

                {/* Channels & Trigger */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs font-bold text-gray-500 uppercase mb-3">Distribution</div>
                  <div className="space-y-3">
                    <div>
                      <div className="text-xs text-gray-500 mb-2">Channels</div>
                      <div className="flex items-center gap-2">
                        {selectedSurvey.channels.map((channel: string, idx: number) => {
                          const ChannelIcon = getChannelIcon(channel);
                          return (
                            <div key={idx} className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200">
                              <ChannelIcon className="w-4 h-4 text-gray-600" />
                              <span className="text-sm font-semibold text-black capitalize">
                                {channel.replace('-', ' ')}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    {selectedSurvey.trigger && (
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Trigger</div>
                        <div className="text-sm font-semibold text-gray-700">{selectedSurvey.trigger}</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Performance */}
                {selectedSurvey.status === 'Active' && (
                  <div className="bg-gradient-to-br from-purple-50 to-rose-50 rounded-lg p-5">
                    <div className="text-xs font-bold text-gray-500 uppercase mb-4">Performance</div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-black">{selectedSurvey.responses}</div>
                        <div className="text-xs text-gray-600">Total Responses</div>
                      </div>
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-purple-600">{selectedSurvey.responseRate}%</div>
                        <div className="text-xs text-gray-600">Response Rate</div>
                      </div>
                      {selectedSurvey.nps !== null && (
                        <div>
                          <div className="text-xl sm:text-2xl font-bold text-teal-600">+{selectedSurvey.nps}</div>
                          <div className="text-xs text-gray-600">NPS Score</div>
                        </div>
                      )}
                      {selectedSurvey.csat !== null && (
                        <div>
                          <div className="flex items-center gap-1">
                            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                            <span className="text-xl sm:text-2xl font-bold text-amber-600">{selectedSurvey.csat}</span>
                          </div>
                          <div className="text-xs text-gray-600">Avg Rating</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Ticket Rules */}
                {selectedSurvey.createTicket && (
                  <div className="bg-rose-50 rounded-lg p-4 border-2 border-rose-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Ticket className="w-4 h-4 text-rose-600" />
                      <div className="text-sm font-bold text-black">Service Recovery</div>
                    </div>
                    <div className="text-sm text-gray-700">
                      Auto-creates tickets for low ratings (≤2 stars or NPS ≤6)
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200 max-sm:flex-wrap">
                  <button
                    onClick={() => {
                      setShowDrawer(false);
                      setView('builder');
                    }}
                    className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap"
                  >
                    <Edit className="w-4 h-4 inline mr-1" />
                    Edit Survey
                  </button>
                  {selectedSurvey.status === 'Active' && (
                    <button
                      onClick={() => {
                        setShowDrawer(false);
                        setView('results');
                      }}
                      className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
                    >
                      <BarChart3 className="w-4 h-4 inline mr-1" />
                      View Results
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

  // SURVEY BUILDER
  if (view === 'builder') {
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
                <h1 className="text-xl font-bold text-black">Survey Builder</h1>
                <p className="text-xs text-gray-600">Create and customize feedback surveys</p>
              </div>
              <span className="px-3 py-1.5 bg-amber-100 text-amber-700 text-xs font-bold rounded-full whitespace-nowrap">
                Draft
              </span>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <TestTube className="w-4 h-4 inline mr-1" />
                Test Link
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

        {/* Survey Meta Strip */}
        <div className="relative flex-shrink-0 bg-white border-b border-gray-200 z-20">
          <div className="px-4 sm:px-6 py-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-4">
                <label className="block text-xs font-bold text-gray-600 mb-2">Survey Name</label>
                <input
                  type="text"
                  value={surveyName}
                  onChange={(e) => setSurveyName(e.target.value)}
                  placeholder="e.g., Post-Dine Experience Survey"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-gray-600 mb-2">Survey Type</label>
                <select
                  value={surveyType}
                  onChange={(e) => setSurveyType(e.target.value as any)}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                >
                  <option value="nps">NPS</option>
                  <option value="csat">CSAT</option>
                  <option value="stars">Stars</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-gray-600 mb-2">Language</label>
                <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>English</option>
                  <option>Arabic</option>
                  <option>Dual (EN/AR)</option>
                </select>
              </div>
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-gray-600 mb-2">Effective From</label>
                <input
                  type="date"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-gray-600 mb-2">Effective To</label>
                <input
                  type="date"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Builder Workspace (3-panel) */}
        <div className="flex-1 min-h-0 w-full flex flex-col xl:flex-row">
          {/* Left Panel - Distribution & Targeting */}
          <div className="w-full xl:w-96 bg-white border-b xl:border-b-0 xl:border-r-2 border-gray-200 overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
            <div className="p-4 sm:p-6 space-y-6">
              {/* Outlets */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-sm font-bold text-black mb-3">Outlets</div>
                <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                  <option>All Outlets</option>
                  <option>Downtown</option>
                  <option>Marina</option>
                  <option>Mall of Emirates</option>
                  <option>Premium locations only</option>
                </select>
              </div>

              {/* Channels */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-sm font-bold text-black mb-3">Channels</div>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={selectedChannels.includes('dine-in-qr')}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedChannels([...selectedChannels, 'dine-in-qr']);
                        } else {
                          setSelectedChannels(selectedChannels.filter(c => c !== 'dine-in-qr'));
                        }
                      }}
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <QrCode className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-semibold text-gray-700">Dine-in QR</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={selectedChannels.includes('receipt-qr')}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedChannels([...selectedChannels, 'receipt-qr']);
                        } else {
                          setSelectedChannels(selectedChannels.filter(c => c !== 'receipt-qr'));
                        }
                      }}
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <Receipt className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-semibold text-gray-700">Receipt QR</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <MessageCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-semibold text-gray-700">WhatsApp</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <Smartphone className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-700">SMS</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <Globe className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-semibold text-gray-700">Online</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 bg-white rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <Truck className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-semibold text-gray-700">Delivery</span>
                  </label>
                </div>
              </div>

              {/* Trigger Rules */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-sm font-bold text-black mb-3">Trigger Rules</div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Trigger Moment</label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                      <option>Bill closed</option>
                      <option>Payment completed</option>
                      <option>Delivery delivered</option>
                      <option>Online order completed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Frequency Cap</label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                      <option>Max 1 per 7 days</option>
                      <option>Max 1 per 14 days</option>
                      <option>Max 1 per 30 days</option>
                      <option>No limit</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Audience</label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                      <option>All customers</option>
                      <option>Members only</option>
                      <option>Gold/Platinum only</option>
                      <option>New customers only</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Panel - Questions */}
          <div className="flex-none xl:flex-1 bg-gray-50 xl:overflow-y-auto min-w-0">
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-lg font-bold text-black">Questions</h3>
                <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-white whitespace-nowrap">
                  <Plus className="w-4 h-4 inline mr-1" />
                  Add Question
                </button>
              </div>

              <div className="space-y-4">
                {questions.map((question, index) => (
                  <div key={question.id} className="bg-white rounded-xl border border-gray-200 p-5">
                    <div className="flex items-start justify-between mb-4 max-2xl:flex-wrap gap-y-2">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 bg-rose-100 rounded-lg">
                          <span className="text-sm font-bold text-rose-600">{index + 1}</span>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-black mb-1">{question.label}</div>
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs font-bold rounded whitespace-nowrap">
                              {question.type === 'nps' ? 'NPS 0-10' : question.type === 'multiselect' ? 'Multi-select' : 'Free text'}
                            </span>
                            {question.required && (
                              <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded whitespace-nowrap">
                                Required
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 max-2xl:flex-wrap">
                        <button className="p-1.5 hover:bg-gray-100 rounded">
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1.5 hover:bg-gray-100 rounded">
                          <Menu className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1.5 hover:bg-gray-100 rounded">
                          <X className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </div>

                    {/* Question Preview */}
                    {question.type === 'nps' && (
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between gap-1 max-2xl:flex-wrap">
                          {Array.from({ length: 11 }, (_, i) => i).map((num) => (
                            <button
                              key={num}
                              className={`w-10 h-10 rounded-lg border-2 font-bold text-sm ${
                                num <= 6
                                  ? 'border-red-300 bg-red-50 text-red-700'
                                  : num <= 8
                                  ? 'border-amber-300 bg-amber-50 text-amber-700'
                                  : 'border-green-300 bg-green-50 text-green-700'
                              }`}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                          <span>Not likely</span>
                          <span>Very likely</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Add more questions */}
              <button className="w-full mt-4 p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-rose-400 hover:bg-rose-50 transition-all">
                <div className="flex items-center justify-center gap-2 text-gray-500 hover:text-rose-600">
                  <Plus className="w-5 h-5" />
                  <span className="text-sm font-semibold">Add Question</span>
                </div>
              </button>
            </div>
          </div>

          {/* Right Panel - Actions & Preview */}
          <div className="w-full xl:w-96 bg-white border-t xl:border-t-0 xl:border-l-2 border-gray-200 overflow-y-auto flex-shrink-0">
            <div className="p-4 sm:p-6 space-y-6">
              {/* Ticket Rules */}
              <div className="bg-rose-50 rounded-lg p-4 border-2 border-rose-200">
                <div className="flex items-center gap-2 mb-3">
                  <Ticket className="w-4 h-4 text-rose-600" />
                  <div className="text-sm font-bold text-black">Service Recovery</div>
                </div>
                <div className="space-y-3">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <span className="text-sm text-gray-700">Auto-create ticket if:</span>
                  </label>
                  <div className="pl-6 space-y-2 text-sm text-gray-600">
                    <div>• NPS ≤ 6 or Stars ≤ 2</div>
                    <div>• Assign to: Outlet Manager</div>
                    <div>• SLA: Respond within 2 hours</div>
                  </div>
                </div>
              </div>

              {/* Incentive */}
              <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                <div className="flex items-center gap-2 mb-3">
                  <Gift className="w-4 h-4 text-green-600" />
                  <div className="text-sm font-bold text-black">Completion Incentive</div>
                </div>
                <div className="space-y-3">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <span className="text-sm text-gray-700">Reward for completing</span>
                  </label>
                  <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] bg-white">
                    <option>50 Bonus Points</option>
                    <option>AED 5 Wallet Credit</option>
                    <option>5% Off Next Order</option>
                  </select>
                  <div className="text-xs text-gray-600">
                    Fraud control: Max 1 per customer per 30 days
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-3">
                  <Eye className="w-4 h-4 text-gray-600" />
                  <div className="text-sm font-bold text-black">Preview</div>
                </div>
                <div className="bg-white rounded-2xl border-4 border-gray-800 p-4 shadow-xl" style={{ aspectRatio: '9/19.5' }}>
                  <div className="h-full flex flex-col">
                    <div className="text-center mb-4">
                      <div className="text-base font-bold text-black mb-1">How was your experience?</div>
                      <div className="text-xs text-gray-500">We'd love your feedback</div>
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                      <div className="text-3xl sm:text-4xl">⭐️</div>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-8 h-8 text-gray-300" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Compliance */}
              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <div className="text-sm font-bold text-black">Compliance</div>
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <span className="text-sm text-gray-700">Consent for contact</span>
                  </label>
                  <div className="text-xs text-gray-600 pl-6">
                    "We may contact you to follow up on your feedback"
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SURVEY RESULTS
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
              <h1 className="text-xl font-bold text-black">Survey Results</h1>
              <p className="text-xs text-gray-600">Post-Dine Experience Survey</p>
            </div>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <Download className="w-4 h-4 inline mr-1" />
              Export Results
            </button>
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <Filter className="w-4 h-4 inline mr-1" />
              Filters
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-h-0 w-full overflow-y-auto">
        <div className="p-4 sm:p-6 space-y-6">
          {/* KPI Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-blue-100">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-black mb-1">1,247</div>
              <div className="text-xs text-gray-600">Responses</div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-purple-100">
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-black mb-1">45.2%</div>
              <div className="text-xs text-gray-600">Response Rate</div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-amber-100">
                  <Star className="w-5 h-5 text-amber-600" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-black mb-1">4.3/5</div>
              <div className="text-xs text-gray-600">Avg Rating</div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-red-100">
                  <ThumbsDown className="w-5 h-5 text-red-600" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-black mb-1">12.3%</div>
              <div className="text-xs text-gray-600">Detractors</div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-green-100">
                  <ThumbsUp className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-black mb-1">67.4%</div>
              <div className="text-xs text-gray-600">Promoters</div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-rose-100">
                  <Ticket className="w-5 h-5 text-rose-600" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-black mb-1">23</div>
              <div className="text-xs text-gray-600">Tickets Created</div>
            </div>
          </div>

          {/* Trends & Outlet Ranking */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            <div className="xl:col-span-8 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
              <h3 className="text-lg font-bold text-black mb-4">Response Trends</h3>
              <div className="h-64 flex items-end justify-between gap-2">
                {[45, 52, 48, 61, 58, 67, 72].map((height, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center min-w-0">
                    <div
                      className="w-full bg-gradient-to-t from-purple-500 to-purple-300 rounded-t-lg"
                      style={{ height: `${height}%` }}
                    />
                    <div className="text-xs text-gray-500 mt-2">Day {idx + 1}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="xl:col-span-4 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
              <h3 className="text-lg font-bold text-black mb-4">Outlet Ranking</h3>
              <div className="space-y-3">
                {[
                  { name: 'Downtown', score: 4.7, responses: 423 },
                  { name: 'Marina', score: 4.5, responses: 387 },
                  { name: 'Mall of Emirates', score: 4.2, responses: 312 },
                  { name: 'JBR', score: 4.0, responses: 125 }
                ].map((outlet, idx) => (
                  <div key={idx} className="flex items-center justify-between max-sm:flex-wrap gap-y-2">
                    <div className="flex items-center gap-3">
                      <div className={`flex items-center justify-center w-6 h-6 rounded-full ${
                        idx === 0 ? 'bg-amber-100 text-amber-700' :
                        idx === 1 ? 'bg-gray-100 text-gray-600' :
                        idx === 2 ? 'bg-orange-100 text-orange-600' :
                        'bg-gray-50 text-gray-500'
                      } text-xs font-bold`}>
                        {idx + 1}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-black">{outlet.name}</div>
                        <div className="text-xs text-gray-500">{outlet.responses} responses</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="text-sm font-bold text-black">{outlet.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Responses Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-bold text-black">Recent Responses</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Outlet</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Channel</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Rating</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Tags</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Comment</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">Ticket</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { date: '2026-02-26 18:45', outlet: 'Downtown', channel: 'dine-in-qr', rating: 5, tags: ['Great food', 'Fast service'], comment: 'Amazing experience!', ticket: null, sentiment: 'positive' },
                    { date: '2026-02-26 18:32', outlet: 'Marina', channel: 'receipt-qr', rating: 2, tags: ['Slow service', 'Cold food'], comment: 'Food was cold when arrived', ticket: 'Open', sentiment: 'negative' },
                    { date: '2026-02-26 18:15', outlet: 'Downtown', channel: 'dine-in-qr', rating: 4, tags: ['Good food'], comment: 'Nice atmosphere', ticket: null, sentiment: 'neutral' },
                    { date: '2026-02-26 17:58', outlet: 'Mall of Emirates', channel: 'whatsapp', rating: 5, tags: ['Excellent'], comment: 'Will definitely come back!', ticket: null, sentiment: 'positive' }
                  ].map((response, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-700">{response.date.split(' ')[0]}</div>
                        <div className="text-xs text-gray-500">{response.date.split(' ')[1]}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm font-semibold text-black">{response.outlet}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {(() => {
                            const Icon = getChannelIcon(response.channel);
                            return <Icon className="w-4 h-4 text-gray-600" />;
                          })()}
                          <span className="text-xs text-gray-600">{response.channel}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          {Array.from({ length: response.rating }, (_, i) => (
                            <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {response.tags.map((tag, tagIdx) => (
                            <span key={tagIdx} className={`whitespace-nowrap px-2 py-0.5 text-xs font-semibold rounded ${
                              response.sentiment === 'positive' ? 'bg-green-100 text-green-700' :
                              response.sentiment === 'negative' ? 'bg-red-100 text-red-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-700 max-w-xs truncate">{response.comment}</div>
                      </td>
                      <td className="px-4 py-3">
                        {response.ticket ? (
                          <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded whitespace-nowrap">
                            {response.ticket}
                          </span>
                        ) : (
                          <span className="text-xs text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1">
                          {!response.ticket && response.rating <= 2 && (
                            <button className="p-1.5 hover:bg-gray-100 rounded-lg" title="Create ticket">
                              <Ticket className="w-4 h-4 text-rose-600" />
                            </button>
                          )}
                          <button className="p-1.5 hover:bg-gray-100 rounded-lg" title="View details">
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-1.5 hover:bg-gray-100 rounded-lg">
                            <MoreVertical className="w-4 h-4 text-gray-600" />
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
    </div>
  );
}
