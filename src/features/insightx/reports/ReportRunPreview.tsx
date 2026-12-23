import React, { useState } from 'react';
import {
  ChevronLeft,
  Play,
  RefreshCw,
  Download,
  Calendar,
  Send,
  Share2,
  Lock,
  Unlock,
  FileText,
  Table2,
  BarChart3,
  Shield,
  Package,
  X,
  Filter,
  Settings,
  Eye,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  CreditCard,
  Percent,
  AlertTriangle
} from 'lucide-react';

export default function ReportRunPreview() {
  const [parametersOpen, setParametersOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'preview' | 'table' | 'charts' | 'audit' | 'export'>('preview');
  const [isLocked, setIsLocked] = useState(true);

  const summaryKpis = [
    { label: 'Net Sales', value: 'AED 285,420', icon: DollarSign, bgColor: 'bg-blue-50', iconColor: 'text-blue-600' },
    { label: 'Total Tax', value: 'AED 14,271', icon: FileText, bgColor: 'bg-green-50', iconColor: 'text-green-600' },
    { label: 'Cash/Card Split', value: '60% / 40%', icon: CreditCard, bgColor: 'bg-purple-50', iconColor: 'text-purple-600' },
    { label: 'Variance', value: 'AED -185', icon: AlertCircle, bgColor: 'bg-amber-50', iconColor: 'text-amber-600' }
  ];

  const previewData = [
    { category: 'Food', sales: 185420, tax: 9271, qty: 842, percentage: 65 },
    { category: 'Beverages', sales: 68250, tax: 3412, qty: 425, percentage: 24 },
    { category: 'Desserts', sales: 31750, tax: 1588, qty: 168, percentage: 11 }
  ];

  const exceptions = [
    { type: 'High Void', count: 12, severity: 'high' },
    { type: 'Manual Discount', count: 8, severity: 'medium' },
    { type: 'Price Override', count: 3, severity: 'medium' }
  ];

  const drillOptions = [
    { label: 'View Orders', icon: FileText, count: 342 },
    { label: 'View Payments', icon: CreditCard, count: 342 },
    { label: 'View Voids', icon: AlertCircle, count: 12 },
    { label: 'View Discounts', icon: Percent, count: 28 }
  ];

  return (
    <div className="h-dvh flex flex-col bg-gray-50">
      {/* Row 0: Sticky Top Bar */}
      <div className="sticky top-0 z-40 bg-white border-b border-[#E2E8F0] shadow-sm">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left: Back + Breadcrumb */}
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronLeft className="w-5 h-5 text-[#64748B]" />
              </button>
              <div>
                <div className="flex items-center gap-2 text-xs text-[#64748B] mb-1">
                  <span>Reports</span>
                  <ChevronRight className="w-3 h-3" />
                  <span>POS & Sales</span>
                </div>
                <div className="flex items-center gap-3 max-2xl:flex-wrap">
                  <h1 className="text-lg font-bold text-[#0B1220]">Daily Sales Summary</h1>
                  {isLocked ? (
                    <span className="px-2 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-semibold flex items-center gap-1 whitespace-nowrap">
                      <Lock className="w-3 h-3" />
                      Locked
                    </span>
                  ) : (
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold flex items-center gap-1 whitespace-nowrap">
                      <Unlock className="w-3 h-3" />
                      Unlocked
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap">
                <Play className="w-4 h-4" />
                Run Report
              </button>
              <button className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Download className="w-4 h-4" />
                PDF
              </button>
              <button className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Download className="w-4 h-4" />
                Excel
              </button>
              <button className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Calendar className="w-4 h-4" />
                Schedule
              </button>
              <button className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Parameters Panel */}
        <div className={`bg-white border-r border-[#E2E8F0] overflow-y-auto transition-all ${
          parametersOpen ? 'w-96' : 'w-0'
        }`}>
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
              <h3 className="text-lg font-semibold text-[#0B1220] min-w-0">Parameters</h3>
              <button
                onClick={() => setParametersOpen(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4 text-[#64748B]" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Date Range */}
              <div className="p-4 bg-gray-50 rounded-xl border border-[#E2E8F0]">
                <label className="block text-xs font-semibold text-[#64748B] mb-2">Date Range</label>
                <select className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>Today</option>
                  <option>Yesterday</option>
                  <option>This Week</option>
                  <option>This Month</option>
                  <option>Custom Range</option>
                </select>
                <label className="flex items-center gap-2 mt-3 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs text-[#64748B]">Compare with previous period</span>
                </label>
              </div>

              {/* Outlet/Branch Selector */}
              <div className="p-4 bg-gray-50 rounded-xl border border-[#E2E8F0]">
                <label className="block text-xs font-semibold text-[#64748B] mb-2">Outlet</label>
                <select className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>All Outlets</option>
                  <option>Dubai Marina</option>
                  <option>Downtown</option>
                  <option>JBR</option>
                </select>
              </div>

              {/* Shift/Session Selector */}
              <div className="p-4 bg-gray-50 rounded-xl border border-[#E2E8F0]">
                <label className="block text-xs font-semibold text-[#64748B] mb-2">Shift/Session</label>
                <select className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>All Shifts</option>
                  <option>Shift 1 (8AM-4PM)</option>
                  <option>Shift 2 (4PM-12AM)</option>
                  <option>Closed Sessions Only</option>
                </select>
              </div>

              {/* Order Type Chips */}
              <div className="p-4 bg-gray-50 rounded-xl border border-[#E2E8F0]">
                <label className="block text-xs font-semibold text-[#64748B] mb-3">Order Type</label>
                <div className="flex flex-wrap gap-2">
                  {['Dine-in', 'Takeaway', 'Delivery', 'Online'].map((type) => (
                    <button
                      key={type}
                      className="px-3 py-1.5 bg-white border border-[#E2E8F0] text-[#64748B] rounded-lg text-xs font-medium hover:border-[#F59E0B] hover:text-[#F59E0B] transition-all whitespace-nowrap"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Mode Chips */}
              <div className="p-4 bg-gray-50 rounded-xl border border-[#E2E8F0]">
                <label className="block text-xs font-semibold text-[#64748B] mb-3">Payment Mode</label>
                <div className="flex flex-wrap gap-2">
                  {['Cash', 'Card', 'Credit', 'Wallet'].map((mode) => (
                    <button
                      key={mode}
                      className="px-3 py-1.5 bg-white border border-[#E2E8F0] text-[#64748B] rounded-lg text-xs font-medium hover:border-[#F59E0B] hover:text-[#F59E0B] transition-all whitespace-nowrap"
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div className="p-4 bg-gray-50 rounded-xl border border-[#E2E8F0]">
                <label className="block text-xs font-semibold text-[#64748B] mb-2">Category</label>
                <select className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>All Categories</option>
                  <option>Food</option>
                  <option>Beverages</option>
                  <option>Desserts</option>
                </select>
              </div>

              {/* Output Options */}
              <div className="p-4 bg-gray-50 rounded-xl border border-[#E2E8F0]">
                <label className="block text-xs font-semibold text-[#64748B] mb-3">Output Options</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" defaultChecked />
                    <span className="text-xs text-[#64748B]">Include totals row</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" defaultChecked />
                    <span className="text-xs text-[#64748B]">Group by category</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span className="text-xs text-[#64748B]">Show item details</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span className="text-xs text-[#64748B]">Include tax breakdown</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Run Button (Pinned at bottom) */}
            <div className="sticky bottom-0 mt-6 pt-4 border-t border-[#E2E8F0] bg-white">
              <button className="w-full px-4 py-3 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                <Play className="w-4 h-4" />
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Right: Preview Panel */}
        <div className="flex-1 overflow-y-auto min-w-0">
          <div className="max-w-[1440px] mx-auto p-4 sm:p-6">
            {/* Toggle Parameters Button (when collapsed) */}
            {!parametersOpen && (
              <button
                onClick={() => setParametersOpen(true)}
                className="mb-4 px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <Settings className="w-4 h-4" />
                Show Parameters
              </button>
            )}

            {/* Row 2: Preview Summary Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {summaryKpis.map((kpi, idx) => {
                const Icon = kpi.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-[#E2E8F0] p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className={`p-2 ${kpi.bgColor} rounded-lg`}>
                        <Icon className={`w-4 h-4 ${kpi.iconColor}`} />
                      </div>
                    </div>
                    <p className="text-xs text-[#64748B] mb-1">{kpi.label}</p>
                    <p className="text-xl font-bold text-[#0B1220]">{kpi.value}</p>
                  </div>
                );
              })}
            </div>

            {/* Row 3: Tabs */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] mb-6">
              <div className="border-b border-[#E2E8F0]">
                <div className="flex overflow-x-auto">
                  {[
                    { id: 'preview', label: 'Preview', icon: Eye },
                    { id: 'table', label: 'Table', icon: Table2 },
                    { id: 'charts', label: 'Charts', icon: BarChart3 },
                    { id: 'audit', label: 'Audit', icon: Shield },
                    { id: 'export', label: 'Export Pack', icon: Package }
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex-shrink-0 whitespace-nowrap flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                          activeTab === tab.id
                            ? 'border-[#F59E0B] text-[#F59E0B]'
                            : 'border-transparent text-[#64748B] hover:text-[#0B1220]'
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
              <div className="p-4 sm:p-6">
                {activeTab === 'preview' && (
                  <div>
                    <div className="mb-6 p-4 sm:p-6 bg-gray-50 rounded-xl border-2 border-dashed border-[#E2E8F0] text-center">
                      <FileText className="w-12 h-12 text-[#64748B] mx-auto mb-3" />
                      <p className="text-sm text-[#64748B] mb-2">PDF Preview</p>
                      <p className="text-xs text-[#64748B]">Document viewer will be displayed here</p>
                    </div>
                  </div>
                )}

                {activeTab === 'table' && (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[575px]">
                      <thead className="bg-gray-50 border-b border-[#E2E8F0]">
                        <tr>
                          <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Category</th>
                          <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Sales</th>
                          <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Tax</th>
                          <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Qty</th>
                          <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">%</th>
                        </tr>
                      </thead>
                      <tbody>
                        {previewData.map((row, idx) => (
                          <tr key={idx} className="border-b border-[#E2E8F0] hover:bg-gray-50">
                            <td className="py-3 px-4 text-sm text-[#0B1220] font-medium">{row.category}</td>
                            <td className="py-3 px-4 text-right text-sm text-[#0B1220] font-bold">
                              AED {row.sales.toLocaleString()}
                            </td>
                            <td className="py-3 px-4 text-right text-sm text-[#64748B]">
                              AED {row.tax.toLocaleString()}
                            </td>
                            <td className="py-3 px-4 text-right text-sm text-[#64748B]">{row.qty}</td>
                            <td className="py-3 px-4 text-right text-sm text-[#64748B]">{row.percentage}%</td>
                          </tr>
                        ))}
                        {/* Totals Row */}
                        <tr className="bg-[#0B1220] text-white font-bold">
                          <td className="py-3 px-4 text-sm">Total</td>
                          <td className="py-3 px-4 text-right text-sm">
                            AED {previewData.reduce((sum, r) => sum + r.sales, 0).toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-right text-sm">
                            AED {previewData.reduce((sum, r) => sum + r.tax, 0).toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-right text-sm">
                            {previewData.reduce((sum, r) => sum + r.qty, 0)}
                          </td>
                          <td className="py-3 px-4 text-right text-sm">100%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'charts' && (
                  <div className="space-y-6">
                    <div className="h-80 bg-gray-50 rounded-xl border border-[#E2E8F0] p-4 sm:p-6 flex items-end gap-4">
                      {previewData.map((item, idx) => {
                        const maxValue = Math.max(...previewData.map(d => d.sales));
                        const height = (item.sales / maxValue) * 100;
                        
                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-2 min-w-0">
                            <div className="w-full flex flex-col items-center" style={{ height: '280px' }}>
                              <div className="flex-1 flex items-end w-full justify-center">
                                <div
                                  className="w-24 bg-gradient-to-t from-[#0B1220] to-[#F59E0B] rounded-t-lg"
                                  style={{ height: `${height}%` }}
                                />
                              </div>
                            </div>
                            <span className="text-xs text-[#64748B] font-medium">{item.category}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeTab === 'audit' && (
                  <div className="space-y-3">
                    {[
                      { action: 'Report generated', user: 'Admin User', time: 'Today, 10:30 AM' },
                      { action: 'Parameters modified', user: 'Admin User', time: 'Today, 10:28 AM' },
                      { action: 'Report accessed', user: 'Manager', time: 'Today, 9:15 AM' }
                    ].map((log, idx) => (
                      <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-[#E2E8F0]">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-[#0B1220] font-medium">{log.action}</span>
                          <span className="text-xs text-[#64748B]">{log.time}</span>
                        </div>
                        <p className="text-xs text-[#64748B]">by {log.user}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'export' && (
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { format: 'PDF', description: 'Standard report layout', icon: FileText },
                      { format: 'Excel', description: 'Raw data with formulas', icon: Table2 },
                      { format: 'CSV', description: 'Comma-separated values', icon: FileText },
                      { format: 'JSON', description: 'API-ready format', icon: FileText }
                    ].map((option, idx) => {
                      const Icon = option.icon;
                      return (
                        <button
                          key={idx}
                          className="p-6 bg-gray-50 hover:bg-[#F59E0B]/10 border border-[#E2E8F0] hover:border-[#F59E0B] rounded-xl transition-all text-left group"
                        >
                          <Icon className="w-8 h-8 text-[#64748B] group-hover:text-[#F59E0B] mb-3" />
                          <h4 className="text-sm font-bold text-[#0B1220] mb-1">{option.format}</h4>
                          <p className="text-xs text-[#64748B]">{option.description}</p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Row 4: Drilldown & Exceptions */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
              {/* Exceptions */}
              <div className="xl:col-span-6 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0B1220] mb-4">Exceptions</h3>
                <div className="space-y-2">
                  {exceptions.map((exc, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg border ${
                        exc.severity === 'high'
                          ? 'bg-red-50 border-red-200'
                          : 'bg-amber-50 border-amber-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className={`w-4 h-4 ${
                            exc.severity === 'high' ? 'text-red-600' : 'text-amber-600'
                          }`} />
                          <span className="text-sm text-[#0B1220] font-medium">{exc.type}</span>
                        </div>
                        <span className="text-sm text-[#64748B] font-semibold">{exc.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Drilldowns */}
              <div className="xl:col-span-6 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0B1220] mb-4">Drill to Documents</h3>
                <div className="grid grid-cols-2 gap-2">
                  {drillOptions.map((option, idx) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={idx}
                        className="p-3 bg-gray-50 hover:bg-[#F59E0B]/10 border border-[#E2E8F0] hover:border-[#F59E0B] rounded-lg transition-all group"
                      >
                        <Icon className="w-5 h-5 text-[#64748B] group-hover:text-[#F59E0B] mb-2" />
                        <p className="text-xs text-[#0B1220] font-medium mb-1">{option.label}</p>
                        <p className="text-xs text-[#64748B]">{option.count} records</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
