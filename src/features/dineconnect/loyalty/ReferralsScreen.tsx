import React, { useState } from 'react';
import {
  ArrowLeft, Plus, Search, Filter, Download, Upload, Save, Eye, History,
  Users, TrendingUp, TrendingDown, Gift, DollarSign, AlertTriangle,
  Settings, Edit, Copy, XCircle, MoreVertical, Check, X, Calendar,
  Clock, Building2, Tag, CreditCard, Receipt, FileText, UserCheck,
  Shield, Bell, Info, ChevronRight, ChevronDown, Paperclip, Ban,
  RefreshCw, PlayCircle, Lock, CheckCircle, Share2, UserPlus,
  Award, Star, Target, Send, MessageSquare, Phone, Mail, Smartphone,
  ExternalLink, LinkIcon, Zap, TrendingUpIcon, Activity, BarChart3,
  Link2, Wallet, Ticket, CircleDollarSign, Percent, ShieldAlert, Flag,
  ThumbsUp, ThumbsDown, Pause, Archive, TestTube, FileCode, Crown
} from 'lucide-react';

interface ReferralsScreenProps {
  onBack: () => void;
}

export function ReferralsScreen({ onBack }: ReferralsScreenProps) {
  const [view, setView] = useState<'home' | 'programs' | 'create' | 'activity' | 'fraud'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProgram, setSelectedProgram] = useState<string>('default');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'draft' | 'active' | 'scheduled' | 'expired'>('all');
  const [selectedReferral, setSelectedReferral] = useState<any | null>(null);
  const [showDrawer, setShowDrawer] = useState(false);

  // Form state for Create/Edit Program
  const [programName, setProgramName] = useState('');
  const [rewardModel, setRewardModel] = useState<'double' | 'single'>('double');
  const [validFrom, setValidFrom] = useState('');
  const [validTo, setValidTo] = useState('');
  const [triggerType, setTriggerType] = useState<'signup' | 'first-order' | 'min-spend'>('first-order');
  const [minSpend, setMinSpend] = useState(0);

  // Mock data - KPIs
  const kpiData = [
    { label: 'Invites Sent (MTD)', value: '1,247', icon: Send, color: 'blue' },
    { label: 'New Signups', value: '384', icon: UserPlus, color: 'green' },
    { label: 'First Orders', value: '267', icon: CheckCircle, color: 'purple' },
    { label: 'Rewards Issued', value: 'AED 18.4K', icon: Gift, color: 'rose' },
    { label: 'Fraud Flags', value: 8, icon: ShieldAlert, color: 'orange' },
    { label: 'Top Referrers', value: 156, icon: Crown, color: 'amber' }
  ];

  // Mock data - Referral Programs
  const referralPrograms = [
    {
      id: 'default',
      name: 'DashDine Friends Program',
      rewardModel: 'Double-sided',
      trigger: 'First order ≥ AED 75',
      friendReward: 'AED 25 wallet credit',
      referrerReward: 'AED 20 wallet credit',
      validFrom: '2026-01-01',
      validTo: 'No end date',
      status: 'Active',
      invites: 1247,
      conversions: 267,
      outlets: 'All Outlets'
    },
    {
      id: 'vip',
      name: 'VIP Triple Reward',
      rewardModel: 'Double-sided',
      trigger: 'First order ≥ AED 150',
      friendReward: 'AED 50 wallet credit',
      referrerReward: '500 points + AED 30 credit',
      validFrom: '2026-02-01',
      validTo: '2026-03-31',
      status: 'Active',
      invites: 234,
      conversions: 89,
      outlets: 'Downtown, Marina'
    },
    {
      id: 'summer',
      name: 'Summer Referral Boost',
      rewardModel: 'Double-sided',
      trigger: 'First order',
      friendReward: '20% off coupon',
      referrerReward: 'AED 15 wallet credit',
      validFrom: '2026-06-01',
      validTo: '2026-08-31',
      status: 'Scheduled',
      invites: 0,
      conversions: 0,
      outlets: 'All Outlets'
    },
    {
      id: 'legacy',
      name: 'Launch Referral Program',
      rewardModel: 'Single-sided',
      trigger: 'Signup only',
      friendReward: 'None',
      referrerReward: '100 points',
      validFrom: '2025-01-01',
      validTo: '2025-12-31',
      status: 'Expired',
      invites: 4823,
      conversions: 1456,
      outlets: 'All Outlets'
    }
  ];

  // Mock data - Top Referrers
  const topReferrers = [
    { rank: 1, name: 'Sarah Johnson', phone: '+971 50 123 4567', invites: 23, conversions: 18, rewardsEarned: 'AED 360' },
    { rank: 2, name: 'Ahmed Ali', phone: '+971 55 987 6543', invites: 19, conversions: 14, rewardsEarned: 'AED 280' },
    { rank: 3, name: 'Maria Garcia', phone: '+971 52 345 6789', invites: 17, conversions: 12, rewardsEarned: 'AED 240' },
    { rank: 4, name: 'James Wilson', phone: '+971 56 789 0123', invites: 15, conversions: 11, rewardsEarned: 'AED 220' },
    { rank: 5, name: 'Fatima Hassan', phone: '+971 54 234 5678', invites: 14, conversions: 10, rewardsEarned: 'AED 200' }
  ];

  // Mock data - Recent Activity
  const recentActivity = [
    {
      id: 'REF-2026-0234',
      date: '2026-02-24 14:35',
      referrer: { name: 'Sarah Johnson', phone: '+971 50 123 4567' },
      friend: { name: 'Lisa Ahmed', phone: '+971 50 888 9999' },
      status: 'Reward issued',
      statusType: 'completed',
      channel: 'Online',
      friendReward: 'AED 25 credit',
      referrerReward: 'AED 20 credit',
      orderAmount: 125.50
    },
    {
      id: 'REF-2026-0233',
      date: '2026-02-24 12:20',
      referrer: { name: 'Ahmed Ali', phone: '+971 55 987 6543' },
      friend: { name: 'Mohammed Khalil', phone: '+971 50 777 8888' },
      status: 'First order placed',
      statusType: 'pending',
      channel: 'POS',
      friendReward: 'AED 25 credit',
      referrerReward: 'AED 20 credit',
      orderAmount: 95.00
    },
    {
      id: 'REF-2026-0232',
      date: '2026-02-24 10:15',
      referrer: { name: 'Maria Garcia', phone: '+971 52 345 6789' },
      friend: { name: 'Ana Silva', phone: '+971 50 666 7777' },
      status: 'Signed up',
      statusType: 'progress',
      channel: 'Online',
      friendReward: 'Pending',
      referrerReward: 'Pending',
      orderAmount: null
    },
    {
      id: 'REF-2026-0231',
      date: '2026-02-24 09:45',
      referrer: { name: 'James Wilson', phone: '+971 56 789 0123' },
      friend: { name: 'Link clicked', phone: 'Not signed up' },
      status: 'Clicked',
      statusType: 'early',
      channel: 'WhatsApp',
      friendReward: 'N/A',
      referrerReward: 'N/A',
      orderAmount: null
    },
    {
      id: 'REF-2026-0230',
      date: '2026-02-23 18:30',
      referrer: { name: 'Fatima Hassan', phone: '+971 54 234 5678' },
      friend: { name: 'Blocked', phone: 'Same device' },
      status: 'Blocked/Rejected',
      statusType: 'rejected',
      channel: 'Online',
      friendReward: 'Blocked',
      referrerReward: 'Blocked',
      orderAmount: null
    }
  ];

  // Mock data - Fraud Queue
  const fraudQueue = [
    {
      id: 'FRD-0034',
      date: '2026-02-24 15:30',
      referrer: { name: 'Suspicious User A', phone: '+971 50 111 1111' },
      friend: { name: 'Suspicious User B', phone: '+971 50 111 1112' },
      reason: 'Same device detected',
      severity: 'high',
      orderAmount: 76.50,
      notes: 'Same device fingerprint and IP address'
    },
    {
      id: 'FRD-0033',
      date: '2026-02-24 14:20',
      referrer: { name: 'John Doe', phone: '+971 50 222 2222' },
      friend: { name: 'Jane Doe', phone: '+971 50 222 2223' },
      reason: 'Repeated small orders',
      severity: 'medium',
      orderAmount: 75.10,
      notes: 'Multiple orders just above minimum threshold'
    },
    {
      id: 'FRD-0032',
      date: '2026-02-23 19:15',
      referrer: { name: 'Fast Referrer', phone: '+971 50 333 3333' },
      friend: { name: 'Multiple friends', phone: 'Various' },
      reason: 'Unusual referral rate',
      severity: 'medium',
      orderAmount: null,
      notes: '15 referrals in 2 hours - bot suspected'
    }
  ];

  // Funnel data
  const funnelData = [
    { stage: 'Invited', count: 1247, percentage: 100, color: 'bg-blue-500' },
    { stage: 'Clicked', count: 892, percentage: 72, color: 'bg-purple-500' },
    { stage: 'Signed up', count: 384, percentage: 31, color: 'bg-green-500' },
    { stage: 'First order', count: 267, percentage: 21, color: 'bg-rose-500' },
    { stage: 'Rewarded', count: 267, percentage: 21, color: 'bg-amber-500' }
  ];

  // Get status badge
  const getStatusBadge = (status: string, type?: string) => {
    const badges: Record<string, { bg: string; text: string; icon?: any }> = {
      'Active': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
      'Scheduled': { bg: 'bg-blue-100', text: 'text-blue-700', icon: Clock },
      'Expired': { bg: 'bg-gray-100', text: 'text-gray-700', icon: Archive },
      'Draft': { bg: 'bg-amber-100', text: 'text-amber-700', icon: Edit },
      'completed': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
      'pending': { bg: 'bg-blue-100', text: 'text-blue-700', icon: Clock },
      'progress': { bg: 'bg-purple-100', text: 'text-purple-700', icon: Activity },
      'early': { bg: 'bg-gray-100', text: 'text-gray-700', icon: Eye },
      'rejected': { bg: 'bg-red-100', text: 'text-red-700', icon: XCircle }
    };
    const key = type || status;
    return badges[key] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  // REFERRALS HOME SCREEN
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
                <h1 className="text-xl font-bold text-black">Referrals</h1>
                <p className="text-xs text-gray-600">Customer referral programs & tracking</p>
              </div>
            </div>

            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              {/* Program Selector */}
              <select
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              >
                <option value="default">DashDine Friends Program</option>
                <option value="vip">VIP Triple Reward</option>
                <option value="all">All Programs</option>
              </select>

              {/* Outlet Scope */}
              <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                <option>All Outlets</option>
                <option>Downtown</option>
                <option>Marina</option>
                <option>Mall of Emirates</option>
              </select>

              <button
                onClick={() => setView('programs')}
                className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                <Settings className="w-4 h-4 inline mr-1" />
                Settings
              </button>
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Upload className="w-4 h-4 inline mr-1" />
                Publish
              </button>
              <button
                onClick={() => setView('create')}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New Program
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

            {/* Funnel & Quick Actions */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              {/* Referral Funnel */}
              <div className="xl:col-span-8 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Referral Funnel</h3>
                  <span className="text-xs text-gray-500 ml-2">(MTD)</span>
                </div>

                <div className="space-y-4">
                  {funnelData.map((stage, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="text-sm font-bold text-black">{stage.stage}</div>
                          <div className="text-xs text-gray-500">({stage.count})</div>
                        </div>
                        <div className="text-sm font-bold text-gray-700">{stage.percentage}%</div>
                      </div>
                      <div className="relative">
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className={`${stage.color} h-3 rounded-full transition-all`}
                            style={{ width: `${stage.percentage}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Conversion Rate Summary */}
                <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-black">21%</div>
                    <div className="text-xs text-gray-600">Invite → Order</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-black">69%</div>
                    <div className="text-xs text-gray-600">Signup → Order</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-black">AED 69</div>
                    <div className="text-xs text-gray-600">Avg order value</div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="xl:col-span-4 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Zap className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Quick Actions</h3>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => setView('create')}
                    className="w-full p-4 text-left border border-gray-200 rounded-lg hover:border-rose-300 hover:bg-rose-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-rose-100 rounded-lg group-hover:bg-rose-200">
                        <Plus className="w-5 h-5 text-rose-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-black">Create Program</div>
                        <div className="text-xs text-gray-600">Build new referral campaign</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </button>

                  <button
                    onClick={() => setView('activity')}
                    className="w-full p-4 text-left border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200">
                        <Activity className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-black">View Activity</div>
                        <div className="text-xs text-gray-600">Track all referral events</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </button>

                  <button
                    onClick={() => setView('fraud')}
                    className="w-full p-4 text-left border-2 border-orange-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-100 rounded-lg group-hover:bg-orange-200">
                        <ShieldAlert className="w-5 h-5 text-orange-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-black">Fraud Review Queue</div>
                        <div className="text-xs text-gray-600">{fraudQueue.length} items pending</div>
                      </div>
                      <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full whitespace-nowrap">
                        {fraudQueue.length}
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Leaderboard & Activity */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              {/* Top Referrers */}
              <div className="xl:col-span-6 bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="p-4 sm:p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <div className="flex items-center gap-2">
                      <Crown className="w-5 h-5 text-amber-600" />
                      <h3 className="text-base font-bold text-black">Top Referrers</h3>
                    </div>
                    <button className="text-sm font-semibold text-[#F43F5E] hover:underline">
                      View All →
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[575px]">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">
                          Rank
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">
                          Customer
                        </th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">
                          Invites
                        </th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase">
                          Conversions
                        </th>
                        <th className="px-4 py-3 text-right text-xs font-bold text-gray-600 uppercase">
                          Earned
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {topReferrers.map((referrer) => (
                        <tr key={referrer.rank} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-100">
                              <span className="text-sm font-bold text-amber-700">#{referrer.rank}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm font-semibold text-black">{referrer.name}</div>
                            <div className="text-xs text-gray-500">{referrer.phone}</div>
                          </td>
                          <td className="px-4 py-3 text-center text-sm font-semibold text-black">
                            {referrer.invites}
                          </td>
                          <td className="px-4 py-3 text-center text-sm font-semibold text-green-600">
                            {referrer.conversions}
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-bold text-rose-600">
                            {referrer.rewardsEarned}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="xl:col-span-6 bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="p-4 sm:p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <div className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-rose-600" />
                      <h3 className="text-base font-bold text-black">Recent Activity</h3>
                    </div>
                    <button
                      onClick={() => setView('activity')}
                      className="text-sm font-semibold text-[#F43F5E] hover:underline"
                    >
                      View All →
                    </button>
                  </div>
                </div>

                <div className="p-4 sm:p-6 space-y-4 max-h-[400px] overflow-y-auto">
                  {recentActivity.slice(0, 5).map((activity) => {
                    const badge = getStatusBadge(activity.status, activity.statusType);
                    const StatusIcon = badge.icon;

                    return (
                      <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-200 last:border-0">
                        <div className={`p-2 ${badge.bg} rounded-lg mt-1`}>
                          {StatusIcon && <StatusIcon className={`w-4 h-4 ${badge.text}`} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div className="text-sm font-semibold text-black">
                              {activity.referrer.name} → {activity.friend.name}
                            </div>
                            <div className="text-xs text-gray-500 whitespace-nowrap">{activity.date.split(' ')[1]}</div>
                          </div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`whitespace-nowrap px-2 py-0.5 ${badge.bg} ${badge.text} text-xs font-bold rounded-full`}>
                              {activity.status}
                            </span>
                            <span className="text-xs text-gray-600">{activity.channel}</span>
                          </div>
                          {activity.orderAmount && (
                            <div className="text-xs text-gray-600">Order: AED {activity.orderAmount.toFixed(2)}</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PROGRAMS LIST SCREEN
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
                <h1 className="text-xl font-bold text-black">Referral Programs</h1>
                <p className="text-xs text-gray-600">Manage all referral campaigns</p>
              </div>
            </div>

            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              {/* Search */}
              <div className="relative max-sm:w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search programs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-64 pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>

              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Copy className="w-4 h-4 inline mr-1" />
                Duplicate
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
                New Program
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-0 w-full overflow-y-auto">
          <div className="p-4 sm:p-6 space-y-6">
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
                  <option value="expired">Expired</option>
                </select>

                {/* Channel */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Channel: All</option>
                  <option>POS</option>
                  <option>Online</option>
                  <option>Delivery</option>
                </select>

                {/* Reward Type */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>Reward: All</option>
                  <option>Points</option>
                  <option>Wallet Credit</option>
                  <option>Coupon</option>
                  <option>Gift Card</option>
                </select>

                {/* Outlet Scope */}
                <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>All Outlets</option>
                  <option>Downtown</option>
                  <option>Marina</option>
                  <option>Mall of Emirates</option>
                </select>

                <button className="ml-auto px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <RefreshCw className="w-4 h-4 inline mr-1" />
                  Reset
                </button>
              </div>
            </div>

            {/* Programs Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px]">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Program Name
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Reward Model
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Trigger
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Rewards
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Validity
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
                    {referralPrograms.map((program) => {
                      const badge = getStatusBadge(program.status);
                      const StatusIcon = badge.icon;

                      return (
                        <tr key={program.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div className="text-sm font-bold text-black">{program.name}</div>
                            <div className="text-xs text-gray-500">{program.outlets}</div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full whitespace-nowrap">
                              {program.rewardModel}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700">
                            {program.trigger}
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-xs space-y-1">
                              <div className="flex items-center gap-1">
                                <Gift className="w-3 h-3 text-green-600" />
                                <span className="text-gray-700">Friend: {program.friendReward}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Award className="w-3 h-3 text-rose-600" />
                                <span className="text-gray-700">Referrer: {program.referrerReward}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-xs text-gray-700">
                              <div>{program.validFrom}</div>
                              <div className="text-gray-500">to {program.validTo}</div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-center">
                              <div className="text-sm font-bold text-black">{program.invites}</div>
                              <div className="text-xs text-gray-500">invites</div>
                              <div className="text-sm font-bold text-green-600 mt-1">{program.conversions}</div>
                              <div className="text-xs text-gray-500">conversions</div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 ${badge.bg} ${badge.text} text-xs font-bold rounded-full`}>
                              {StatusIcon && <StatusIcon className="w-3 h-3" />}
                              {program.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                onClick={() => setView('create')}
                                className="p-1.5 hover:bg-gray-100 rounded-lg"
                                title="Edit program"
                              >
                                <Edit className="w-4 h-4 text-gray-600" />
                              </button>
                              {program.status === 'Active' && (
                                <button
                                  className="p-1.5 hover:bg-gray-100 rounded-lg"
                                  title="Pause program"
                                >
                                  <Pause className="w-4 h-4 text-gray-600" />
                                </button>
                              )}
                              {program.status === 'Draft' && (
                                <button
                                  className="p-1.5 hover:bg-gray-100 rounded-lg"
                                  title="Activate program"
                                >
                                  <PlayCircle className="w-4 h-4 text-green-600" />
                                </button>
                              )}
                              <button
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
            </div>
          </div>
        </div>
      </div>
    );
  }

  // FRAUD REVIEW QUEUE SCREEN
  if (view === 'fraud') {
    return (
      <div className="flex flex-col h-dvh bg-gray-50">
        {/* Sticky Top Bar */}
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
                <h1 className="text-xl font-bold text-black">Fraud Review Queue</h1>
                <p className="text-xs text-gray-600">Review suspicious referral activity</p>
              </div>
              <span className="px-3 py-1.5 bg-orange-100 text-orange-700 text-xs font-bold rounded-full whitespace-nowrap">
                {fraudQueue.length} Pending
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Download className="w-4 h-4 inline mr-1" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-0 w-full overflow-y-auto">
          <div className="p-4 sm:p-6 space-y-4">
            {fraudQueue.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border-2 border-orange-200 p-4 sm:p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${item.severity === 'high' ? 'bg-red-100' : 'bg-orange-100'}`}>
                      <ShieldAlert className={`w-6 h-6 ${item.severity === 'high' ? 'text-red-600' : 'text-orange-600'}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-base font-bold text-black">{item.reason}</h3>
                        <span className={`whitespace-nowrap px-2 py-1 ${item.severity === 'high' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'} text-xs font-bold rounded-full uppercase`}>
                          {item.severity}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 mb-3">{item.id} • {item.date}</div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 max-sm:flex-wrap">
                          <span className="text-sm text-gray-600">Referrer:</span>
                          <span className="text-sm font-semibold text-black">{item.referrer.name}</span>
                          <span className="text-sm text-gray-500">{item.referrer.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 max-sm:flex-wrap">
                          <span className="text-sm text-gray-600">Friend:</span>
                          <span className="text-sm font-semibold text-black">{item.friend.name}</span>
                          <span className="text-sm text-gray-500">{item.friend.phone}</span>
                        </div>
                        {item.orderAmount && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Order Amount:</span>
                            <span className="text-sm font-semibold text-black">AED {item.orderAmount.toFixed(2)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <div className="text-xs font-bold text-gray-500 uppercase mb-1">Detection Notes</div>
                  <div className="text-sm text-gray-700">{item.notes}</div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 max-sm:flex-wrap">
                  <button className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg whitespace-nowrap">
                    <ThumbsUp className="w-4 h-4 inline mr-1" />
                    Approve & Release
                  </button>
                  <button className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg whitespace-nowrap">
                    <ThumbsDown className="w-4 h-4 inline mr-1" />
                    Reject & Block
                  </button>
                  <button className="px-4 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                    <Flag className="w-4 h-4 inline mr-1" />
                    Escalate
                  </button>
                  <button className="px-4 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                    <Eye className="w-4 h-4 inline mr-1" />
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // CREATE/EDIT PROGRAM SCREEN (3-Panel Builder)
  return (
    <div className="flex flex-col h-dvh bg-gray-50">
      {/* Sticky Header */}
      <div className=" relative flex-shrink-0 min-h-18 bg-white border-b border-gray-200 z-30 shadow-sm">
        <div className="min-h-18 px-4 sm:px-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
          <div className="flex items-center gap-4 max-2xl:flex-wrap">
            <button
              onClick={() => setView('programs')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">Referral Program</h1>
              <p className="text-xs text-gray-600">Configure referral rules & rewards</p>
            </div>
            <span className="px-3 py-1.5 bg-amber-100 text-amber-700 text-xs font-bold rounded-full whitespace-nowrap">
              Draft
            </span>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <TestTube className="w-4 h-4 inline mr-1" />
              Test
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
            {/* Program Name */}
            <div className="lg:col-span-4">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Program Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={programName}
                onChange={(e) => setProgramName(e.target.value)}
                placeholder="e.g., Summer Friends Campaign"
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
            </div>

            {/* Reward Model */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Model <span className="text-red-500">*</span>
              </label>
              <select
                value={rewardModel}
                onChange={(e) => setRewardModel(e.target.value as any)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              >
                <option value="double">Double-sided</option>
                <option value="single">Single-sided</option>
              </select>
            </div>

            {/* Valid From */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Valid From
              </label>
              <input
                type="date"
                value={validFrom}
                onChange={(e) => setValidFrom(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
            </div>

            {/* Valid To */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Valid To
              </label>
              <input
                type="date"
                value={validTo}
                onChange={(e) => setValidTo(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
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
        </div>

        {/* 3-Panel Builder */}
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* LEFT PANEL - Eligibility & Channels */}
            <div className="lg:col-span-4 space-y-6">
              {/* Who Can Refer */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Who Can Refer</h3>
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="whoCanRefer"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">All Customers</div>
                      <div className="text-xs text-gray-600">Any registered customer</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="whoCanRefer"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Members Only</div>
                      <div className="text-xs text-gray-600">Loyalty members only</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="whoCanRefer"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Tier-Based</div>
                      <div className="text-xs text-gray-600">Gold & Platinum only</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Where It Applies */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Building2 className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Where It Applies</h3>
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Dine-in POS</div>
                      <div className="text-xs text-gray-600">ServePOS orders</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Online Ordering</div>
                      <div className="text-xs text-gray-600">Web/app orders</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Delivery Orders</div>
                      <div className="text-xs text-gray-600">OrderBridge</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Friend Eligibility */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <UserPlus className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Friend Eligibility</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      New Customer Definition
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Phone unique (required)</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Email unique</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Device fingerprint check</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Country Code Restriction
                    </label>
                    <input
                      type="text"
                      placeholder="+971 (UAE only)"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* MIDDLE PANEL - Trigger & Rewards */}
            <div className="lg:col-span-5 space-y-6">
              {/* Trigger */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Trigger Event</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Reward Triggers On <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={triggerType}
                      onChange={(e) => setTriggerType(e.target.value as any)}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    >
                      <option value="signup">Friend signup</option>
                      <option value="first-order">Friend's first order</option>
                      <option value="min-spend">First order ≥ minimum spend</option>
                    </select>
                  </div>

                  {triggerType === 'min-spend' && (
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Minimum Spend (AED)
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={minSpend}
                        onChange={(e) => setMinSpend(parseFloat(e.target.value))}
                        placeholder="75.00"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Time Limit (Days)
                    </label>
                    <input
                      type="number"
                      min="0"
                      placeholder="30"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Friend must complete first order within X days of signup
                    </p>
                  </div>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Stackable with coupons</div>
                      <div className="text-xs text-gray-600">Allow use with other offers</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Rewards */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Gift className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Rewards</h3>
                </div>
                <div className="space-y-5">
                  {/* Friend Reward */}
                  <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <UserPlus className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-bold text-green-900">Friend Reward</span>
                    </div>
                    <div className="space-y-3">
                      <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option>Wallet Credit</option>
                        <option>Coupon</option>
                        <option>Points</option>
                        <option>Gift Card Credit</option>
                      </select>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-2">Amount</label>
                          <input
                            type="number"
                            placeholder="25"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-2">Unit</label>
                          <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                            <option>AED</option>
                            <option>%</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Referrer Reward */}
                  {rewardModel === 'double' && (
                    <div className="bg-rose-50 border-2 border-rose-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Award className="w-4 h-4 text-rose-600" />
                        <span className="text-sm font-bold text-rose-900">Referrer Reward</span>
                      </div>
                      <div className="space-y-3">
                        <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500">
                          <option>Wallet Credit</option>
                          <option>Coupon</option>
                          <option>Points</option>
                          <option>Gift Card Credit</option>
                        </select>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-gray-600 mb-2">Amount</label>
                            <input
                              type="number"
                              placeholder="20"
                              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-600 mb-2">Unit</label>
                            <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500">
                              <option>AED</option>
                              <option>Points</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Caps */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Reward Caps
                    </label>
                    <div className="space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="number"
                          placeholder="Max per day"
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        />
                        <input
                          type="number"
                          placeholder="Max per month"
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        />
                      </div>
                      <p className="text-xs text-gray-500">Leave blank for unlimited</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL - Anti-Fraud, Preview, Messaging */}
            <div className="lg:col-span-3 space-y-6">
              {/* Anti-Fraud */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Anti-Fraud</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Max Invites Per Day
                    </label>
                    <input
                      type="number"
                      min="0"
                      placeholder="10"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Block self-referrals</div>
                      <div className="text-xs text-gray-600">Same phone/email/device</div>
                    </div>
                  </label>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Min Order for Reward
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="50.00"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Manual review if suspicious</div>
                      <div className="text-xs text-gray-600">Flag for approval</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Preview */}
              <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-xl border-2 border-rose-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Eye className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Preview</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Test Order Amount
                    </label>
                    <input
                      type="number"
                      placeholder="100.00"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                  <div className="bg-white rounded-lg p-3 text-sm">
                    <div className="font-bold text-black mb-2">Result:</div>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Friend gets:</span>
                        <span className="font-semibold text-green-600">AED 25 credit</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Referrer gets:</span>
                        <span className="font-semibold text-rose-600">AED 20 credit</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message Templates */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Messages</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Share Template
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Join me at DashDine! Get AED 25 off your first order. Use my referral link: [LINK]"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] resize-none"
                    />
                  </div>
                  <div className="flex gap-2 max-sm:flex-wrap">
                    <button className="flex-1 px-3 py-2 text-xs font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                      <MessageSquare className="w-3 h-3 inline mr-1" />
                      WhatsApp
                    </button>
                    <button className="flex-1 px-3 py-2 text-xs font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                      <Phone className="w-3 h-3 inline mr-1" />
                      SMS
                    </button>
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
