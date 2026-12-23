import React, { useState } from 'react';
import {
  ArrowLeft, Plus, Search, Filter, Download, Upload, Save, Eye, History,
  Crown, TrendingUp, TrendingDown, Users, DollarSign, Coins, Gift,
  Settings, Edit, Copy, Power, MoreVertical, Check, X, Play, MapPin,
  ShoppingBag, Calendar, Target, Award, Zap, Shield, AlertTriangle,
  Info, ChevronRight, Percent, Tag, Clock, Home, Building2, Sparkles,
  BadgeCheck, Lock, AlertCircle, ChevronDown, CreditCard, Star, Flame,
  BarChart3, UserPlus
} from 'lucide-react';

interface TiersScreenProps {
  onBack: () => void;
}

export function TiersScreen({ onBack }: TiersScreenProps) {
  const [view, setView] = useState<'overview' | 'builder'>('overview');
  const [builderMode, setBuilderMode] = useState<'new' | 'edit'>('new');
  const [selectedTier, setSelectedTier] = useState<any | null>(null);

  // Form state for builder
  const [tierName, setTierName] = useState('');
  const [tierRank, setTierRank] = useState(1);
  const [qualificationMethod, setQualificationMethod] = useState<'spend' | 'visit' | 'points' | 'mixed'>('spend');
  const [spendThreshold, setSpendThreshold] = useState(0);
  const [visitsThreshold, setVisitsThreshold] = useState(0);
  const [evaluationWindow, setEvaluationWindow] = useState<30 | 60 | 90 | 365>(90);
  const [earnMultiplier, setEarnMultiplier] = useState<1 | 1.25 | 1.5 | 2>(1);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [downgradeGracePeriod, setDowngradeGracePeriod] = useState(30);

  // Mock data - Tiers
  const tiers = [
    {
      id: '1',
      name: 'Bronze',
      rank: 1,
      icon: '🥉',
      color: '#CD7F32',
      qualification: 'Auto-enrolled on first visit',
      qualificationDetails: { type: 'auto', threshold: 0 },
      members: 8450,
      earnMultiplier: 1,
      perks: ['Base points', 'Birthday gift'],
      status: 'Active',
      effectiveFrom: '2026-01-01',
      effectiveTo: null
    },
    {
      id: '2',
      name: 'Silver',
      rank: 2,
      icon: '🥈',
      color: '#C0C0C0',
      qualification: 'AED 2,000 in 90 days',
      qualificationDetails: { type: 'spend', threshold: 2000, window: 90 },
      members: 2340,
      earnMultiplier: 1.25,
      perks: ['1.25x points', 'Birthday gift', '5% off'],
      status: 'Active',
      effectiveFrom: '2026-01-01',
      effectiveTo: null
    },
    {
      id: '3',
      name: 'Gold',
      rank: 3,
      icon: '🥇',
      color: '#FFD700',
      qualification: 'AED 5,000 in 90 days',
      qualificationDetails: { type: 'spend', threshold: 5000, window: 90 },
      members: 890,
      earnMultiplier: 1.5,
      perks: ['1.5x points', 'Free dessert/month', 'Birthday gift', '10% off', 'Priority support'],
      status: 'Active',
      effectiveFrom: '2026-01-01',
      effectiveTo: null
    },
    {
      id: '4',
      name: 'Platinum',
      rank: 4,
      icon: '💎',
      color: '#E5E4E2',
      qualification: 'AED 10,000 in 90 days',
      qualificationDetails: { type: 'spend', threshold: 10000, window: 90 },
      members: 185,
      earnMultiplier: 2,
      perks: ['2x points', 'Free item/month', 'Birthday reward', '15% off', 'VIP support', 'Exclusive events'],
      status: 'Active',
      effectiveFrom: '2026-01-15',
      effectiveTo: null
    }
  ];

  // Mock data - KPIs
  const kpiData = [
    { label: 'Active Tiers', value: 4, icon: Crown, color: 'rose' },
    { label: 'Members Enrolled', value: '11.9K', icon: Users, color: 'blue' },
    { label: 'Tier Upgrades (MTD)', value: 234, icon: TrendingUp, color: 'green' },
    { label: 'Tier Downgrades (MTD)', value: 18, icon: TrendingDown, color: 'orange' },
    { label: 'Revenue from Members (MTD)', value: 'AED 845K', icon: DollarSign, color: 'purple' },
    { label: 'Points Issued (MTD)', value: '187.5K', icon: Coins, color: 'amber' }
  ];

  // OVERVIEW SCREEN
  if (view === 'overview') {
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
                <h1 className="text-xl font-bold text-black">Loyalty Tiers</h1>
                <p className="text-xs text-gray-600">Manage tier structure and benefits</p>
              </div>
            </div>

            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg">
                <Building2 className="w-4 h-4 text-gray-600" />
                <select className="text-sm font-semibold text-gray-700 bg-transparent focus:outline-none">
                  <option>All Outlets</option>
                  <option>Downtown</option>
                  <option>Marina</option>
                  <option>Mall of Emirates</option>
                </select>
              </div>
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                <Settings className="w-4 h-4 inline mr-1" />
                Settings
              </button>
              <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                Publish Changes
              </button>
              <button
                onClick={() => {
                  setBuilderMode('new');
                  setView('builder');
                }}
                className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New Tier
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

            {/* Tier Cards */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-black">Tier Structure</h2>
                <p className="text-sm text-gray-600">
                  <Users className="w-4 h-4 inline mr-1" />
                  {tiers.reduce((sum, tier) => sum + tier.members, 0).toLocaleString()} total members
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all group"
                  >
                    {/* Tier Header with Color Accent */}
                    <div
                      className="h-2"
                      style={{ backgroundColor: tier.color }}
                    />
                    
                    <div className="p-5 space-y-4">
                      {/* Tier Name & Icon */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl sm:text-4xl">{tier.icon}</span>
                          <div>
                            <h3 className="text-lg font-bold text-black">{tier.name}</h3>
                            <p className="text-xs text-gray-500">Rank {tier.rank}</p>
                          </div>
                        </div>
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full whitespace-nowrap">
                          {tier.status}
                        </span>
                      </div>

                      {/* Qualification Summary */}
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="text-xs font-bold text-gray-500 uppercase mb-1">
                          Qualification
                        </div>
                        <div className="text-sm font-semibold text-black">
                          {tier.qualification}
                        </div>
                      </div>

                      {/* Members Count */}
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-700">
                          <span className="font-bold text-black">{tier.members.toLocaleString()}</span> members
                        </span>
                      </div>

                      {/* Key Perks */}
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase mb-2">
                          Key Perks
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {tier.perks.slice(0, 3).map((perk, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-rose-50 text-rose-700 text-xs font-semibold rounded-md whitespace-nowrap"
                            >
                              {perk}
                            </span>
                          ))}
                          {tier.perks.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-md whitespace-nowrap">
                              +{tier.perks.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="pt-3 border-t border-gray-200 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity max-sm:flex-wrap">
                        <button
                          onClick={() => {
                            setSelectedTier(tier);
                            setBuilderMode('edit');
                            setView('builder');
                          }}
                          className="flex-1 px-3 py-2 text-xs font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
                        >
                          <Edit className="w-3 h-3 inline mr-1" />
                          Edit
                        </button>
                        <button className="flex-1 px-3 py-2 text-xs font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                          <Copy className="w-3 h-3 inline mr-1" />
                          Duplicate
                        </button>
                        <button className="px-3 py-2 text-xs font-bold text-red-600 border-2 border-red-200 rounded-lg hover:bg-red-50 whitespace-nowrap">
                          <Power className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rules & Transitions Panel */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
              {/* Tier Transitions */}
              <div className="xl:col-span-8 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 bg-rose-100 rounded-lg">
                      <Zap className="w-5 h-5 text-rose-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-black">Tier Transitions</h3>
                      <p className="text-xs text-gray-600">Configure upgrade and downgrade logic</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg flex-shrink-0">
                    <Settings className="w-4 h-4 text-gray-600" />
                  </button>
                </div>

                <div className="space-y-5">
                  {/* Upgrade Logic */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      <TrendingUp className="w-4 h-4 inline mr-1" />
                      Upgrade Logic
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center gap-3 p-3 border-2 border-rose-200 bg-rose-50 rounded-lg cursor-pointer">
                        <input
                          type="radio"
                          name="upgrade"
                          defaultChecked
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                        />
                        <div>
                          <div className="text-sm font-semibold text-black">Immediate</div>
                          <div className="text-xs text-gray-600">Upgrade as soon as qualified</div>
                        </div>
                      </label>
                      <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="radio"
                          name="upgrade"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                        />
                        <div>
                          <div className="text-sm font-semibold text-black">Monthly Evaluation</div>
                          <div className="text-xs text-gray-600">Upgrade on 1st of month</div>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Downgrade Logic */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      <TrendingDown className="w-4 h-4 inline mr-1" />
                      Downgrade Grace Period
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[0, 30, 60, 90].map((days) => (
                        <label
                          key={days}
                          className="flex items-center justify-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="downgrade"
                            defaultChecked={days === 30}
                            className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                          />
                          <span className="text-sm font-semibold text-black">
                            {days === 0 ? 'None' : `${days} days`}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Evaluation Window */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Evaluation Window
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[30, 60, 90, 365].map((days) => (
                        <label
                          key={days}
                          className="flex items-center justify-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="evaluation"
                            defaultChecked={days === 90}
                            className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                          />
                          <span className="text-sm font-semibold text-black">
                            {days === 365 ? '1 year' : `${days} days`}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Keep Tier Toggle */}
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Keep tier after upgrade</div>
                      <div className="text-xs text-gray-600">
                        Maintain tier for grace period even if spend drops
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Preview / Simulator */}
              <div className="xl:col-span-4 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Target className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-black">Tier Simulator</h3>
                    <p className="text-xs text-gray-600">Calculate tier eligibility</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Input Fields */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Total Spend (AED)
                    </label>
                    <input
                      type="number"
                      placeholder="0"
                      defaultValue="3500"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Number of Visits
                    </label>
                    <input
                      type="number"
                      placeholder="0"
                      defaultValue="12"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Current Points
                    </label>
                    <input
                      type="number"
                      placeholder="0"
                      defaultValue="850"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Period (days)
                    </label>
                    <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>30 days</option>
                      <option>60 days</option>
                      <option selected>90 days</option>
                      <option>365 days</option>
                    </select>
                  </div>

                  {/* Result */}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-lg p-4 mb-4">
                      <div className="text-xs font-bold text-gray-600 uppercase mb-2">
                        Current Tier
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl sm:text-2xl">🥈</span>
                        <span className="text-xl font-bold text-black">Silver</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Zap className="w-4 h-4 text-rose-600" />
                        <span>1.25x points multiplier</span>
                      </div>
                    </div>

                    {/* Progress to Next Tier */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-gray-600">Progress to Gold</span>
                        <span className="text-xs font-bold text-rose-600">70%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-rose-500 to-purple-500"
                          style={{ width: '70%' }}
                        />
                      </div>
                      <p className="text-xs text-gray-600 mt-2">
                        <span className="font-bold text-black">AED 1,500</span> more in 90 days to reach Gold
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tier Revenue Attribution */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <BarChart3 className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-black">Tier Revenue Attribution</h3>
                    <p className="text-xs text-gray-600">Month-to-date performance by tier</p>
                  </div>
                </div>
                <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <Download className="w-4 h-4 inline mr-1" />
                  Export
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {tiers.map((tier, idx) => {
                  const revenues = [125000, 280000, 315000, 125000];
                  const avgBills = [85, 120, 185, 285];
                  const visits = [1470, 2333, 1702, 439];
                  
                  return (
                    <div
                      key={tier.id}
                      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl sm:text-2xl">{tier.icon}</span>
                        <span className="font-bold text-black">{tier.name}</span>
                      </div>
                      <div className="space-y-2">
                        <div>
                          <div className="text-xs text-gray-600">Revenue</div>
                          <div className="text-lg font-bold text-black">
                            AED {(revenues[idx] / 1000).toFixed(0)}K
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Avg Bill</span>
                          <span className="font-bold text-black">AED {avgBills[idx]}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Visits</span>
                          <span className="font-bold text-black">{visits[idx].toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // TIER BUILDER SCREEN
  return (
    <div className="flex flex-col h-dvh bg-gray-50">
      {/* Sticky Header */}
      <div className=" relative flex-shrink-0 min-h-18 bg-white border-b border-gray-200 z-30 shadow-sm">
        <div className="min-h-18 px-4 sm:px-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
          <div className="flex items-center gap-4 max-2xl:flex-wrap">
            <button
              onClick={() => setView('overview')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">
                {builderMode === 'new' ? 'Create New Tier' : `Edit ${selectedTier?.name} Tier`}
              </h1>
              <p className="text-xs text-gray-600">
                {builderMode === 'new' ? 'Define tier qualification and benefits' : 'Modify tier configuration'}
              </p>
            </div>
            <span className="px-3 py-1.5 bg-amber-100 text-amber-700 text-xs font-bold rounded-full whitespace-nowrap">
              Draft
            </span>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <History className="w-4 h-4 inline mr-1" />
              Version History
            </button>
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <Play className="w-4 h-4 inline mr-1" />
              Test
            </button>
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <Save className="w-4 h-4 inline mr-1" />
              Save Draft
            </button>
            <button className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap">
              <Check className="w-4 h-4 inline mr-1" />
              Publish
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 w-full overflow-y-auto">
        {/* Tier Meta Strip */}
        <div className="bg-white border-b border-gray-200 p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-4">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Tier Name
              </label>
              <input
                type="text"
                placeholder="e.g., Gold"
                value={tierName}
                onChange={(e) => setTierName(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                defaultValue={builderMode === 'edit' ? selectedTier?.name : ''}
              />
            </div>
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Tier Rank
              </label>
              <input
                type="number"
                min="1"
                value={tierRank}
                onChange={(e) => setTierRank(parseInt(e.target.value))}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                defaultValue={builderMode === 'edit' ? selectedTier?.rank : 1}
              />
            </div>
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Effective From
              </label>
              <input
                type="date"
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                defaultValue={builderMode === 'edit' ? selectedTier?.effectiveFrom : '2026-03-01'}
              />
            </div>
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Effective To
              </label>
              <input
                type="date"
                placeholder="No end date"
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
              />
            </div>
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-2">
                Badge Icon
              </label>
              <div className="flex gap-2 max-sm:flex-wrap">
                <button className="flex-1 px-4 py-2.5 text-2xl border-2 border-rose-200 bg-rose-50 rounded-lg hover:bg-rose-100 whitespace-nowrap">
                  👑
                </button>
                <button className="p-2.5 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Panel Builder Layout */}
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* LEFT PANEL - Eligibility */}
            <div className="lg:col-span-4 space-y-6">
              {/* Qualification Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-5">
                  <Target className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Qualification</h3>
                </div>

                {/* Qualification Method */}
                <div className="space-y-3 mb-5">
                  <label className="block text-xs font-bold text-gray-600 mb-2">
                    Qualification Method
                  </label>
                  
                  <label className="flex items-center gap-3 p-3 border-2 border-rose-200 bg-rose-50 rounded-lg cursor-pointer">
                    <input
                      type="radio"
                      name="qualification"
                      checked={qualificationMethod === 'spend'}
                      onChange={() => setQualificationMethod('spend')}
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Spend-based</div>
                      <div className="text-xs text-gray-600">Qualify by total spend amount</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="qualification"
                      checked={qualificationMethod === 'visit'}
                      onChange={() => setQualificationMethod('visit')}
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Visit-based</div>
                      <div className="text-xs text-gray-600">Qualify by number of visits</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="qualification"
                      checked={qualificationMethod === 'points'}
                      onChange={() => setQualificationMethod('points')}
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Points-earned</div>
                      <div className="text-xs text-gray-600">Qualify by points accumulated</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="qualification"
                      checked={qualificationMethod === 'mixed'}
                      onChange={() => setQualificationMethod('mixed')}
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Mixed (AND/OR)</div>
                      <div className="text-xs text-gray-600">Combine multiple criteria</div>
                    </div>
                  </label>
                </div>

                {/* Threshold Fields */}
                {qualificationMethod === 'spend' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Spend Threshold (AED)
                      </label>
                      <input
                        type="number"
                        placeholder="0"
                        value={spendThreshold}
                        onChange={(e) => setSpendThreshold(parseInt(e.target.value))}
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                  </div>
                )}

                {qualificationMethod === 'visit' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Number of Visits
                      </label>
                      <input
                        type="number"
                        placeholder="0"
                        value={visitsThreshold}
                        onChange={(e) => setVisitsThreshold(parseInt(e.target.value))}
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                  </div>
                )}

                {/* Evaluation Window */}
                <div className="pt-4 border-t border-gray-200">
                  <label className="block text-xs font-bold text-gray-600 mb-2">
                    Evaluation Window
                  </label>
                  <select
                    value={evaluationWindow}
                    onChange={(e) => setEvaluationWindow(parseInt(e.target.value) as any)}
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                  >
                    <option value={30}>Rolling 30 days</option>
                    <option value={60}>Rolling 60 days</option>
                    <option value={90}>Rolling 90 days</option>
                    <option value={365}>Rolling 365 days</option>
                  </select>
                </div>

                {/* Channel Scope */}
                <div className="pt-4">
                  <label className="block text-xs font-bold text-gray-600 mb-2">
                    Channel Scope
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                      />
                      <span className="text-sm text-gray-700">Dine-in</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                      />
                      <span className="text-sm text-gray-700">Takeaway</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                      />
                      <span className="text-sm text-gray-700">Delivery</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                      />
                      <span className="text-sm text-gray-700">Online Orders</span>
                    </label>
                  </div>
                </div>

                {/* Outlet Scope */}
                <div className="pt-4">
                  <label className="block text-xs font-bold text-gray-600 mb-2">
                    Outlet Scope
                  </label>
                  <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                    <option>All Outlets</option>
                    <option>Selected Outlets</option>
                  </select>
                </div>
              </div>

              {/* Entry Policy Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <UserPlus className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Entry Policy</h3>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Auto-enroll on first visit</div>
                      <div className="text-xs text-gray-600">New customers automatically join this tier</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Manual assign allowed</div>
                      <div className="text-xs text-gray-600">Admins can manually assign customers</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* MIDDLE PANEL - Benefits */}
            <div className="lg:col-span-5 space-y-6">
              {/* Points Benefits Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-5">
                  <Coins className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Points Benefits</h3>
                </div>

                <div className="space-y-4">
                  {/* Earn Multiplier */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Earn Multiplier
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[1, 1.25, 1.5, 2].map((mult) => (
                        <label
                          key={mult}
                          className="flex items-center justify-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="earnMultiplier"
                            checked={earnMultiplier === mult}
                            onChange={() => setEarnMultiplier(mult as any)}
                            className="w-4 h-4 text-[#F43F5E] border-gray-300 focus:ring-[#F43F5E]"
                          />
                          <span className="text-sm font-bold text-black">{mult}x</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Bonus Points */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Bonus Points Per Bill (Optional)
                    </label>
                    <input
                      type="number"
                      placeholder="0"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>

                  {/* Points Expiry Extension */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Points Expiry Extension (Days)
                    </label>
                    <input
                      type="number"
                      placeholder="0"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                </div>
              </div>

              {/* Discount/Perks Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-5">
                  <Gift className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Discounts & Perks</h3>
                </div>

                <div className="space-y-4">
                  {/* Discount Percentage */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Discount Percentage (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="0"
                      value={discountPercent}
                      onChange={(e) => setDiscountPercent(parseInt(e.target.value))}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>

                  {/* Discount Cap */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Cap Per Bill (AED)
                    </label>
                    <input
                      type="number"
                      placeholder="No cap"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>

                  {/* Free Item Reward */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Free Item Reward
                    </label>
                    <div className="flex gap-2">
                      <select className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E] min-w-0">
                        <option value="">None</option>
                        <option>Free Dessert</option>
                        <option>Free Appetizer</option>
                        <option>Free Beverage</option>
                      </select>
                      <select className="w-32 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                        <option>Per visit</option>
                        <option>Per week</option>
                        <option>Per month</option>
                      </select>
                    </div>
                  </div>

                  {/* Birthday Reward */}
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Birthday reward voucher</div>
                      <div className="text-xs text-gray-600">Send special voucher on customer birthday</div>
                    </div>
                  </label>

                  {/* Priority Support */}
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Priority support / VIP tag</div>
                      <div className="text-xs text-gray-600">Mark customer as VIP in system</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Redemption Boosts Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-5">
                  <Sparkles className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Redemption Boosts</h3>
                </div>

                <div className="space-y-4">
                  {/* Better Redemption Rate */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Enhanced Redemption Rate
                    </label>
                    <div className="flex gap-2 items-center max-2xl:flex-wrap">
                      <input
                        type="number"
                        placeholder="100"
                        defaultValue="100"
                        className="w-24 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                      <span className="text-sm text-gray-600">points =</span>
                      <input
                        type="number"
                        placeholder="10"
                        defaultValue="12"
                        className="w-24 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                      <span className="text-sm text-gray-600">AED</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Standard rate: 100 pts = AED 10
                    </p>
                  </div>

                  {/* Redemption Cap */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Redemption Cap Increase (Optional)
                    </label>
                    <input
                      type="number"
                      placeholder="No increase"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Additional redemption limit per bill (AED)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL - Controls & Preview */}
            <div className="lg:col-span-3 space-y-6">
              {/* Guards Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-5">
                  <Shield className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Guards</h3>
                </div>

                <div className="space-y-4">
                  {/* Exclusions */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Exclusions
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Discounted bills</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Gift cards</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                        />
                        <span className="text-sm text-gray-700">Staff meals</span>
                      </label>
                    </div>
                  </div>

                  {/* Max Benefits */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Max Benefits Per Day
                    </label>
                    <input
                      type="number"
                      placeholder="Unlimited"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Max Benefits Per Month
                    </label>
                    <input
                      type="number"
                      placeholder="Unlimited"
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>

                  {/* Fraud Prevention */}
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Fraud prevention</div>
                      <div className="text-xs text-gray-600">Block if abnormal refunds detected</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Tier Transitions Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-5">
                  <Zap className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Tier Transitions</h3>
                </div>

                <div className="space-y-4">
                  {/* Downgrade Grace Period */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">
                      Downgrade Grace Period (Days)
                    </label>
                    <input
                      type="number"
                      value={downgradeGracePeriod}
                      onChange={(e) => setDowngradeGracePeriod(parseInt(e.target.value))}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>

                  {/* Requalification Rule */}
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Requalification rule</div>
                      <div className="text-xs text-gray-600">Keep tier if within 80% threshold</div>
                    </div>
                  </label>

                  {/* Manual Override */}
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F43F5E] border-gray-300 rounded focus:ring-[#F43F5E]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-black">Manual override</div>
                      <div className="text-xs text-gray-600">Allow admin manual adjustments</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Preview Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-5">
                  <Eye className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base font-bold text-black">Preview</h3>
                </div>

                <div className="space-y-4">
                  {/* Sample Customer Input */}
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Sample Monthly Spend
                      </label>
                      <input
                        type="number"
                        placeholder="2000"
                        defaultValue="2000"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">
                        Monthly Visits
                      </label>
                      <input
                        type="number"
                        placeholder="8"
                        defaultValue="8"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                  </div>

                  {/* Calculation Result */}
                  <div className="pt-4 border-t border-gray-200 bg-gradient-to-br from-rose-50 to-purple-50 rounded-lg p-4">
                    <div className="text-xs font-bold text-gray-600 uppercase mb-3">
                      Estimated Benefits
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">Base Points</span>
                        <span className="font-bold text-black">200 pts</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">With Multiplier</span>
                        <span className="font-bold text-rose-600">250 pts</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">Discount Value</span>
                        <span className="font-bold text-black">AED 100</span>
                      </div>
                      <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
                        <span className="text-sm font-bold text-gray-700">Total Value</span>
                        <span className="text-base font-bold text-rose-600">AED 125</span>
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
