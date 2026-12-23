import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Star,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';

export default function SalesDashboard() {
  const topItems = [
    { name: 'Chicken Biryani', qty: 85, revenue: 4250, margin: 72, trend: 'up', change: '+15%' },
    { name: 'Margherita Pizza', qty: 68, revenue: 3060, margin: 68, trend: 'up', change: '+8%' },
    { name: 'Caesar Salad', qty: 52, revenue: 1664, margin: 75, trend: 'up', change: '+12%' },
    { name: 'Chicken Burger', qty: 48, revenue: 1824, margin: 65, trend: 'down', change: '-5%' },
    { name: 'Pasta Carbonara', qty: 42, revenue: 1764, margin: 70, trend: 'up', change: '+3%' }
  ];

  const worstPerformers = [
    { name: 'Grilled Salmon', qty: 8, revenue: 560, margin: 45, reason: 'Low margin' },
    { name: 'Vegetable Spring Rolls', qty: 12, revenue: 180, margin: 62, reason: 'Low sales' },
    { name: 'Chocolate Mousse', qty: 15, revenue: 375, margin: 80, reason: 'Low sales' }
  ];

  const categoryPerformance = [
    { category: 'Mains', revenue: 18500, orders: 145, avgTicket: 127.59, margin: 68 },
    { category: 'Appetizers', revenue: 6200, orders: 98, avgTicket: 63.27, margin: 72 },
    { category: 'Beverages', revenue: 5400, orders: 180, avgTicket: 30.00, margin: 85 },
    { category: 'Desserts', revenue: 3200, orders: 68, avgTicket: 47.06, margin: 78 }
  ];

  const peakHours = [
    { time: '12:00 - 13:00', revenue: 7200, orders: 58, utilization: 95 },
    { time: '13:00 - 14:00', revenue: 6800, orders: 52, utilization: 88 },
    { time: '19:00 - 20:00', revenue: 6400, orders: 48, utilization: 82 },
    { time: '20:00 - 21:00', revenue: 5200, orders: 42, utilization: 75 }
  ];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-lg bg-green-50">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-xs text-green-600 font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +12.5%
            </span>
          </div>
          <p className="text-xs text-[#64748B] mb-1">Net Sales</p>
          <p className="text-xl sm:text-2xl text-[#0F172A] font-bold">AED 45,280</p>
          <p className="text-xs text-[#64748B] mt-1">vs AED 40,250 yesterday</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-lg bg-blue-50">
              <ShoppingBag className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-xs text-green-600 font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +8.5%
            </span>
          </div>
          <p className="text-xs text-[#64748B] mb-1">Total Orders</p>
          <p className="text-xl sm:text-2xl text-[#0F172A] font-bold">342</p>
          <p className="text-xs text-[#64748B] mt-1">vs 315 yesterday</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-lg bg-purple-50">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-xs text-green-600 font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +3.8%
            </span>
          </div>
          <p className="text-xs text-[#64748B] mb-1">Avg Ticket Size</p>
          <p className="text-xl sm:text-2xl text-[#0F172A] font-bold">AED 132.50</p>
          <p className="text-xs text-[#64748B] mt-1">vs AED 127.60 yesterday</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-lg bg-amber-50">
              <Star className="w-5 h-5 text-amber-600" />
            </div>
            <span className="text-xs text-green-600 font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +5.2%
            </span>
          </div>
          <p className="text-xs text-[#64748B] mb-1">Peak Hour Revenue</p>
          <p className="text-xl sm:text-2xl text-[#0F172A] font-bold">AED 7,200</p>
          <p className="text-xs text-[#64748B] mt-1">12:00 - 13:00 • 58 orders</p>
        </div>
      </div>

      {/* Top & Worst Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Items */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div>
              <h3 className="text-lg text-[#0F172A] font-semibold">Top Performing Items</h3>
              <p className="text-sm text-[#64748B]">By revenue & quantity sold</p>
            </div>
            <button className="px-3 py-1.5 border border-[#E2E8F0] rounded-lg text-sm text-[#1E40AF] hover:bg-gray-50 whitespace-nowrap">
              View All
            </button>
          </div>

          <div className="space-y-3">
            {topItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center justify-center w-8 h-8 bg-[#F59E0B] text-dd-navy rounded-lg text-sm font-bold">
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm text-[#0F172A] font-medium">{item.name}</p>
                    <span className={`text-xs font-medium flex items-center gap-1 ${
                      item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {item.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {item.change}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#64748B] max-sm:flex-wrap">
                    <span>{item.qty} sold</span>
                    <span>•</span>
                    <span>AED {item.revenue.toLocaleString()}</span>
                    <span>•</span>
                    <span className="text-green-600 font-medium">{item.margin}% margin</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#64748B]" />
              </div>
            ))}
          </div>
        </div>

        {/* Worst Performers */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div>
              <h3 className="text-lg text-[#0F172A] font-semibold">Needs Attention</h3>
              <p className="text-sm text-[#64748B]">Low sales or margin items</p>
            </div>
            <button className="px-3 py-1.5 border border-[#E2E8F0] rounded-lg text-sm text-[#1E40AF] hover:bg-gray-50 whitespace-nowrap">
              View All
            </button>
          </div>

          <div className="space-y-3">
            {worstPerformers.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 bg-red-50 border border-red-100 rounded-lg">
                <div className="flex items-center justify-center w-8 h-8 bg-red-600 text-white rounded-lg">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm text-[#0F172A] font-medium">{item.name}</p>
                    <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-medium whitespace-nowrap">
                      {item.reason}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#64748B] max-sm:flex-wrap">
                    <span>{item.qty} sold</span>
                    <span>•</span>
                    <span>AED {item.revenue.toLocaleString()}</span>
                    <span>•</span>
                    <span className={item.margin < 60 ? 'text-red-600 font-medium' : 'text-green-600 font-medium'}>
                      {item.margin}% margin
                    </span>
                  </div>
                </div>
                <button className="px-3 py-1.5 bg-white border border-red-200 rounded-lg text-xs text-red-600 hover:bg-red-50 whitespace-nowrap">
                  Analyze
                </button>
              </div>
            ))}

            <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-[#0F172A] font-medium mb-1">Menu Engineering Suggestion</p>
                  <p className="text-xs text-[#64748B] mb-3">
                    Consider repricing Grilled Salmon or bundling with high-margin items to improve profitability.
                  </p>
                  <button className="text-xs text-[#1E40AF] font-medium hover:underline">
                    View Menu Engineering Matrix →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Performance */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
        <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h3 className="text-lg text-[#0F172A] font-semibold">Category Performance</h3>
            <p className="text-sm text-[#64748B]">Revenue breakdown by menu category</p>
          </div>
          <select className="px-3 py-1.5 border border-[#E2E8F0] rounded-lg text-sm text-[#0F172A]">
            <option>Sort by Revenue</option>
            <option>Sort by Orders</option>
            <option>Sort by Margin</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[690px]">
            <thead className="border-b border-[#E2E8F0]">
              <tr>
                <th className="text-left py-3 px-4 text-xs text-[#64748B] font-medium">Category</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-medium">Revenue</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-medium">Orders</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-medium">Avg Ticket</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-medium">Margin %</th>
                <th className="text-right py-3 px-4 text-xs text-[#64748B] font-medium">% of Total</th>
              </tr>
            </thead>
            <tbody>
              {categoryPerformance.map((category, idx) => {
                const totalRevenue = categoryPerformance.reduce((sum, c) => sum + c.revenue, 0);
                const percentage = ((category.revenue / totalRevenue) * 100).toFixed(1);
                
                return (
                  <tr key={idx} className="border-b border-[#E2E8F0] hover:bg-gray-50 transition-colors cursor-pointer">
                    <td className="py-4 px-4">
                      <span className="text-sm text-[#0F172A] font-medium">{category.category}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-sm text-[#0F172A] font-semibold">
                        AED {category.revenue.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-sm text-[#0F172A]">{category.orders}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-sm text-[#0F172A]">AED {category.avgTicket.toFixed(2)}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className={`text-sm font-medium ${
                        category.margin >= 70 ? 'text-green-600' :
                        category.margin >= 60 ? 'text-amber-600' :
                        'text-red-600'
                      }`}>
                        {category.margin}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-[#1E40AF] h-full rounded-full"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-sm text-[#64748B] w-12">{percentage}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Peak Hours Analysis */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg text-[#0F172A] font-semibold">Peak Hours Analysis</h3>
            <p className="text-sm text-[#64748B]">Busiest time slots • Revenue & capacity utilization</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {peakHours.map((slot, idx) => (
            <div key={idx} className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
              <p className="text-sm text-[#0F172A] font-semibold mb-3">{slot.time}</p>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-[#64748B] mb-1">Revenue</p>
                  <p className="text-xl text-[#0F172A] font-bold">AED {slot.revenue.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B] mb-1">Orders</p>
                  <p className="text-lg text-[#0F172A] font-semibold">{slot.orders}</p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B] mb-1">Utilization</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-white rounded-full h-2 min-w-0">
                      <div 
                        className={`h-full rounded-full ${
                          slot.utilization >= 90 ? 'bg-red-500' :
                          slot.utilization >= 75 ? 'bg-amber-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${slot.utilization}%` }}
                      />
                    </div>
                    <span className="text-sm text-[#0F172A] font-semibold">{slot.utilization}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
