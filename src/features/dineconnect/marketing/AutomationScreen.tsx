import React, { useState } from 'react';
import {
  ArrowLeft, Plus, Search, Settings, Save, Eye, History,
  TrendingUp, AlertTriangle, Target, DollarSign, Activity,
  Edit, Copy, MoreVertical, Check, X, Clock, Play, Pause,
  Users, Gift, MessageCircle, Mail, Smartphone, Zap, Bot,
  Workflow, GitBranch, Calendar, Star, Award, AlertCircle,
  CheckCircle, Send, Timer, Filter, Cloud, RefreshCw,
  ChevronRight, ChevronDown, Info, Building2, Tag, Ticket,
  Package, BarChart3, TestTube, Upload, Download, Archive,
  Layers, Sliders, Grid3x3, MousePointerClick, Receipt,
  ShoppingBag, MapPin, ThumbsDown, TrendingDown, Bell,
  Lock, Unlock, FileText, Radio, XCircle, Heart, Sparkles,
  Coffee, Utensils, Truck, Store, Globe, User, UserCheck,
  Shield, ShieldCheck, Link2, Share2, Route
} from 'lucide-react';

interface AutomationScreenProps {
  onBack: () => void;
}

type NodeType = 'trigger' | 'condition' | 'action' | 'wait';

interface FlowNode {
  id: string;
  type: NodeType;
  label: string;
  subtitle?: string;
  config?: any;
  x: number;
  y: number;
  warning?: string;
}

export function AutomationScreen({ onBack }: AutomationScreenProps) {
  const [view, setView] = useState<'list' | 'builder' | 'wizard'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAutomation, setSelectedAutomation] = useState<any | null>(null);
  const [showDrawer, setShowDrawer] = useState(false);
  
  // Builder state
  const [nodes, setNodes] = useState<FlowNode[]>([
    { id: 'node-1', type: 'trigger', label: 'No visit in 30 days', subtitle: 'Lapsed customers', x: 100, y: 100 },
    { id: 'node-2', type: 'condition', label: 'Tier is Gold or above', subtitle: 'Condition check', x: 100, y: 220 },
    { id: 'node-3', type: 'action', label: 'Send WhatsApp', subtitle: 'Win-back offer message', x: 100, y: 340, warning: 'Consent required' },
    { id: 'node-4', type: 'wait', label: 'Wait 3 days', subtitle: 'If no redemption', x: 100, y: 460 },
    { id: 'node-5', type: 'action', label: 'Send reminder SMS', subtitle: 'Last chance offer', x: 100, y: 580 }
  ]);
  const [selectedNode, setSelectedNode] = useState<FlowNode | null>(null);

  // Wizard state
  const [wizardStep, setWizardStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');

  // Mock data - KPIs
  const kpiData = [
    { label: 'Active Automations', value: '8', icon: Bot, color: 'green' },
    { label: 'Running Customers', value: '2,347', icon: Users, color: 'blue' },
    { label: 'Messages Sent (MTD)', value: '15.8K', icon: Send, color: 'purple' },
    { label: 'Redemptions (MTD)', value: '892', icon: Target, color: 'rose' },
    { label: 'Failures', value: '127', icon: AlertTriangle, color: 'orange' },
    { label: 'Revenue (MTD)', value: 'AED 142K', icon: DollarSign, color: 'amber' }
  ];

  // Template cards
  const templates = [
    {
      id: 'welcome',
      name: 'Welcome Journey',
      description: 'Thank new customers with points and first-order offer',
      icon: Heart,
      color: 'rose',
      trigger: 'First visit/order'
    },
    {
      id: 'birthday',
      name: 'Birthday Reward',
      description: 'Send birthday voucher with reminder if unused',
      icon: Gift,
      color: 'purple',
      trigger: 'Birthday date'
    },
    {
      id: 'winback-30',
      name: 'Win-back 30 Days',
      description: 'Re-engage customers after 30 days inactivity',
      icon: RefreshCw,
      color: 'blue',
      trigger: 'No visit 30 days'
    },
    {
      id: 'winback-60',
      name: 'Win-back 60 Days',
      description: 'Stronger incentive for 60-day lapsed customers',
      icon: TrendingDown,
      color: 'orange',
      trigger: 'No visit 60 days'
    },
    {
      id: 'feedback',
      name: 'Post-Visit Feedback',
      description: 'Request feedback after visit via Pulse survey',
      icon: MessageCircle,
      color: 'teal',
      trigger: 'Bill closed'
    },
    {
      id: 'points-expiry',
      name: 'Points Expiry Reminder',
      description: 'Remind customers before points expire',
      icon: Star,
      color: 'amber',
      trigger: 'Points expire in 7 days'
    }
  ];

  // Mock data - Automations
  const automations = [
    {
      id: 'AUTO-001',
      name: 'Birthday Reward',
      trigger: 'Birthday date',
      audienceSize: 8456,
      activeNow: 234,
      status: 'Active',
      lastRun: '2 hours ago',
      nextRun: 'Continuous',
      sent: 234,
      redemptions: 187,
      revenue: 'AED 21.5K'
    },
    {
      id: 'AUTO-002',
      name: 'Welcome Series - New Customers',
      trigger: 'First order completed',
      audienceSize: 'All new',
      activeNow: 89,
      status: 'Active',
      lastRun: '15 min ago',
      nextRun: 'Continuous',
      sent: 1456,
      redemptions: 892,
      revenue: 'AED 45.2K'
    },
    {
      id: 'AUTO-003',
      name: 'Win-back 30 Days',
      trigger: 'No visit 30 days',
      audienceSize: 4521,
      activeNow: 312,
      status: 'Active',
      lastRun: '1 hour ago',
      nextRun: 'Continuous',
      sent: 892,
      redemptions: 234,
      revenue: 'AED 28.4K'
    },
    {
      id: 'AUTO-004',
      name: 'Win-back 60 Days',
      trigger: 'No visit 60 days',
      audienceSize: 2134,
      activeNow: 156,
      status: 'Active',
      lastRun: '3 hours ago',
      nextRun: 'Continuous',
      sent: 567,
      redemptions: 123,
      revenue: 'AED 15.8K'
    },
    {
      id: 'AUTO-005',
      name: 'Post-Visit Feedback Request',
      trigger: 'Bill closed',
      audienceSize: 'All orders',
      activeNow: 1247,
      status: 'Active',
      lastRun: '5 min ago',
      nextRun: 'Continuous',
      sent: 3421,
      redemptions: 1876,
      revenue: null
    },
    {
      id: 'AUTO-006',
      name: 'Points Expiring Reminder',
      trigger: 'Points expire in 7 days',
      audienceSize: 892,
      activeNow: 67,
      status: 'Paused',
      lastRun: '2 days ago',
      nextRun: null,
      sent: 123,
      redemptions: 45,
      revenue: 'AED 5.2K'
    },
    {
      id: 'AUTO-007',
      name: 'Service Recovery - Low Rating',
      trigger: 'Rating ≤ 2 stars',
      audienceSize: 'All ratings',
      activeNow: 23,
      status: 'Active',
      lastRun: '30 min ago',
      nextRun: 'Continuous',
      sent: 89,
      redemptions: 56,
      revenue: 'AED 8.9K'
    },
    {
      id: 'AUTO-008',
      name: 'High Spender VIP Upgrade',
      trigger: 'LTV ≥ AED 5,000',
      audienceSize: 234,
      activeNow: 12,
      status: 'Draft',
      lastRun: null,
      nextRun: null,
      sent: 0,
      redemptions: 0,
      revenue: null
    }
  ];

  // Filter automations
  const filteredAutomations = automations.filter(auto => {
    const matchesSearch = !searchQuery || 
      auto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      auto.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      auto.trigger.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  // Get status badge
  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon?: any }> = {
      'Active': { bg: 'bg-green-100', text: 'text-green-700', icon: Radio },
      'Paused': { bg: 'bg-orange-100', text: 'text-orange-700', icon: Pause },
      'Draft': { bg: 'bg-amber-100', text: 'text-amber-700', icon: Edit }
    };
    return badges[status] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // Get node icon
  const getNodeIcon = (type: NodeType) => {
    const icons: Record<NodeType, any> = {
      trigger: Zap,
      condition: GitBranch,
      action: Send,
      wait: Clock
    };
    return icons[type];
  };

  // Get node color
  const getNodeColor = (type: NodeType) => {
    const colors: Record<NodeType, string> = {
      trigger: 'border-amber-300 bg-amber-50',
      condition: 'border-blue-300 bg-blue-50',
      action: 'border-rose-300 bg-rose-50',
      wait: 'border-gray-300 bg-gray-50'
    };
    return colors[type];
  };

  // AUTOMATION LIST SCREEN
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
                <h1 className="text-xl font-bold text-black">Automation</h1>
                <p className="text-xs text-gray-600">Always-on retention workflows</p>
              </div>
            </div>

            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              {/* Search */}
              <div className="relative max-sm:w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search automations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-64 pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>

              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <FileText className="w-4 h-4 inline mr-1" />
                Templates
              </button>
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Settings className="w-4 h-4 inline mr-1" />
                Settings
              </button>
              <button
                onClick={() => setView('wizard')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New Automation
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

            {/* Templates Gallery */}
            <div>
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h2 className="text-lg font-bold text-black">Quick Start Templates</h2>
                <button className="text-sm font-semibold text-[#F43F5E] hover:underline">
                  View All Templates
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {templates.map((template) => {
                  const Icon = template.icon;
                  return (
                    <button
                      key={template.id}
                      onClick={() => {
                        setSelectedTemplate(template.id);
                        setView('wizard');
                      }}
                      className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-rose-300 transition-all text-left"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className={`p-3 rounded-lg bg-${template.color}-100`}>
                          <Icon className={`w-6 h-6 text-${template.color}-600`} />
                        </div>
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full whitespace-nowrap">
                          Template
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-black mb-2">{template.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Zap className="w-3 h-3 text-amber-600" />
                        <span className="font-semibold">{template.trigger}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Automations Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-bold text-black">Your Automations</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px]">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Automation Name
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Trigger
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Audience Size
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Active Now
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Performance
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Last/Next Run
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredAutomations.map((automation) => {
                      const statusBadge = getStatusBadge(automation.status);
                      const StatusIcon = statusBadge.icon;

                      return (
                        <tr
                          key={automation.id}
                          className="hover:bg-gray-50 cursor-pointer"
                          onClick={() => {
                            setSelectedAutomation(automation);
                            setShowDrawer(true);
                          }}
                        >
                          <td className="px-4 py-3">
                            <div className="text-sm font-bold text-black">{automation.name}</div>
                            <div className="text-xs text-gray-500">{automation.id}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Zap className="w-3.5 h-3.5 text-amber-600" />
                              <span className="text-sm text-gray-700">{automation.trigger}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <div className="text-sm font-bold text-black">
                              {typeof automation.audienceSize === 'number' ? automation.audienceSize.toLocaleString() : automation.audienceSize}
                            </div>
                            <div className="text-xs text-gray-500">eligible</div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <div className="text-sm font-bold text-purple-600">
                              {automation.activeNow}
                            </div>
                            <div className="text-xs text-gray-500">in journey</div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${statusBadge.bg} ${statusBadge.text} text-xs font-bold rounded-full`}>
                              {StatusIcon && <StatusIcon className="w-3 h-3" />}
                              {automation.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {automation.status !== 'Draft' ? (
                              <div className="space-y-1">
                                <div>
                                  <span className="text-xs text-gray-500">Sent: </span>
                                  <span className="text-sm font-bold text-blue-600">{automation.sent}</span>
                                </div>
                                <div>
                                  <span className="text-xs text-gray-500">Redeemed: </span>
                                  <span className="text-sm font-bold text-rose-600">{automation.redemptions}</span>
                                </div>
                                {automation.revenue && (
                                  <div className="text-sm font-bold text-green-600">{automation.revenue}</div>
                                )}
                              </div>
                            ) : (
                              <span className="text-xs text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-xs text-gray-700">
                              {automation.lastRun && (
                                <div className="mb-1">
                                  <span className="text-gray-500">Last: </span>
                                  <span className="font-semibold">{automation.lastRun}</span>
                                </div>
                              )}
                              {automation.nextRun && (
                                <div>
                                  <span className="text-gray-500">Next: </span>
                                  <span className="font-semibold text-green-600">{automation.nextRun}</span>
                                </div>
                              )}
                              {!automation.lastRun && !automation.nextRun && (
                                <span className="text-gray-400">Not activated</span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setView('builder');
                                }}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                                title="Edit automation"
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
                              {automation.status === 'Active' && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                  }}
                                  className="p-1.5 hover:bg-gray-100 rounded-lg"
                                  title="Pause automation"
                                >
                                  <Pause className="w-4 h-4 text-orange-600" />
                                </button>
                              )}
                              {automation.status === 'Paused' && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                  }}
                                  className="p-1.5 hover:bg-gray-100 rounded-lg"
                                  title="Activate"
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
              <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Showing <span className="font-bold text-black">{filteredAutomations.length}</span> of{' '}
                  <span className="font-bold text-black">{automations.length}</span> automations
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Drawer - Automation Details */}
        {showDrawer && selectedAutomation && (
          <div className="fixed inset-0 bg-black/50 z-40 flex justify-end">
            <div className="w-[520px] bg-white shadow-2xl overflow-y-auto max-w-full">
              {/* Drawer Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 z-10">
                <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                  <h2 className="text-xl font-bold text-black min-w-0">Automation Details</h2>
                  <button
                    onClick={() => setShowDrawer(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-500">{selectedAutomation.id}</span>
                  {(() => {
                    const badge = getStatusBadge(selectedAutomation.status);
                    const Icon = badge.icon;
                    return (
                      <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${badge.bg} ${badge.text} text-xs font-bold rounded-full`}>
                        {Icon && <Icon className="w-3 h-3" />}
                        {selectedAutomation.status}
                      </span>
                    );
                  })()}
                </div>
              </div>

              {/* Drawer Content */}
              <div className="p-4 sm:p-6 space-y-6">
                {/* Automation Name */}
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">{selectedAutomation.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Zap className="w-4 h-4 text-amber-600" />
                    <span>{selectedAutomation.trigger}</span>
                  </div>
                </div>

                {/* Audience */}
                <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                  <div className="text-xs font-bold text-gray-500 uppercase mb-2">Audience</div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-black">
                        {typeof selectedAutomation.audienceSize === 'number' 
                          ? selectedAutomation.audienceSize.toLocaleString() 
                          : selectedAutomation.audienceSize}
                      </div>
                      <div className="text-xs text-gray-600">Eligible</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-purple-600">{selectedAutomation.activeNow}</div>
                      <div className="text-xs text-gray-600">In Journey</div>
                    </div>
                  </div>
                </div>

                {/* Performance (if active/paused) */}
                {selectedAutomation.status !== 'Draft' && (
                  <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-lg p-5">
                    <div className="text-xs font-bold text-gray-500 uppercase mb-4">Performance</div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-blue-600">{selectedAutomation.sent}</div>
                        <div className="text-xs text-gray-600">Messages Sent</div>
                      </div>
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-rose-600">{selectedAutomation.redemptions}</div>
                        <div className="text-xs text-gray-600">Redemptions</div>
                      </div>
                      {selectedAutomation.revenue && (
                        <div className="col-span-2">
                          <div className="text-xl sm:text-2xl font-bold text-green-600">{selectedAutomation.revenue}</div>
                          <div className="text-xs text-gray-600">Revenue Attributed</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Mini Flow Preview */}
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase mb-3">Flow Preview</div>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-amber-100 rounded-lg">
                          <Zap className="w-4 h-4 text-amber-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-black">Trigger</div>
                          <div className="text-xs text-gray-600">{selectedAutomation.trigger}</div>
                        </div>
                      </div>
                      <div className="ml-5 h-6 w-0.5 bg-gray-300" />
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-rose-100 rounded-lg">
                          <Send className="w-4 h-4 text-rose-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-black">Send Message</div>
                          <div className="text-xs text-gray-600">WhatsApp / SMS / Email</div>
                        </div>
                      </div>
                      <div className="ml-5 h-6 w-0.5 bg-gray-300" />
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <Clock className="w-4 h-4 text-gray-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-black">Wait</div>
                          <div className="text-xs text-gray-600">If no action</div>
                        </div>
                      </div>
                      <div className="ml-5 h-6 w-0.5 bg-gray-300" />
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-rose-100 rounded-lg">
                          <Send className="w-4 h-4 text-rose-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-black">Send Reminder</div>
                          <div className="text-xs text-gray-600">Follow-up message</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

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
                    Edit Flow
                  </button>
                  <button className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                    <BarChart3 className="w-4 h-4 inline mr-1" />
                    Analytics
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // AUTOMATION BUILDER (Flow Designer)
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
                <h1 className="text-xl font-bold text-black">Automation Builder</h1>
                <p className="text-xs text-gray-600">Visual flow designer</p>
              </div>
              <span className="px-3 py-1.5 bg-green-100 text-green-700 text-xs font-bold rounded-full whitespace-nowrap">
                Active • v2.1
              </span>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <TestTube className="w-4 h-4 inline mr-1" />
                Test Flow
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
                Publish Changes
              </button>
            </div>
          </div>
        </div>

        {/* Main Builder Layout */}
        <div className="flex-1 min-h-0 w-full flex flex-col xl:flex-row">
          {/* Left Palette */}
          <div className="w-full xl:w-80 bg-white border-b xl:border-b-0 xl:border-r-2 border-gray-200 overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
            <div className="p-4 space-y-6">
              {/* Triggers */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-amber-600" />
                  <h3 className="text-sm font-bold text-black uppercase">Triggers</h3>
                </div>
                <div className="space-y-2">
                  {[
                    { label: 'First Order/Visit', icon: Heart },
                    { label: 'Order Completed', icon: ShoppingBag },
                    { label: 'No Visit X Days', icon: RefreshCw },
                    { label: 'Birthday/Anniversary', icon: Gift },
                    { label: 'Points Expiring', icon: Star },
                    { label: 'Low Rating', icon: ThumbsDown },
                    { label: 'High Spender Milestone', icon: Award }
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={idx}
                        className="w-full flex items-center gap-3 p-3 border-2 border-amber-200 bg-amber-50 rounded-lg hover:border-amber-300 hover:bg-amber-100 transition-all text-left"
                      >
                        <Icon className="w-4 h-4 text-amber-600" />
                        <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conditions */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <GitBranch className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-black uppercase">Conditions</h3>
                </div>
                <div className="space-y-2">
                  {[
                    { label: 'Tier Check', icon: Award },
                    { label: 'Channel Filter', icon: Route },
                    { label: 'Outlet Filter', icon: Building2 },
                    { label: 'Order Value ≥', icon: DollarSign },
                    { label: 'Has Consent', icon: ShieldCheck },
                    { label: 'Exclude Redeemed', icon: XCircle }
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={idx}
                        className="w-full flex items-center gap-3 p-3 border-2 border-blue-200 bg-blue-50 rounded-lg hover:border-blue-300 hover:bg-blue-100 transition-all text-left"
                      >
                        <Icon className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Send className="w-4 h-4 text-rose-600" />
                  <h3 className="text-sm font-bold text-black uppercase">Actions</h3>
                </div>
                <div className="space-y-2">
                  {[
                    { label: 'Send WhatsApp', icon: MessageCircle },
                    { label: 'Send SMS', icon: Smartphone },
                    { label: 'Send Email', icon: Mail },
                    { label: 'Issue Coupon', icon: Ticket },
                    { label: 'Add Wallet Credit', icon: DollarSign },
                    { label: 'Add Bonus Points', icon: Star },
                    { label: 'Create Ticket', icon: AlertCircle },
                    { label: 'Notify Manager', icon: Bell }
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={idx}
                        className="w-full flex items-center gap-3 p-3 border-2 border-rose-200 bg-rose-50 rounded-lg hover:border-rose-300 hover:bg-rose-100 transition-all text-left"
                      >
                        <Icon className="w-4 h-4 text-rose-600" />
                        <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Timing */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-gray-600" />
                  <h3 className="text-sm font-bold text-black uppercase">Timing</h3>
                </div>
                <div className="space-y-2">
                  {[
                    { label: 'Wait X Hours/Days', icon: Clock },
                    { label: 'Best Time Window', icon: Timer },
                    { label: 'Quiet Hours', icon: Moon }
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={idx}
                        className="w-full flex items-center gap-3 p-3 border border-gray-200 bg-gray-50 rounded-lg hover:border-gray-300 hover:bg-gray-100 transition-all text-left"
                      >
                        <Icon className="w-4 h-4 text-gray-600" />
                        <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-none xl:flex-1 bg-gradient-to-br from-gray-50 to-gray-100 overflow-auto relative min-w-0">
            <div className="p-4 sm:p-6 lg:p-8 min-h-full">
              {/* Flow Nodes */}
              <div className="relative">
                {nodes.map((node, idx) => {
                  const NodeIcon = getNodeIcon(node.type);
                  const nodeColor = getNodeColor(node.type);
                  const isSelected = selectedNode?.id === node.id;

                  return (
                    <div key={node.id}>
                      <button
                        onClick={() => setSelectedNode(node)}
                        className={`absolute border-2 rounded-xl p-4 shadow-lg transition-all hover:shadow-xl ${nodeColor} ${
                          isSelected ? 'ring-4 ring-[#F43F5E] scale-105' : ''
                        }`}
                        style={{ left: `${node.x}px`, top: `${node.y}px`, width: '300px' }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-white rounded-lg shadow-sm">
                            <NodeIcon className="w-5 h-5" />
                          </div>
                          <div className="flex-1 text-left min-w-0">
                            <div className="text-sm font-bold text-black mb-1">{node.label}</div>
                            {node.subtitle && (
                              <div className="text-xs text-gray-600">{node.subtitle}</div>
                            )}
                            {node.warning && (
                              <div className="mt-2 flex items-center gap-1 px-2 py-1 bg-amber-100 rounded text-xs">
                                <AlertTriangle className="w-3 h-3 text-amber-600" />
                                <span className="text-amber-700 font-semibold">{node.warning}</span>
                              </div>
                            )}
                          </div>
                          <button className="p-1 hover:bg-white rounded">
                            <MoreVertical className="w-4 h-4 text-gray-500" />
                          </button>
                        </div>
                      </button>

                      {/* Connector Arrow */}
                      {idx < nodes.length - 1 && (
                        <div
                          className="absolute"
                          style={{
                            left: `${node.x + 150}px`,
                            top: `${node.y + 80}px`,
                            width: '2px',
                            height: '40px',
                            background: 'linear-gradient(to bottom, #9CA3AF, #D1D5DB)'
                          }}
                        >
                          <ChevronDown className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 text-gray-400" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Add Node Button */}
              <button
                className="absolute border-2 border-dashed border-gray-300 rounded-xl p-4 hover:border-rose-400 hover:bg-rose-50 transition-all"
                style={{ left: '100px', top: `${nodes[nodes.length - 1].y + 140}px`, width: '300px' }}
              >
                <div className="flex items-center justify-center gap-2 text-gray-500 hover:text-rose-600">
                  <Plus className="w-5 h-5" />
                  <span className="text-sm font-semibold">Add Node</span>
                </div>
              </button>
            </div>

            {/* Mini Map */}
            <div className="absolute bottom-6 right-6 w-48 h-32 bg-white rounded-lg border border-gray-200 shadow-lg p-2">
              <div className="text-xs font-bold text-gray-500 mb-2">Flow Overview</div>
              <div className="space-y-1">
                {nodes.map((node) => (
                  <div key={node.id} className={`h-1.5 rounded ${getNodeColor(node.type)}`} />
                ))}
              </div>
            </div>
          </div>

          {/* Properties Panel */}
          <div className="w-full xl:w-96 bg-white border-t xl:border-t-0 xl:border-l-2 border-gray-200 overflow-y-auto flex-shrink-0">
            <div className="p-4 sm:p-6">
              {selectedNode ? (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-black mb-2">Node Properties</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      {(() => {
                        const Icon = getNodeIcon(selectedNode.type);
                        return <Icon className="w-4 h-4" />;
                      })()}
                      <span className="capitalize">{selectedNode.type}</span>
                    </div>
                  </div>

                  {/* Node Label */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Label
                    </label>
                    <input
                      type="text"
                      value={selectedNode.label}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      readOnly
                    />
                  </div>

                  {/* Node-specific properties */}
                  {selectedNode.type === 'trigger' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Trigger Type
                        </label>
                        <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                          <option>No visit in 30 days</option>
                          <option>No visit in 60 days</option>
                          <option>No visit in 90 days</option>
                          <option>Birthday</option>
                          <option>First order</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Cooldown (days)
                        </label>
                        <input
                          type="number"
                          defaultValue={30}
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        />
                      </div>
                    </div>
                  )}

                  {selectedNode.type === 'condition' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Condition
                        </label>
                        <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                          <option>Tier is Gold or above</option>
                          <option>Tier is Platinum</option>
                          <option>Has WhatsApp consent</option>
                          <option>Order value ≥ AED X</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {selectedNode.type === 'action' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Channel
                        </label>
                        <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                          <option>WhatsApp</option>
                          <option>SMS</option>
                          <option>Email</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Message Template
                        </label>
                        <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                          <option>Win-back Template A</option>
                          <option>Win-back Template B</option>
                          <option>Custom Message</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Attach Reward
                        </label>
                        <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                          <option>None</option>
                          <option>Offer: 20% Off</option>
                          <option>Wallet: AED 25 Credit</option>
                          <option>Points: 500 Bonus</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {selectedNode.type === 'wait' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Wait Duration
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="number"
                            defaultValue={3}
                            className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                          />
                          <select className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                            <option>Days</option>
                            <option>Hours</option>
                          </select>
                        </div>
                      </div>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Send at best time window</span>
                      </label>
                    </div>
                  )}

                  {/* Delete Node */}
                  <button className="w-full px-4 py-2.5 text-sm font-bold text-red-700 border-2 border-red-200 rounded-lg hover:bg-red-50">
                    <X className="w-4 h-4 inline mr-1" />
                    Delete Node
                  </button>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Workflow className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-gray-700 mb-2">No Node Selected</h3>
                  <p className="text-sm text-gray-500">Click a node to edit its properties</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // WIZARD (Quick Start)
  const totalSteps = 4;
  const stepLabels = ['Template', 'Eligibility', 'Reward', 'Review'];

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
              <h1 className="text-xl font-bold text-black">New Automation</h1>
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
              <button
                onClick={() => setView('builder')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap"
              >
                <Zap className="w-4 h-4 inline mr-1" />
                Create Automation
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 w-full overflow-y-auto">
        <div className="p-4 sm:p-6">
          {/* STEP 1: Select Template */}
          {wizardStep === 1 && (
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-black mb-2">Choose Automation Template</h2>
                <p className="text-gray-600">Start with a proven workflow or build from scratch</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((template) => {
                  const Icon = template.icon;
                  const isSelected = selectedTemplate === template.id;
                  return (
                    <button
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={`bg-white rounded-xl border-2 p-6 text-left transition-all ${
                        isSelected
                          ? 'border-rose-400 shadow-lg ring-4 ring-rose-100'
                          : 'border-gray-200 hover:border-rose-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-lg bg-${template.color}-100`}>
                          <Icon className={`w-7 h-7 text-${template.color}-600`} />
                        </div>
                        {isSelected && (
                          <CheckCircle className="w-6 h-6 text-rose-600" />
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-black mb-2">{template.name}</h3>
                      <p className="text-sm text-gray-600 mb-4">{template.description}</p>
                      <div className="flex items-center gap-2 text-xs">
                        <Zap className="w-3 h-3 text-amber-600" />
                        <span className="text-gray-500 font-semibold">{template.trigger}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: Eligibility */}
          {wizardStep === 2 && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-black mb-6">Eligibility & Scope</h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Outlets
                      </label>
                      <select className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                        <option>All Outlets</option>
                        <option>Downtown</option>
                        <option>Marina</option>
                        <option>Mall of Emirates</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Tier Restriction
                      </label>
                      <select className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                        <option>All Tiers</option>
                        <option>Silver & Above</option>
                        <option>Gold & Above</option>
                        <option>Platinum Only</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Channel Preferences
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <MessageCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-semibold text-gray-700">WhatsApp</span>
                      </label>
                      <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <Smartphone className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-semibold text-gray-700">SMS</span>
                      </label>
                      <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <Mail className="w-5 h-5 text-purple-600" />
                        <span className="text-sm font-semibold text-gray-700">Email</span>
                      </label>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                    <div className="text-sm font-bold text-black mb-2">Estimated Audience</div>
                    <div className="text-2xl sm:text-3xl font-bold text-purple-600">4,521</div>
                    <div className="text-xs text-gray-600 mt-1">customers eligible</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Reward */}
          {wizardStep === 3 && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-black mb-6">Configure Reward</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      Reward Type
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button className="p-4 border-2 border-rose-300 bg-rose-50 rounded-lg text-left hover:border-rose-400">
                        <div className="flex items-center gap-3 mb-2">
                          <Ticket className="w-5 h-5 text-rose-600" />
                          <span className="text-sm font-bold text-black">Offer/Coupon</span>
                        </div>
                        <p className="text-xs text-gray-600">Attach existing offer from Offer Builder</p>
                      </button>
                      <button className="p-4 border border-gray-200 rounded-lg text-left hover:border-rose-300 hover:bg-rose-50">
                        <div className="flex items-center gap-3 mb-2">
                          <DollarSign className="w-5 h-5 text-blue-600" />
                          <span className="text-sm font-bold text-black">Wallet Credit</span>
                        </div>
                        <p className="text-xs text-gray-600">Add credit to customer wallet</p>
                      </button>
                      <button className="p-4 border border-gray-200 rounded-lg text-left hover:border-rose-300 hover:bg-rose-50">
                        <div className="flex items-center gap-3 mb-2">
                          <Star className="w-5 h-5 text-amber-600" />
                          <span className="text-sm font-bold text-black">Bonus Points</span>
                        </div>
                        <p className="text-xs text-gray-600">Grant loyalty points bonus</p>
                      </button>
                      <button className="p-4 border border-gray-200 rounded-lg text-left hover:border-rose-300 hover:bg-rose-50">
                        <div className="flex items-center gap-3 mb-2">
                          <Gift className="w-5 h-5 text-green-600" />
                          <span className="text-sm font-bold text-black">Gift Card</span>
                        </div>
                        <p className="text-xs text-gray-600">Send gift card promo code</p>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Select Offer
                    </label>
                    <select className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>20% Off - Win-back Special</option>
                      <option>AED 25 Flat Discount</option>
                      <option>BOGO Burger Deal</option>
                      <option>Happy Hour 30% Off</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Redemption Validity
                    </label>
                    <select className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>7 days</option>
                      <option>14 days</option>
                      <option>30 days</option>
                      <option>No expiry</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Review */}
          {wizardStep === 4 && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-black mb-6">Review & Activate</h2>
                <div className="space-y-6">
                  {/* Template */}
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Template</div>
                    <div className="text-lg font-bold text-black">
                      {templates.find(t => t.id === selectedTemplate)?.name || 'Custom Automation'}
                    </div>
                  </div>

                  {/* Audience */}
                  <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Audience</div>
                    <div className="text-2xl sm:text-3xl font-bold text-black mb-1">4,521</div>
                    <div className="text-sm text-gray-600">Eligible customers • All outlets • All tiers</div>
                  </div>

                  {/* Channels */}
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Channels</div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2 px-3 py-2 bg-green-100 rounded-lg">
                        <MessageCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-semibold text-black">WhatsApp</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-2 bg-blue-100 rounded-lg">
                        <Smartphone className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-semibold text-black">SMS</span>
                      </div>
                    </div>
                  </div>

                  {/* Reward */}
                  <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-lg p-4 border-2 border-rose-200">
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">Reward</div>
                    <div className="flex items-center gap-3">
                      <Ticket className="w-6 h-6 text-rose-600" />
                      <div>
                        <div className="text-base font-bold text-black">20% Off - Win-back Special</div>
                        <div className="text-sm text-gray-600">Valid for 14 days</div>
                      </div>
                    </div>
                  </div>

                  {/* Pre-Launch Checks */}
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase mb-3">Pre-Launch Checks</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-semibold text-green-900">Flow validated</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-semibold text-green-900">Consent coverage: 89.3%</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-semibold text-green-900">Ready to activate</span>
                      </div>
                    </div>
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

// Add missing icon import
function Moon({ className }: { className?: string }) {
  return <Clock className={className} />;
}
