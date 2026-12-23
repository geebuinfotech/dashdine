import React, { useState } from 'react';
import {
  Search,
  Download,
  Plus,
  FileText,
  Calendar,
  Clock,
  AlertTriangle,
  Lock,
  Star,
  TrendingUp,
  DollarSign,
  CreditCard,
  Package,
  Users,
  CheckCircle,
  XCircle,
  PlayCircle,
  ChevronRight,
  RefreshCw,
  Send,
  Eye,
  MoreVertical
} from 'lucide-react';

export default function ReportsCenterHome() {
  const [selectedOutlet, setSelectedOutlet] = useState('all');

  const kpiTiles = [
    {
      label: 'Reports Generated Today',
      value: '48',
      change: '+12',
      icon: FileText,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      label: 'Scheduled Runs Today',
      value: '24',
      change: 'Next: 2:00 PM',
      icon: Calendar,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      label: 'Failed Deliveries',
      value: '3',
      change: 'Needs attention',
      icon: AlertTriangle,
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600'
    },
    {
      label: 'Locked Z Days',
      value: '28',
      change: 'Last: Jan 4',
      icon: Lock,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    }
  ];

  const quickPicks = [
    { id: 'today-sales', name: 'Today Sales', icon: DollarSign, lastRun: '10 min ago' },
    { id: 'shift-close', name: 'Shift Close', icon: Clock, lastRun: '2 hours ago' },
    { id: 'z-report', name: 'Z Report', icon: FileText, lastRun: 'Yesterday' },
    { id: 'vat-summary', name: 'VAT Summary', icon: FileText, lastRun: '1 day ago' },
    { id: 'settlement', name: 'Settlement Recon', icon: CreditCard, lastRun: '3 hours ago' }
  ];

  const favorites = [
    { name: 'Daily Sales by Hour', icon: TrendingUp, pinned: true },
    { name: 'Payment Settlement', icon: CreditCard, pinned: true },
    { name: 'Staff Performance', icon: Users, pinned: true },
    { name: 'Inventory Variance', icon: Package, pinned: true }
  ];

  const recentReports = [
    {
      id: '1',
      name: 'Daily Sales Summary',
      outlet: 'Dubai Marina',
      period: 'Jan 5, 2026',
      generatedBy: 'Admin User',
      time: '10:30 AM',
      status: 'completed'
    },
    {
      id: '2',
      name: 'Z Report - Shift 2',
      outlet: 'Downtown',
      period: 'Jan 4, 2026',
      generatedBy: 'Manager',
      time: '11:45 PM',
      status: 'completed'
    },
    {
      id: '3',
      name: 'VAT Summary',
      outlet: 'All Outlets',
      period: 'Week 1, 2026',
      generatedBy: 'Finance Team',
      time: '9:15 AM',
      status: 'processing'
    },
    {
      id: '4',
      name: 'Payment Settlement',
      outlet: 'JBR',
      period: 'Jan 5, 2026',
      generatedBy: 'Cashier',
      time: '8:00 AM',
      status: 'failed'
    }
  ];

  const scheduledReports = [
    {
      name: 'Daily Sales Report',
      nextRun: 'Today, 6:00 PM',
      lastSent: '5 hours ago',
      recipients: 3,
      status: 'active'
    },
    {
      name: 'Weekly Inventory',
      nextRun: 'Sunday, 8:00 AM',
      lastSent: '2 days ago',
      recipients: 5,
      status: 'active'
    },
    {
      name: 'Monthly P&L',
      nextRun: 'Feb 1, 9:00 AM',
      lastSent: '5 days ago',
      recipients: 8,
      status: 'paused'
    }
  ];

  return (
    <div className="space-y-4 max-w-[1440px] mx-auto p-4 sm:p-6">
      {/* Row 0: Sticky Top Bar */}
      <div className="sticky top-0 z-40 bg-white border border-[#E2E8F0] rounded-2xl p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[240px] max-sm:basis-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
            <input
              type="text"
              placeholder="Find a report..."
              className="w-full pl-10 pr-3 py-2 bg-gray-50 border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          {/* Outlet Selector */}
          <select
            value={selectedOutlet}
            onChange={(e) => setSelectedOutlet(e.target.value)}
            className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm font-medium text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option value="all">All Outlets</option>
            <option value="marina">Dubai Marina</option>
            <option value="downtown">Downtown</option>
            <option value="jbr">JBR</option>
          </select>

          {/* Date Quick Pick */}
          <select className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Today</option>
            <option>Yesterday</option>
            <option>This Week</option>
            <option>This Month</option>
          </select>

          {/* Export Pack */}
          <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export Pack
          </button>

          {/* Create Template */}
          <button className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Plus className="w-4 h-4" />
            Create Template
          </button>
        </div>
      </div>

      {/* Row 1: KPI Strip */}
      <div className="grid grid-cols-12 gap-4">
        {kpiTiles.map((tile, idx) => {
          const Icon = tile.icon;
          return (
            <div
              key={idx}
              className="col-span-6 md:col-span-6 lg:col-span-3 bg-white rounded-2xl border border-[#E2E8F0] p-4 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 ${tile.bgColor} rounded-lg`}>
                  <Icon className={`w-5 h-5 ${tile.iconColor}`} />
                </div>
              </div>
              <p className="text-xs text-[#64748B] mb-1">{tile.label}</p>
              <p className="text-xl sm:text-2xl font-bold text-[#0B1220] mb-1">{tile.value}</p>
              <p className="text-xs text-[#64748B]">{tile.change}</p>
            </div>
          );
        })}
      </div>

      {/* Row 2: Quick Picks + Favorites */}
      <div className="grid grid-cols-12 gap-4">
        {/* Quick Picks */}
        <div className="col-span-12 lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Quick Picks</h3>
              <p className="text-sm text-[#64748B]">Most used reports</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {quickPicks.map((pick) => {
              const Icon = pick.icon;
              return (
                <button
                  key={pick.id}
                  className="p-4 bg-gray-50 hover:bg-[#F59E0B]/10 border border-[#E2E8F0] hover:border-[#F59E0B] rounded-xl transition-all group"
                >
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="p-3 bg-white rounded-lg group-hover:bg-[#F59E0B] transition-colors">
                      <Icon className="w-6 h-6 text-[#0B1220] group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-[#0B1220] font-semibold mb-1">{pick.name}</p>
                      <p className="text-xs text-[#64748B]">{pick.lastRun}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Favorites */}
        <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Pinned Reports</h3>
              <p className="text-sm text-[#64748B]">{favorites.length} favorites</p>
            </div>
            <Star className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B]" />
          </div>

          <div className="space-y-2">
            {favorites.map((fav, idx) => {
              const Icon = fav.icon;
              return (
                <button
                  key={idx}
                  className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group"
                >
                  <div className="p-2 bg-[#F59E0B]/10 rounded-lg">
                    <Icon className="w-4 h-4 text-[#F59E0B]" />
                  </div>
                  <span className="flex-1 text-left text-sm text-[#0B1220] font-medium">
                    {fav.name}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#64748B] group-hover:text-[#F59E0B]" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 3: Recent Activity + Scheduled Status */}
      <div className="grid grid-cols-12 gap-4">
        {/* Recent Reports */}
        <div className="col-span-12 lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0]">
          <div className="p-4 border-b border-[#E2E8F0]">
            <h3 className="text-lg text-[#0B1220] font-semibold">Recent Reports</h3>
            <p className="text-sm text-[#64748B]">Last 24 hours</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[690px]">
              <thead className="bg-gray-50 border-b border-[#E2E8F0]">
                <tr>
                  <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Report</th>
                  <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Outlet</th>
                  <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Period</th>
                  <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Time</th>
                  <th className="text-center py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Status</th>
                  <th className="py-3 px-4"></th>
                </tr>
              </thead>
              <tbody>
                {recentReports.map((report) => (
                  <tr key={report.id} className="border-b border-[#E2E8F0] hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-[#0B1220] font-medium">{report.name}</td>
                    <td className="py-3 px-4 text-sm text-[#64748B]">{report.outlet}</td>
                    <td className="py-3 px-4 text-sm text-[#64748B]">{report.period}</td>
                    <td className="py-3 px-4 text-sm text-[#64748B]">{report.time}</td>
                    <td className="py-3 px-4 text-center">
                      {report.status === 'completed' && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold whitespace-nowrap">
                          Completed
                        </span>
                      )}
                      {report.status === 'processing' && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-semibold whitespace-nowrap">
                          Processing
                        </span>
                      )}
                      {report.status === 'failed' && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-semibold whitespace-nowrap">
                          Failed
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <button className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors">
                        <Eye className="w-4 h-4 text-[#64748B]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Scheduled Reports Status */}
        <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg text-[#0B1220] font-semibold">Scheduled Reports</h3>
              <p className="text-sm text-[#64748B]">{scheduledReports.length} active</p>
            </div>
            <Calendar className="w-5 h-5 text-[#F59E0B]" />
          </div>

          <div className="space-y-3">
            {scheduledReports.map((schedule, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-[#E2E8F0]">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm text-[#0B1220] font-semibold">{schedule.name}</h4>
                  <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-semibold ${
                    schedule.status === 'active' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {schedule.status}
                  </span>
                </div>
                <div className="space-y-1 text-xs text-[#64748B]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    <span>Next: {schedule.nextRun}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3" />
                    <span>Last sent: {schedule.lastSent}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3 h-3" />
                    <span>{schedule.recipients} recipients</span>
                  </div>
                </div>
                {schedule.status === 'paused' && (
                  <button className="mt-3 w-full px-3 py-1.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg text-xs font-semibold transition-colors">
                    Resume Schedule
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Compliance & Audit Highlights */}
      <div className="grid grid-cols-12 gap-4">
        {/* Audit & Compliance */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-50 rounded-lg">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#0B1220]">Audit & Compliance</h3>
              <p className="text-xs text-[#64748B]">Required reports</p>
            </div>
          </div>
          <div className="space-y-2">
            {['Z Report Archive', 'VAT Submission', 'Void Audit Log'].map((item, idx) => (
              <button
                key={idx}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <span className="text-sm text-[#0B1220]">{item}</span>
                <ChevronRight className="w-4 h-4 text-[#64748B]" />
              </button>
            ))}
          </div>
        </div>

        {/* Finance & Reconciliation */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-50 rounded-lg">
              <CreditCard className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#0B1220]">Finance & Reconciliation</h3>
              <p className="text-xs text-[#64748B]">Payment reports</p>
            </div>
          </div>
          <div className="space-y-2">
            {['Settlement Report', 'Cash Variance', 'Credit Sales'].map((item, idx) => (
              <button
                key={idx}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <span className="text-sm text-[#0B1220]">{item}</span>
                <ChevronRight className="w-4 h-4 text-[#64748B]" />
              </button>
            ))}
          </div>
        </div>

        {/* Inventory & Cost */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#0B1220]">Inventory & Cost</h3>
              <p className="text-xs text-[#64748B]">Stock reports</p>
            </div>
          </div>
          <div className="space-y-2">
            {['Stock Valuation', 'Wastage Report', 'Food Cost %'].map((item, idx) => (
              <button
                key={idx}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <span className="text-sm text-[#0B1220]">{item}</span>
                <ChevronRight className="w-4 h-4 text-[#64748B]" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
