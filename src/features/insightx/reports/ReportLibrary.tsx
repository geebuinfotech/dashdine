import React, { useState } from 'react';
import {
  Search,
  Plus,
  Filter,
  FileText,
  Calendar,
  Clock,
  DollarSign,
  CreditCard,
  Package,
  Users,
  TrendingUp,
  Lock,
  Star,
  PlayCircle,
  Send,
  Download,
  ChevronRight,
  BarChart3,
  ShoppingCart,
  FileSpreadsheet,
  Shield
} from 'lucide-react';

export default function ReportLibrary() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const categories = [
    { id: 'all', name: 'All Reports', count: 45, icon: FileText },
    { id: 'pos-sales', name: 'POS & Sales', count: 12, icon: DollarSign },
    { id: 'shift-close', name: 'Shift & Day Close', count: 8, icon: Clock },
    { id: 'payments', name: 'Payments & Settlement', count: 6, icon: CreditCard },
    { id: 'tax', name: 'Tax & Compliance', count: 5, icon: FileSpreadsheet },
    { id: 'inventory', name: 'Inventory & Food Cost', count: 7, icon: Package },
    { id: 'purchasing', name: 'Purchasing & Vendors', count: 4, icon: ShoppingCart },
    { id: 'staff', name: 'Staff & HR', count: 5, icon: Users },
    { id: 'multi-branch', name: 'Multi-Branch', count: 3, icon: BarChart3 },
    { id: 'audit', name: 'Audit & Governance', count: 4, icon: Shield }
  ];

  const featuredPacks = [
    {
      id: 'owner',
      name: 'Owner Pack',
      description: 'Complete business overview',
      reports: 8,
      icon: TrendingUp,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    {
      id: 'finance',
      name: 'Finance Pack',
      description: 'All financial reports',
      reports: 12,
      icon: CreditCard,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      id: 'kitchen',
      name: 'Kitchen Pack',
      description: 'Operations & food cost',
      reports: 6,
      icon: Package,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600'
    }
  ];

  const reports = [
    {
      id: '1',
      name: 'Daily Sales Summary',
      description: 'Complete sales breakdown by hour, category, and payment type',
      category: 'POS & Sales',
      lastRun: '10 min ago',
      isFavorite: true,
      isScheduled: true
    },
    {
      id: '2',
      name: 'Z Report (Day Close)',
      description: 'End of day consolidated report with all transactions',
      category: 'Shift & Day Close',
      lastRun: 'Yesterday',
      isFavorite: true,
      isScheduled: true
    },
    {
      id: '3',
      name: 'Payment Settlement',
      description: 'Cash/card settlement with variance analysis',
      category: 'Payments & Settlement',
      lastRun: '2 hours ago',
      isFavorite: false,
      isScheduled: true
    },
    {
      id: '4',
      name: 'VAT Summary Report',
      description: 'Tax breakdown for submission to FTA',
      category: 'Tax & Compliance',
      lastRun: '1 day ago',
      isFavorite: true,
      isScheduled: false
    },
    {
      id: '5',
      name: 'Staff Performance',
      description: 'Sales, tips, and productivity by staff member',
      category: 'Staff & HR',
      lastRun: '30 min ago',
      isFavorite: false,
      isScheduled: true
    },
    {
      id: '6',
      name: 'Inventory Valuation',
      description: 'Current stock value and movement analysis',
      category: 'Inventory & Food Cost',
      lastRun: '4 hours ago',
      isFavorite: false,
      isScheduled: false
    },
    {
      id: '7',
      name: 'Menu Performance',
      description: 'Item-wise sales, margin, and popularity',
      category: 'POS & Sales',
      lastRun: '1 hour ago',
      isFavorite: true,
      isScheduled: true
    },
    {
      id: '8',
      name: 'Void & Discount Audit',
      description: 'All voids and discounts with approval logs',
      category: 'Audit & Governance',
      lastRun: '5 hours ago',
      isFavorite: false,
      isScheduled: false
    },
    {
      id: '9',
      name: 'Purchase Order Report',
      description: 'LPOs, GRNs, and vendor payments',
      category: 'Purchasing & Vendors',
      lastRun: '1 day ago',
      isFavorite: false,
      isScheduled: false
    }
  ];

  const filteredReports = selectedCategory === 'all' 
    ? reports 
    : reports.filter(r => r.category.toLowerCase().includes(selectedCategory.replace('-', ' ')));

  return (
    <div className="flex flex-col xl:flex-row h-dvh bg-gray-50">
      {/* Left Sidebar: Categories */}
      <div className="w-full xl:w-80 bg-white border-b xl:border-b-0 xl:border-r border-[#E2E8F0] overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
        <div className="p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-[#0B1220] mb-4">Categories</h2>
          <div className="space-y-1">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                    selectedCategory === category.id
                      ? 'bg-[#F59E0B] text-dd-navy'
                      : 'hover:bg-gray-50 text-[#0B1220]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{category.name}</span>
                  </div>
                  <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-semibold ${
                    selectedCategory === category.id
                      ? 'bg-white/20 text-inherit'
                      : 'bg-gray-100 text-[#64748B]'
                  }`}>
                    {category.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-none xl:flex-1 xl:overflow-y-auto min-w-0">
        <div className="max-w-[1440px] mx-auto p-4 sm:p-6">
          {/* Row 0: Sticky Top Bar */}
          <div className="sticky top-0 z-40 bg-white border border-[#E2E8F0] rounded-2xl p-4 shadow-sm mb-6">
            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative flex-1 min-w-[240px] max-sm:basis-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                <input
                  type="text"
                  placeholder="Search reports..."
                  className="w-full pl-10 pr-3 py-2 bg-gray-50 border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              {/* Outlet */}
              <select className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                <option>All Outlets</option>
                <option>Dubai Marina</option>
                <option>Downtown</option>
                <option>JBR</option>
              </select>

              {/* Filter Chips */}
              <button className="px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                <Filter className="w-4 h-4 text-[#64748B]" />
                Filters
              </button>

              {/* View Toggle */}
              <div className="flex gap-1 bg-gray-100 p-1 rounded-lg max-2xl:flex-wrap">
                <button
                  onClick={() => setViewMode('cards')}
                  className={`whitespace-nowrap px-3 py-1 rounded text-xs font-medium ${
                    viewMode === 'cards' ? 'bg-white shadow-sm text-[#0B1220]' : 'text-[#64748B]'
                  }`}
                >
                  Cards
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`whitespace-nowrap px-3 py-1 rounded text-xs font-medium ${
                    viewMode === 'table' ? 'bg-white shadow-sm text-[#0B1220]' : 'text-[#64748B]'
                  }`}
                >
                  Table
                </button>
              </div>

              {/* New Report Template */}
              <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap">
                <Plus className="w-4 h-4" />
                New Template
              </button>
            </div>
          </div>

          {/* Row 2: Featured Packs */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[#0B1220] mb-4">Featured Packs</h3>
            <div className="grid grid-cols-12 gap-4">
              {featuredPacks.map((pack) => {
                const Icon = pack.icon;
                return (
                  <div
                    key={pack.id}
                    className="col-span-12 md:col-span-4 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6 hover:shadow-lg transition-all cursor-pointer group"
                  >
                    <div className={`p-3 ${pack.bgColor} rounded-xl inline-block mb-3 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-6 h-6 ${pack.iconColor}`} />
                    </div>
                    <h4 className="text-lg font-bold text-[#0B1220] mb-1">{pack.name}</h4>
                    <p className="text-sm text-[#64748B] mb-3">{pack.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64748B]">{pack.reports} reports</span>
                      <ChevronRight className="w-4 h-4 text-[#64748B] group-hover:text-[#F59E0B] transition-colors" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Row 3: Report Cards Grid */}
          {viewMode === 'cards' && (
            <>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-[#0B1220]">
                  {selectedCategory === 'all' ? 'All Reports' : categories.find(c => c.id === selectedCategory)?.name}
                </h3>
                <span className="text-sm text-[#64748B]">{filteredReports.length} reports</span>
              </div>

              <div className="grid grid-cols-12 gap-4">
                {filteredReports.map((report) => (
                  <div
                    key={report.id}
                    className="col-span-12 md:col-span-6 lg:col-span-4 bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="text-sm font-bold text-[#0B1220]">{report.name}</h4>
                          {report.isFavorite && (
                            <Star className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
                          )}
                        </div>
                        <p className="text-xs text-[#64748B] mb-3">{report.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium whitespace-nowrap">
                        {report.category}
                      </span>
                      {report.isScheduled && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium flex items-center gap-1 whitespace-nowrap">
                          <Calendar className="w-3 h-3" />
                          Scheduled
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-[#64748B] mb-4">
                      Last run: {report.lastRun}
                    </div>

                    <div className="flex items-center gap-2 max-sm:flex-wrap">
                      <button className="flex-1 px-3 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1 whitespace-nowrap">
                        <PlayCircle className="w-3 h-3" />
                        Run
                      </button>
                      <button className="px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-[#E2E8F0] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap">
                        <Send className="w-3 h-3 text-[#64748B]" />
                      </button>
                      <button className="px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-[#E2E8F0] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap">
                        <Download className="w-3 h-3 text-[#64748B]" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Row 4: Table View */}
          {viewMode === 'table' && (
            <div className="bg-white rounded-2xl border border-[#E2E8F0]">
              <div className="p-4 border-b border-[#E2E8F0]">
                <h3 className="text-lg text-[#0B1220] font-semibold">
                  {selectedCategory === 'all' ? 'All Reports' : categories.find(c => c.id === selectedCategory)?.name}
                </h3>
                <p className="text-sm text-[#64748B]">{filteredReports.length} reports</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[690px]">
                  <thead className="bg-gray-50 border-b border-[#E2E8F0]">
                    <tr>
                      <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Report</th>
                      <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Category</th>
                      <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Last Run</th>
                      <th className="text-center py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Schedule</th>
                      <th className="text-center py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Favorite</th>
                      <th className="text-center py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReports.map((report) => (
                      <tr key={report.id} className="border-b border-[#E2E8F0] hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div>
                            <p className="text-sm text-[#0B1220] font-medium">{report.name}</p>
                            <p className="text-xs text-[#64748B]">{report.description}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium whitespace-nowrap">
                            {report.category}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-[#64748B]">{report.lastRun}</td>
                        <td className="py-3 px-4 text-center">
                          {report.isScheduled ? (
                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold whitespace-nowrap">
                              Active
                            </span>
                          ) : (
                            <span className="text-xs text-[#64748B]">—</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-center">
                          {report.isFavorite && (
                            <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B] mx-auto" />
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="px-3 py-1.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg text-xs font-semibold transition-colors whitespace-nowrap">
                              Run
                            </button>
                            <button className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors">
                              <Download className="w-4 h-4 text-[#64748B]" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
