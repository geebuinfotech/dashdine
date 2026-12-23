import React, { useState } from 'react';
import { Plus, Calendar, Clock, Edit, Trash2, TrendingUp, Package } from 'lucide-react';

interface PricingSchedule {
  id: string;
  name: string;
  type: 'time' | 'day' | 'seasonal';
  active: boolean;
  rules: {
    condition: string;
    adjustment: string;
    items: string[];
  }[];
}

export default function PricingSchedulesTab() {
  const [schedules] = useState<PricingSchedule[]>([
    {
      id: '1',
      name: 'Happy Hour Pricing',
      type: 'time',
      active: true,
      rules: [
        {
          condition: 'Mon-Fri, 4:00 PM - 7:00 PM',
          adjustment: '20% off',
          items: ['All Beverages', 'Appetizers']
        }
      ]
    },
    {
      id: '2',
      name: 'Weekend Premium',
      type: 'day',
      active: true,
      rules: [
        {
          condition: 'Sat-Sun, All Day',
          adjustment: '+10%',
          items: ['All Menu Items']
        }
      ]
    },
    {
      id: '3',
      name: 'Lunch Special',
      type: 'time',
      active: true,
      rules: [
        {
          condition: 'Mon-Fri, 12:00 PM - 3:00 PM',
          adjustment: '15% off',
          items: ['Lunch Combos', 'Main Course']
        }
      ]
    },
    {
      id: '4',
      name: 'Ramadan Iftar Pricing',
      type: 'seasonal',
      active: false,
      rules: [
        {
          condition: 'March 1 - April 1, 6:00 PM - 8:00 PM',
          adjustment: 'Fixed AED 45',
          items: ['Iftar Buffet']
        }
      ]
    },
  ]);

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
      <div className="mb-6 flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div>
          <h2 className="text-xl text-dd-text">Pricing & Schedules</h2>
          <p className="text-sm text-dd-muted mt-1">Dynamic pricing based on time, day, or season</p>
        </div>
        <button className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors flex items-center gap-2 whitespace-nowrap">
          <Plus className="w-4 h-4" />
          New Schedule
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Active Schedules</span>
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-xl sm:text-2xl text-blue-700 font-bold">3</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Current Discount</span>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-xl sm:text-2xl text-green-700 font-bold">-</p>
          <p className="text-xs text-green-600 mt-1">No active discount</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-xl border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Items Affected</span>
            <Package className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-xl sm:text-2xl text-purple-700 font-bold">28</p>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-xl border border-amber-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Avg Adjustment</span>
            <TrendingUp className="w-5 h-5 text-amber-600" />
          </div>
          <p className="text-xl sm:text-2xl text-amber-700 font-bold">-12%</p>
        </div>
      </div>

      <div className="space-y-4">
        {schedules.map((schedule) => (
          <div key={schedule.id} className={`bg-white rounded-xl border-2 overflow-hidden transition-all ${
            schedule.active ? 'border-dd-saffron' : 'border-dd-border'
          }`}>
            <div className="p-5">
              <div className="flex items-start justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 max-sm:flex-wrap">
                    <h3 className="text-lg text-dd-text font-semibold">{schedule.name}</h3>
                    <span className={`whitespace-nowrap px-2 py-1 rounded text-xs ${
                      schedule.active
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {schedule.active ? 'Active' : 'Inactive'}
                    </span>
                    <span className={`whitespace-nowrap px-2 py-1 rounded text-xs ${
                      schedule.type === 'time'
                        ? 'bg-blue-100 text-blue-700'
                        : schedule.type === 'day'
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {schedule.type === 'time' && 'Time-based'}
                      {schedule.type === 'day' && 'Day-based'}
                      {schedule.type === 'seasonal' && 'Seasonal'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 max-2xl:flex-wrap">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Edit className="w-4 h-4 text-dd-muted" />
                  </button>
                  <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-dd-danger" />
                  </button>
                </div>
              </div>

              {schedule.rules.map((rule, idx) => (
                <div key={idx} className="bg-gray-50 rounded-lg p-4 mb-3">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-dd-muted mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-dd-text font-medium">{rule.condition}</span>
                        <span className={`px-2 py-1 rounded text-sm font-semibold ${
                          rule.adjustment.includes('off') || rule.adjustment.includes('-')
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {rule.adjustment}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {rule.items.map((item, itemIdx) => (
                          <span key={itemIdx} className="px-2 py-1 bg-white border border-dd-border text-dd-text text-xs rounded whitespace-nowrap">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {schedules.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-dd-border">
          <Calendar className="w-16 h-16 text-dd-muted mx-auto mb-4 opacity-30" />
          <h3 className="text-lg text-dd-text mb-2">No Pricing Schedules</h3>
          <p className="text-sm text-dd-muted mb-6">Set up dynamic pricing to optimize revenue</p>
          <button className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-lg hover:bg-dd-saffron/90 transition-colors whitespace-nowrap">
            Create Your First Schedule
          </button>
        </div>
      )}
    </div>
  );
}