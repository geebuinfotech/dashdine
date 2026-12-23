import React, { useState } from 'react';
import {
  ArrowLeft, Plus, Search, Filter, Download, Upload, Save, Eye, History,
  Coins, TrendingUp, Gift, Clock, AlertTriangle, Calendar, Settings,
  Edit, Copy, Archive, MoreVertical, Check, X, Play, MapPin, Users,
  DollarSign, ShoppingBag, Percent, Zap, Shield, Bell, Info, ChevronRight,
  Home, Target, Tag, Award
} from 'lucide-react';

interface PointsRulesScreenProps {
  onBack: () => void;
}

export function PointsRulesScreen({ onBack }: PointsRulesScreenProps) {
  const [view, setView] = useState<'list' | 'builder'>('list');
  const [builderMode, setBuilderMode] = useState<'new' | 'edit'>('new');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRule, setSelectedRule] = useState<any | null>(null);
  const [showDrawer, setShowDrawer] = useState(false);
  const [ruleType, setRuleType] = useState<'earn' | 'redeem'>('earn');
  const [earnBasis, setEarnBasis] = useState<'spend' | 'visit' | 'item' | 'bonus'>('spend');

  // Mock data
  const pointsRules = [
    {
      id: '1',
      priority: 1,
      name: 'Base Spend Earn Rule',
      type: 'Earn',
      scope: 'All Outlets • All Channels',
      earnRate: '1 pt per AED 10',
      redeemRate: '-',
      dailyCap: '500 pts',
      monthlyCap: '5000 pts',
      status: 'Active',
      effectiveFrom: '2026-01-01',
      effectiveTo: 'No end date',
      outlets: ['All'],
      channels: ['Dine-in', 'Takeaway', 'Delivery'],
      segments: ['All Customers'],
      stackable: true
    },
    {
      id: '2',
      priority: 2,
      name: 'Gold Tier Bonus',
      type: 'Earn',
      scope: 'All Outlets • Gold Tier',
      earnRate: '1.5x multiplier',
      redeemRate: '-',
      dailyCap: '750 pts',
      monthlyCap: '10000 pts',
      status: 'Active',
      effectiveFrom: '2026-01-05',
      effectiveTo: 'No end date',
      outlets: ['All'],
      channels: ['All'],
      segments: ['Gold Tier'],
      stackable: true
    },
    {
      id: '3',
      priority: 3,
      name: 'Standard Redemption',
      type: 'Redeem',
      scope: 'All Outlets • All Channels',
      earnRate: '-',
      redeemRate: '100 pts = AED 10',
      dailyCap: '-',
      monthlyCap: '-',
      status: 'Active',
      effectiveFrom: '2026-01-01',
      effectiveTo: 'No end date',
      outlets: ['All'],
      channels: ['All'],
      segments: ['All Customers'],
      stackable: false
    },
    {
      id: '4',
      priority: 4,
      name: 'Weekend Bonus',
      type: 'Earn',
      scope: 'Selected Outlets • Dine-in',
      earnRate: '2x multiplier',
      redeemRate: '-',
      dailyCap: '1000 pts',
      monthlyCap: '-',
      status: 'Scheduled',
      effectiveFrom: '2026-03-01',
      effectiveTo: '2026-06-30',
      outlets: ['Downtown', 'Marina'],
      channels: ['Dine-in'],
      segments: ['All Customers'],
      stackable: true
    },
    {
      id: '5',
      priority: 5,
      name: 'Birthday Month Special',
      type: 'Earn',
      scope: 'All Outlets • All Channels',
      earnRate: '3x multiplier',
      redeemRate: '-',
      dailyCap: '-',
      monthlyCap: '-',
      status: 'Active',
      effectiveFrom: '2026-01-01',
      effectiveTo: 'No end date',
      outlets: ['All'],
      channels: ['All'],
      segments: ['All Customers'],
      stackable: true
    },
    {
      id: '6',
      priority: 10,
      name: 'Platinum Premium Redemption',
      type: 'Redeem',
      scope: 'All Outlets • Platinum Tier',
      earnRate: '-',
      redeemRate: '100 pts = AED 12',
      dailyCap: '-',
      monthlyCap: '-',
      status: 'Active',
      effectiveFrom: '2026-01-10',
      effectiveTo: 'No end date',
      outlets: ['All'],
      channels: ['All'],
      segments: ['Platinum Tier'],
      stackable: false
    }
  ];

  const kpiData = [
    { label: 'Active Rules', value: 5, icon: Check, color: 'green' },
    { label: 'Draft Rules', value: 2, icon: Edit, color: 'amber' },
    { label: 'Scheduled Rules', value: 1, icon: Calendar, color: 'blue' },
    { label: 'Points Issued (MTD)', value: '245.8K', icon: TrendingUp, color: 'rose' },
    { label: 'Points Redeemed (MTD)', value: '128.3K', icon: Gift, color: 'purple' },
    { label: 'Expiring (30d)', value: '12.5K', icon: AlertTriangle, color: 'orange' }
  ];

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
                <h1 className="text-xl font-bold text-black">Points Rule Builder</h1>
                <p className="text-xs text-gray-600">
                  {builderMode === 'new' ? 'Create new points rule' : 'Edit existing rule'}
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
                Test Rule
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
          {/* Rule Meta Strip */}
          <div className="bg-white border-b border-gray-200 p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-4">
                <label className="block text-xs font-bold text-gray-600 mb-2">Rule Name</label>
                <input
                  type="text"
                  placeholder="e.g., Base Spend Earn Rule"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                  defaultValue={builderMode === 'edit' ? 'Base Spend Earn Rule' : ''}
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-gray-600 mb-2">Rule Type</label>
                <select
                  value={ruleType}
                  onChange={(e) => setRuleType(e.target.value as 'earn' | 'redeem')}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                >
                  <option value="earn">Earn</option>
                  <option value="redeem">Redeem</option>
                </select>
              </div>
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-gray-600 mb-2">Priority</label>
                <input
                  type="number"
                  placeholder="1"
                  min="1"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                  defaultValue="1"
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-gray-600 mb-2">Effective From</label>
                <input
                  type="date"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                  defaultValue="2026-01-01"
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-gray-600 mb-2">Effective To</label>
                <input
                  type="date"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                  placeholder="No end date"
                />
              </div>
            </div>
          </div>

          {/* 3-Panel Builder Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6">
            {/* Left Panel - Eligibility */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-[#F43F5E]" />
                  <h3 className="font-bold text-black">Outlets</h3>
                </div>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="radio" name="outlets" defaultChecked className="w-4 h-4 text-[#F43F5E]" />
                    <div>
                      <div className="text-sm font-semibold text-black">All Outlets</div>
                      <div className="text-xs text-gray-500">Apply to all locations</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="radio" name="outlets" className="w-4 h-4 text-[#F43F5E]" />
                    <div>
                      <div className="text-sm font-semibold text-black">Selected Outlets</div>
                      <div className="text-xs text-gray-500">Choose specific locations</div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Home className="w-5 h-5 text-[#F43F5E]" />
                  <h3 className="font-bold text-black">Channels</h3>
                </div>
                <div className="space-y-2">
                  {['Dine-in', 'Takeaway', 'Delivery', 'Online', 'Aggregators'].map((channel) => (
                    <label key={channel} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <input type="checkbox" defaultChecked={['Dine-in', 'Takeaway', 'Delivery'].includes(channel)} className="w-4 h-4 text-[#F43F5E] rounded" />
                      <span className="text-sm text-black">{channel}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-[#F43F5E]" />
                  <h3 className="font-bold text-black">Customer Eligibility</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="radio" name="customers" defaultChecked className="w-4 h-4 text-[#F43F5E]" />
                      <div>
                        <div className="text-sm font-semibold text-black">All Customers</div>
                        <div className="text-xs text-gray-500">Everyone is eligible</div>
                      </div>
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="radio" name="customers" className="w-4 h-4 text-[#F43F5E]" />
                      <div>
                        <div className="text-sm font-semibold text-black">Members Only</div>
                        <div className="text-xs text-gray-500">Loyalty members only</div>
                      </div>
                    </label>
                  </div>
                  <div className="pl-7 space-y-2">
                    {['Standard', 'Silver', 'Gold', 'Platinum'].map((tier) => (
                      <label key={tier} className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 text-[#F43F5E] rounded" />
                        <span className="text-sm text-gray-700">{tier} Tier</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-[#F43F5E]" />
                  <h3 className="font-bold text-black">Time Rules</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Days</label>
                    <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>All Days</option>
                      <option>Weekdays Only</option>
                      <option>Weekends Only</option>
                      <option>Custom</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Time Window (Optional)</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input type="time" className="px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="From" />
                      <input type="time" className="px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="To" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Panel - Rule Logic */}
            <div className="lg:col-span-5 space-y-4">
              {ruleType === 'earn' ? (
                <>
                  <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <Coins className="w-5 h-5 text-[#F43F5E]" />
                      <h3 className="font-bold text-black">Earn Basis</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <button
                        onClick={() => setEarnBasis('spend')}
                        className={`p-4 border-2 rounded-xl text-left transition-all ${
                          earnBasis === 'spend'
                            ? 'border-[#F43F5E] bg-rose-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <DollarSign className={`w-6 h-6 mb-2 ${earnBasis === 'spend' ? 'text-[#F43F5E]' : 'text-gray-400'}`} />
                        <div className="text-sm font-bold text-black">Spend-based</div>
                        <div className="text-xs text-gray-500">Per AED spent</div>
                      </button>
                      <button
                        onClick={() => setEarnBasis('visit')}
                        className={`p-4 border-2 rounded-xl text-left transition-all ${
                          earnBasis === 'visit'
                            ? 'border-[#F43F5E] bg-rose-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Target className="w-6 h-6 mb-2 text-gray-400" />
                        <div className="text-sm font-bold text-black">Visit-based</div>
                        <div className="text-xs text-gray-500">Per visit/stamp</div>
                      </button>
                      <button
                        onClick={() => setEarnBasis('item')}
                        className={`p-4 border-2 rounded-xl text-left transition-all ${
                          earnBasis === 'item'
                            ? 'border-[#F43F5E] bg-rose-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <ShoppingBag className="w-6 h-6 mb-2 text-gray-400" />
                        <div className="text-sm font-bold text-black">Item/Category</div>
                        <div className="text-xs text-gray-500">Specific items</div>
                      </button>
                      <button
                        onClick={() => setEarnBasis('bonus')}
                        className={`p-4 border-2 rounded-xl text-left transition-all ${
                          earnBasis === 'bonus'
                            ? 'border-[#F43F5E] bg-rose-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Zap className="w-6 h-6 mb-2 text-gray-400" />
                        <div className="text-sm font-bold text-black">Bonus Multiplier</div>
                        <div className="text-xs text-gray-500">Campaign boost</div>
                      </button>
                    </div>

                    {earnBasis === 'spend' && (
                      <div className="space-y-4 pt-4 border-t border-gray-200">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-gray-600 mb-2">Earn X Points</label>
                            <input
                              type="number"
                              defaultValue="1"
                              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-600 mb-2">Per AED Y</label>
                            <input
                              type="number"
                              defaultValue="10"
                              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-2">Minimum Bill Amount</label>
                          <input
                            type="number"
                            placeholder="0"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked className="w-4 h-4 text-[#F43F5E] rounded" />
                            <span className="text-sm text-black">Earn on net sales (after discounts)</span>
                          </label>
                          <label className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4 text-[#F43F5E] rounded" />
                            <span className="text-sm text-black">Exclude VAT from calculation</span>
                          </label>
                          <label className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4 text-[#F43F5E] rounded" />
                            <span className="text-sm text-black">Include service charge</span>
                          </label>
                        </div>
                      </div>
                    )}

                    {earnBasis === 'visit' && (
                      <div className="space-y-4 pt-4 border-t border-gray-200">
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-2">Points Per Visit</label>
                          <input
                            type="number"
                            defaultValue="50"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-2">Visit Definition</label>
                          <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                            <option>Bill Closed</option>
                            <option>Order Delivered</option>
                            <option>Payment Received</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-2">Max Visits Per Day</label>
                          <input
                            type="number"
                            placeholder="Unlimited"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                          />
                        </div>
                      </div>
                    )}

                    {earnBasis === 'item' && (
                      <div className="space-y-4 pt-4 border-t border-gray-200">
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-2">Eligible Items/Categories</label>
                          <button className="w-full px-4 py-2.5 text-sm border-2 border-dashed border-gray-300 rounded-lg hover:border-[#F43F5E] hover:bg-rose-50 text-gray-600">
                            <Plus className="w-4 h-4 inline mr-1" />
                            Add Items or Categories
                          </button>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-2">Points Per Item</label>
                          <input
                            type="number"
                            defaultValue="10"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                          />
                        </div>
                      </div>
                    )}

                    {earnBasis === 'bonus' && (
                      <div className="space-y-4 pt-4 border-t border-gray-200">
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-2">Multiplier</label>
                          <select className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                            <option>1.5x (50% bonus)</option>
                            <option>2x (Double points)</option>
                            <option>3x (Triple points)</option>
                            <option>Custom</option>
                          </select>
                        </div>
                        <div className="p-4 bg-amber-50 border-2 border-amber-200 rounded-lg">
                          <div className="flex items-start gap-2">
                            <Info className="w-4 h-4 text-amber-600 mt-0.5" />
                            <div className="text-xs text-amber-800">
                              This multiplier applies on top of base earn rules. Make sure to set proper eligibility and time windows.
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="bg-white border border-gray-200 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Gift className="w-5 h-5 text-[#F43F5E]" />
                    <h3 className="font-bold text-black">Redemption Configuration</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-600 mb-2">Points Amount</label>
                        <input
                          type="number"
                          defaultValue="100"
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-600 mb-2">= AED Value</label>
                        <input
                          type="number"
                          defaultValue="10"
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Minimum Points to Redeem</label>
                      <input
                        type="number"
                        defaultValue="100"
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-2">Max Redemption Per Bill</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                          <option>Fixed AED</option>
                          <option>Percentage</option>
                          <option>Unlimited</option>
                        </select>
                        <input
                          type="number"
                          placeholder="Amount"
                          className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 text-[#F43F5E] rounded" />
                        <span className="text-sm text-black">Allow redemption on discounted bills</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-[#F43F5E] rounded" />
                        <span className="text-sm text-black">Allow partial redemption</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Panel - Caps, Guards, Preview */}
            <div className="lg:col-span-3 space-y-4">
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-[#F43F5E]" />
                  <h3 className="font-bold text-black">Caps</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Max Points Per Bill</label>
                    <input
                      type="number"
                      placeholder="Unlimited"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Max Points Per Day</label>
                    <input
                      type="number"
                      placeholder="Unlimited"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Max Points Per Month</label>
                    <input
                      type="number"
                      placeholder="Unlimited"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-[#F43F5E]" />
                  <h3 className="font-bold text-black">Anti-abuse</h3>
                </div>
                <div className="space-y-2">
                  <label className="flex items-start gap-2">
                    <input type="checkbox" defaultChecked className="w-4 h-4 mt-0.5 text-[#F43F5E] rounded" />
                    <div>
                      <div className="text-sm text-black">Block on refunds/voids</div>
                      <div className="text-xs text-gray-500">Don't earn on cancelled orders</div>
                    </div>
                  </label>
                  <label className="flex items-start gap-2">
                    <input type="checkbox" defaultChecked className="w-4 h-4 mt-0.5 text-[#F43F5E] rounded" />
                    <div>
                      <div className="text-sm text-black">Reverse on returns</div>
                      <div className="text-xs text-gray-500">Deduct points on credit notes</div>
                    </div>
                  </label>
                  <label className="flex items-start gap-2">
                    <input type="checkbox" className="w-4 h-4 mt-0.5 text-[#F43F5E] rounded" />
                    <div>
                      <div className="text-sm text-black">New account cooldown</div>
                      <div className="text-xs text-gray-500">Wait period after signup</div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-[#F43F5E]" />
                  <h3 className="font-bold text-black">Expiry</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Points Expiry</label>
                    <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>Never</option>
                      <option>90 days</option>
                      <option>180 days</option>
                      <option>365 days</option>
                      <option>Custom</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Calculation From</label>
                    <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>Earn Date</option>
                      <option>End of Month</option>
                      <option>End of Quarter</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-rose-50 to-white border-2 border-rose-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Play className="w-5 h-5 text-[#F43F5E]" />
                  <h3 className="font-bold text-black">Test & Preview</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Bill Amount (AED)</label>
                    <input
                      type="number"
                      defaultValue="250"
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-2">Customer Tier</label>
                    <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                      <option>Standard</option>
                      <option>Silver</option>
                      <option>Gold</option>
                      <option>Platinum</option>
                    </select>
                  </div>
                  <button className="w-full px-4 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg">
                    Calculate Points
                  </button>
                  <div className="p-3 bg-white border border-gray-200 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">Expected Result</div>
                    <div className="text-xl sm:text-2xl font-bold text-[#F43F5E]">25 points</div>
                    <div className="text-xs text-gray-600 mt-1">Based on current configuration</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LIST VIEW
  return (
    <div className="flex h-dvh bg-gray-50">
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden max-lg:block max-lg:overflow-y-auto min-w-0">
        {/* Sticky Top Bar */}
        <div className="min-h-18 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between shadow-sm max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
          <div className="flex items-center gap-4 flex-1 max-2xl:flex-wrap min-w-0">
            <div>
              <h1 className="text-xl font-bold text-black">Points Rules</h1>
              <p className="text-xs text-gray-600">Manage earning and redemption rules</p>
            </div>
            <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search rule name, outlet, tag..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <Download className="w-4 h-4 inline mr-1" />
              Export
            </button>
            <button className="px-4 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
              <Upload className="w-4 h-4 inline mr-1" />
              Import
            </button>
            <button className="px-4 py-2 text-sm font-bold text-gray-700 bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 rounded-lg whitespace-nowrap">
              <Eye className="w-4 h-4 inline mr-1" />
              Publish Changes
            </button>
            <button
              onClick={() => {
                setView('builder');
                setBuilderMode('new');
              }}
              className="px-5 py-2 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg shadow-sm whitespace-nowrap"
            >
              <Plus className="w-4 h-4 inline mr-1" />
              New Rule
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {/* KPI Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4 mb-6">
            {kpiData.map((kpi, idx) => {
              const Icon = kpi.icon;
              const colorClasses = {
                green: 'from-green-50 to-white border-green-200 bg-green-500',
                amber: 'from-amber-50 to-white border-amber-200 bg-amber-500',
                blue: 'from-blue-50 to-white border-blue-200 bg-blue-500',
                rose: 'from-rose-50 to-white border-rose-200 bg-[#F43F5E]',
                purple: 'from-purple-50 to-white border-purple-200 bg-purple-500',
                orange: 'from-orange-50 to-white border-orange-200 bg-orange-500'
              };
              const [bgClass, borderClass, iconBg] = colorClasses[kpi.color as keyof typeof colorClasses].split(' ');
              
              return (
                <div key={idx} className={`bg-gradient-to-br ${bgClass} border-2 ${borderClass} rounded-xl p-4`}>
                  <div className={`inline-flex p-2 ${iconBg} rounded-lg mb-3`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-black">{kpi.value}</div>
                  <div className="text-xs font-semibold text-gray-600 mt-1">{kpi.label}</div>
                </div>
              );
            })}
          </div>

          {/* Filters Bar */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6">
            <div className="grid grid-cols-7 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Type</label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>All</option>
                  <option>Earn</option>
                  <option>Redeem</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Status</label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>All</option>
                  <option>Active</option>
                  <option>Draft</option>
                  <option>Scheduled</option>
                  <option>Expired</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Outlet</label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>All Outlets</option>
                  <option>Downtown</option>
                  <option>Marina</option>
                  <option>Mall Branch</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Channel</label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>All Channels</option>
                  <option>Dine-in</option>
                  <option>Takeaway</option>
                  <option>Delivery</option>
                  <option>Online</option>
                  <option>Aggregators</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Segment</label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>All Customers</option>
                  <option>VIP</option>
                  <option>Gold Tier</option>
                  <option>Silver Tier</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Stackable</label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F43F5E]">
                  <option>All</option>
                  <option>Yes</option>
                  <option>No</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Actions</label>
                <button className="w-full px-3 py-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <Filter className="w-4 h-4 inline mr-1" />
                  Clear
                </button>
              </div>
            </div>
          </div>

          {/* Rules Table */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left">
                      <div className="text-xs font-bold text-gray-600">Priority</div>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <div className="text-xs font-bold text-gray-600">Rule Name</div>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <div className="text-xs font-bold text-gray-600">Type</div>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <div className="text-xs font-bold text-gray-600">Scope</div>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <div className="text-xs font-bold text-gray-600">Earn Rate</div>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <div className="text-xs font-bold text-gray-600">Redeem Rate</div>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <div className="text-xs font-bold text-gray-600">Caps</div>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <div className="text-xs font-bold text-gray-600">Status</div>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <div className="text-xs font-bold text-gray-600">Effective Dates</div>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <div className="text-xs font-bold text-gray-600">Actions</div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-gray-200">
                  {pointsRules.map((rule) => (
                    <tr
                      key={rule.id}
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => {
                        setSelectedRule(rule);
                        setShowDrawer(true);
                      }}
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-lg">
                          <span className="text-sm font-bold text-gray-700">{rule.priority}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="font-semibold text-black">{rule.name}</div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                          rule.type === 'Earn' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {rule.type === 'Earn' ? <TrendingUp className="w-3 h-3" /> : <Gift className="w-3 h-3" />}
                          {rule.type}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-700">{rule.scope}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm font-semibold text-black">{rule.earnRate}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm font-semibold text-black">{rule.redeemRate}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-xs text-gray-600">
                          <div>Daily: {rule.dailyCap}</div>
                          <div>Monthly: {rule.monthlyCap}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`whitespace-nowrap px-2.5 py-1 rounded-full text-xs font-bold ${
                          rule.status === 'Active' ? 'bg-green-100 text-green-700' :
                          rule.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {rule.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-xs text-gray-600">
                          <div>From: {rule.effectiveFrom}</div>
                          <div>To: {rule.effectiveTo}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedRule(rule);
                              setView('builder');
                              setBuilderMode('edit');
                            }}
                            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Duplicate"
                          >
                            <Copy className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                            title="More"
                          >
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

      {/* Right Drawer */}
      {showDrawer && selectedRule && (
        <div className="fixed inset-0 bg-black/50 z-40 flex justify-end" onClick={() => setShowDrawer(false)}>
          <div
            className="w-[500px] bg-white shadow-2xl overflow-y-auto max-w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 z-10">
              <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-black">{selectedRule.name}</h2>
                  <p className="text-sm text-gray-600">Rule Details & Configuration</p>
                </div>
                <button
                  onClick={() => setShowDrawer(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold ${
                  selectedRule.status === 'Active' ? 'bg-green-100 text-green-700' :
                  selectedRule.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {selectedRule.status}
                </span>
                <span className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold ${
                  selectedRule.type === 'Earn' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {selectedRule.type}
                </span>
                {selectedRule.stackable && (
                  <span className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded-full text-xs font-bold whitespace-nowrap">
                    Stackable
                  </span>
                )}
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-6">
              {/* Priority & Dates */}
              <div>
                <h3 className="text-sm font-bold text-gray-600 mb-3">General Info</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-sm text-gray-600">Priority</span>
                    <span className="text-sm font-bold text-black">#{selectedRule.priority}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-sm text-gray-600">Effective From</span>
                    <span className="text-sm font-bold text-black">{selectedRule.effectiveFrom}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-sm text-gray-600">Effective To</span>
                    <span className="text-sm font-bold text-black">{selectedRule.effectiveTo}</span>
                  </div>
                </div>
              </div>

              {/* Rates */}
              <div>
                <h3 className="text-sm font-bold text-gray-600 mb-3">Rates & Caps</h3>
                <div className="space-y-3">
                  {selectedRule.earnRate !== '-' && (
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-sm text-gray-600">Earn Rate</span>
                      <span className="text-sm font-bold text-[#F43F5E]">{selectedRule.earnRate}</span>
                    </div>
                  )}
                  {selectedRule.redeemRate !== '-' && (
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-sm text-gray-600">Redeem Rate</span>
                      <span className="text-sm font-bold text-[#F43F5E]">{selectedRule.redeemRate}</span>
                    </div>
                  )}
                  {selectedRule.dailyCap !== '-' && (
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-sm text-gray-600">Daily Cap</span>
                      <span className="text-sm font-bold text-black">{selectedRule.dailyCap}</span>
                    </div>
                  )}
                  {selectedRule.monthlyCap !== '-' && (
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-sm text-gray-600">Monthly Cap</span>
                      <span className="text-sm font-bold text-black">{selectedRule.monthlyCap}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Eligibility */}
              <div>
                <h3 className="text-sm font-bold text-gray-600 mb-3">Eligibility</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs font-bold text-gray-500 mb-2">Outlets</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedRule.outlets.map((outlet: string, idx: number) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold whitespace-nowrap">
                          {outlet}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-500 mb-2">Channels</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedRule.channels.map((channel: string, idx: number) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold whitespace-nowrap">
                          {channel}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-500 mb-2">Customer Segments</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedRule.segments.map((segment: string, idx: number) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold whitespace-nowrap">
                          {segment}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 max-sm:flex-wrap">
                <button
                  onClick={() => {
                    setView('builder');
                    setBuilderMode('edit');
                    setShowDrawer(false);
                  }}
                  className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-[#F43F5E] hover:bg-[#E11D48] rounded-lg whitespace-nowrap"
                >
                  <Edit className="w-4 h-4 inline mr-1" />
                  Edit Rule
                </button>
                <button className="px-4 py-2.5 text-sm font-bold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap">
                  <Copy className="w-4 h-4 inline mr-1" />
                  Duplicate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
