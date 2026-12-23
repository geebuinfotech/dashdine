import React, { useState } from 'react';
import {
  Database,
  TrendingUp,
  BarChart3,
  Table2,
  PieChart,
  Activity,
  Filter,
  Download,
  Save,
  Calendar,
  Play,
  RefreshCw,
  ChevronRight,
  ChevronDown,
  X,
  Search,
  GripVertical,
  Plus,
  Settings,
  Eye,
  EyeOff,
  ArrowUpDown,
  Clock,
  DollarSign,
  Users,
  Package,
  ShoppingCart,
  MapPin,
  CreditCard,
  Percent,
  AlertCircle,
  FileText,
  Sparkles,
  ChevronLeft,
  Trash2,
  MoreVertical,
  Star,
  Share2,
  Mail,
  Info,
  Shield,
  CheckCircle
} from 'lucide-react';

interface Field {
  id: string;
  name: string;
  type: 'dimension' | 'measure' | 'derived';
  category: string;
  icon?: any;
}

interface FieldPill {
  field: Field;
  aggregation?: string;
  sort?: 'asc' | 'desc';
}

interface DrillDocument {
  id: string;
  orderNo: string;
  date: string;
  amount: number;
  status: string;
}

export default function ExploreDashboard() {
  const [selectedDataset, setSelectedDataset] = useState('orders');
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(['Net Sales']);
  const [selectedBreakdown, setSelectedBreakdown] = useState('Order Type');
  const [selectedVisualization, setSelectedVisualization] = useState('bar');
  const [viewMode, setViewMode] = useState<'chart' | 'table' | 'both'>('both');
  const [isEdited, setIsEdited] = useState(false);
  const [fieldsPanelOpen, setFieldsPanelOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'documents' | 'explain' | 'audit'>('documents');
  const [presetsOpen, setPresetsOpen] = useState(false);
  
  // Builder zones
  const [rowFields, setRowFields] = useState<FieldPill[]>([
    { field: { id: 'orderType', name: 'Order Type', type: 'dimension', category: 'Dimensions' } }
  ]);
  const [columnFields, setColumnFields] = useState<FieldPill[]>([]);
  const [valueFields, setValueFields] = useState<FieldPill[]>([
    { field: { id: 'netSales', name: 'Net Sales', type: 'measure', category: 'Measures' }, aggregation: 'sum' }
  ]);
  const [filterFields, setFilterFields] = useState<FieldPill[]>([]);

  const datasets = [
    { id: 'orders', name: 'Orders', icon: ShoppingCart },
    { id: 'payments', name: 'Payments', icon: CreditCard },
    { id: 'items', name: 'Items', icon: Package },
    { id: 'kds', name: 'Kitchen (KDS)', icon: Clock },
    { id: 'inventory', name: 'Inventory', icon: Database },
    { id: 'vendors', name: 'Vendors', icon: Users },
    { id: 'staff', name: 'Staff', icon: Users },
    { id: 'customers', name: 'Customers', icon: Users }
  ];

  const visualizations = [
    { id: 'table', name: 'Table', icon: Table2 },
    { id: 'bar', name: 'Bar', icon: BarChart3 },
    { id: 'line', name: 'Line', icon: TrendingUp },
    { id: 'stacked', name: 'Stacked', icon: BarChart3 },
    { id: 'heatmap', name: 'Heatmap', icon: Activity },
    { id: 'pie', name: 'Pie', icon: PieChart }
  ];

  const presets = [
    { id: 'sales-by-hour', name: 'Sales by Hour', dataset: 'orders', metric: 'Net Sales', breakdown: 'Hour' },
    { id: 'top-items-margin', name: 'Top Items with Margin', dataset: 'items', metric: 'Contribution Margin', breakdown: 'Item' },
    { id: 'discounts-by-staff', name: 'Discounts by Staff', dataset: 'orders', metric: 'Discount Amount', breakdown: 'Staff' },
    { id: 'late-kds-station', name: 'Late KDS Orders by Station', dataset: 'kds', metric: 'Late %', breakdown: 'Station' },
    { id: 'stockouts-impact', name: 'Stockouts Impact on Sales', dataset: 'inventory', metric: 'Lost Sales', breakdown: 'Item' }
  ];

  const dimensions = [
    { id: 'outlet', name: 'Outlet', type: 'dimension', category: 'Dimensions', icon: MapPin },
    { id: 'orderType', name: 'Order Type', type: 'dimension', category: 'Dimensions', icon: ShoppingCart },
    { id: 'category', name: 'Category', type: 'dimension', category: 'Dimensions', icon: Package },
    { id: 'item', name: 'Item', type: 'dimension', category: 'Dimensions', icon: Package },
    { id: 'staff', name: 'Staff', type: 'dimension', category: 'Dimensions', icon: Users },
    { id: 'table', name: 'Table/Area', type: 'dimension', category: 'Dimensions', icon: MapPin },
    { id: 'hour', name: 'Hour of Day', type: 'dimension', category: 'Dimensions', icon: Clock },
    { id: 'dayOfWeek', name: 'Day of Week', type: 'dimension', category: 'Dimensions', icon: Calendar }
  ];

  const measures = [
    { id: 'netSales', name: 'Net Sales', type: 'measure', category: 'Measures', icon: DollarSign },
    { id: 'quantity', name: 'Quantity', type: 'measure', category: 'Measures', icon: Package },
    { id: 'discount', name: 'Discount', type: 'measure', category: 'Measures', icon: Percent },
    { id: 'voidAmount', name: 'Void Amount', type: 'measure', category: 'Measures', icon: AlertCircle },
    { id: 'orderCount', name: 'Order Count', type: 'measure', category: 'Measures', icon: ShoppingCart }
  ];

  const derivedFields = [
    { id: 'avgTicket', name: 'Avg Ticket', type: 'derived', category: 'Derived', icon: TrendingUp },
    { id: 'voidRate', name: 'Void Rate %', type: 'derived', category: 'Derived', icon: Percent },
    { id: 'contributionMargin', name: 'Contribution Margin', type: 'derived', category: 'Derived', icon: DollarSign }
  ];

  const resultData = [
    { orderType: 'Dine-in', netSales: 125480, orders: 342, avgTicket: 367, voidRate: 2.5, growth: 12.5 },
    { orderType: 'Takeaway', netSales: 68250, orders: 215, avgTicket: 317, voidRate: 1.8, growth: 8.2 },
    { orderType: 'Delivery', netSales: 54820, orders: 168, avgTicket: 326, voidRate: 3.2, growth: 15.8 },
    { orderType: 'Online', netSales: 36870, orders: 98, avgTicket: 376, voidRate: 1.2, growth: 22.4 }
  ];

  const drillDocuments: DrillDocument[] = [
    { id: '1', orderNo: 'ORD-1045', date: '2026-01-05 12:15', amount: 285.50, status: 'Completed' },
    { id: '2', orderNo: 'ORD-1046', date: '2026-01-05 12:20', amount: 420.00, status: 'Completed' },
    { id: '3', orderNo: 'ORD-1047', date: '2026-01-05 12:25', amount: 156.75, status: 'Completed' }
  ];

  const handleRunQuery = () => {
    setIsEdited(false);
    // Simulate query execution
  };

  const handleOpenPreset = (preset: typeof presets[0]) => {
    setSelectedDataset(preset.dataset);
    setSelectedMetrics([preset.metric]);
    setSelectedBreakdown(preset.breakdown);
    setPresetsOpen(false);
    setIsEdited(true);
  };

  return (
    <div className="h-dvh flex flex-col bg-gray-50">
      {/* Row 0: Sticky Builder Bar */}
      <div className="sticky top-0 z-40 bg-white border-b border-[#E2E8F0] shadow-sm">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Presets Button */}
            <button
              onClick={() => setPresetsOpen(!presetsOpen)}
              className="px-3 py-2 bg-purple-50 border border-purple-200 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-100 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              Presets
            </button>

            {/* Dataset Dropdown */}
            <select
              value={selectedDataset}
              onChange={(e) => {
                setSelectedDataset(e.target.value);
                setIsEdited(true);
              }}
              className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm font-medium text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#F59E0B] min-w-[140px]"
            >
              {datasets.map((ds) => (
                <option key={ds.id} value={ds.id}>{ds.name}</option>
              ))}
            </select>

            {/* Metric Selector */}
            <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
              <span className="text-xs text-[#64748B]">Metric:</span>
              <div className="flex gap-1">
                {selectedMetrics.map((metric) => (
                  <span key={metric} className="px-2 py-1 bg-white rounded text-xs font-medium text-[#0B1220] whitespace-nowrap">
                    {metric}
                  </span>
                ))}
              </div>
            </div>

            {/* Breakdown */}
            <div className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded-lg">
              <span className="text-xs text-[#64748B]">Group by:</span>
              <span className="px-2 py-1 bg-white rounded text-xs font-medium text-[#0B1220] whitespace-nowrap">
                {selectedBreakdown}
              </span>
            </div>

            {/* Filters Button */}
            <button className="px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Filter className="w-4 h-4 text-[#64748B]" />
              Filters
              <span className="px-1.5 py-0.5 bg-[#F59E0B] text-dd-navy rounded text-xs font-bold whitespace-nowrap">3</span>
            </button>

            {/* Date Range */}
            <select className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
              <option>Custom Range</option>
            </select>

            {/* Compare */}
            <select className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
              <option>No Comparison</option>
              <option>vs Previous Period</option>
              <option>vs Same Day Last Week</option>
            </select>

            {/* Visualization Selector */}
            <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg max-2xl:flex-wrap">
              {visualizations.map((viz) => {
                const Icon = viz.icon;
                return (
                  <button
                    key={viz.id}
                    onClick={() => {
                      setSelectedVisualization(viz.id);
                      setIsEdited(true);
                    }}
                    className={`p-2 rounded transition-colors ${
                      selectedVisualization === viz.id
                        ? 'bg-white shadow-sm text-[#0B1220]'
                        : 'text-[#64748B] hover:text-[#0B1220]'
                    }`}
                    title={viz.name}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                );
              })}
            </div>

            <div className="flex-1 min-w-0"></div>

            {/* Actions */}
            <button
              onClick={handleRunQuery}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 ${
                isEdited
                  ? 'bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy'
                  : 'bg-green-100 text-green-700'
              }`}
            >
              {isEdited ? (
                <>
                  <Play className="w-4 h-4" />
                  Run Query
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  Update
                </>
              )}
            </button>
            <button className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Save className="w-4 h-4" />
              Save View
            </button>
            <button className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>

          {/* Edited State Indicator */}
          {isEdited && (
            <div className="mt-2 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span className="text-xs text-amber-700 font-medium">Query modified - Click "Run Query" to update results</span>
            </div>
          )}
        </div>
      </div>

      {/* Presets Modal */}
      {presetsOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setPresetsOpen(false)} />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-4 sm:p-6 border-b border-[#E2E8F0] bg-[#0B1220]">
                <div className="flex items-center justify-between gap-x-4 gap-y-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 bg-purple-500 rounded-lg">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg text-white font-semibold">Explore Presets</h3>
                      <p className="text-sm text-gray-300">Quick-start analytics templates</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setPresetsOpen(false)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <div className="grid gap-3">
                  {presets.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => handleOpenPreset(preset)}
                      className="p-4 bg-gray-50 hover:bg-gray-100 border border-[#E2E8F0] rounded-xl text-left transition-all group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-[#0B1220] group-hover:text-[#F59E0B] transition-colors">
                          {preset.name}
                        </h4>
                        <ChevronRight className="w-4 h-4 text-[#64748B] group-hover:text-[#F59E0B] transition-colors" />
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#64748B] max-sm:flex-wrap">
                        <span className="px-2 py-1 bg-white rounded">{preset.dataset}</span>
                        <span>→</span>
                        <span className="px-2 py-1 bg-white rounded">{preset.metric}</span>
                        <span>by</span>
                        <span className="px-2 py-1 bg-white rounded">{preset.breakdown}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Fields Panel */}
        <div className={`bg-white border-r border-[#E2E8F0] overflow-y-auto transition-all ${
          fieldsPanelOpen ? 'w-80' : 'w-0'
        }`}>
          <div className="p-4">
            <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
              <h3 className="text-sm font-semibold text-[#0B1220] min-w-0">Fields</h3>
              <button
                onClick={() => setFieldsPanelOpen(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors flex-shrink-0"
              >
                <ChevronLeft className="w-4 h-4 text-[#64748B]" />
              </button>
            </div>

            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input
                type="text"
                placeholder="Search fields..."
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            {/* Dimensions */}
            <FieldGroup title="Dimensions" fields={dimensions} count={dimensions.length} />

            {/* Measures */}
            <FieldGroup title="Measures" fields={measures} count={measures.length} />

            {/* Derived Fields */}
            <FieldGroup title="Derived Fields" fields={derivedFields} count={derivedFields.length} />
          </div>
        </div>

        {/* Right: Main Canvas */}
        <div className="flex-1 overflow-y-auto min-w-0">
          <div className="max-w-[1440px] mx-auto p-4 sm:p-6">
            <div className="space-y-4">
              {/* Toggle Fields Panel Button (when collapsed) */}
              {!fieldsPanelOpen && (
                <button
                  onClick={() => setFieldsPanelOpen(true)}
                  className="px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <ChevronRight className="w-4 h-4" />
                  Show Fields
                </button>
              )}

              {/* Row 2: Build Zone (Drop Targets) */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-sm font-semibold text-[#0B1220]">Query Builder</h3>
                  <button className="text-xs text-[#64748B] hover:text-[#0B1220] flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    How to use
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Rows (Group By) */}
                  <DropZone
                    label="Rows (Group By)"
                    pills={rowFields}
                    onRemove={(idx) => setRowFields(rowFields.filter((_, i) => i !== idx))}
                  />

                  {/* Columns (Pivot) */}
                  <DropZone
                    label="Columns (Pivot)"
                    pills={columnFields}
                    onRemove={(idx) => setColumnFields(columnFields.filter((_, i) => i !== idx))}
                    optional
                  />

                  {/* Values (Metrics) */}
                  <DropZone
                    label="Values (Metrics)"
                    pills={valueFields}
                    onRemove={(idx) => setValueFields(valueFields.filter((_, i) => i !== idx))}
                  />

                  {/* Filters */}
                  <DropZone
                    label="Filters"
                    pills={filterFields}
                    onRemove={(idx) => setFilterFields(filterFields.filter((_, i) => i !== idx))}
                    optional
                  />
                </div>
              </div>

              {/* Row 3: Visualization Area */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
                <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-sm font-semibold text-[#0B1220]">Visualization</h3>
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    {/* View Mode Toggle */}
                    <div className="flex gap-1 bg-gray-100 p-1 rounded-lg max-2xl:flex-wrap">
                      <button
                        onClick={() => setViewMode('chart')}
                        className={`whitespace-nowrap px-3 py-1 rounded text-xs font-medium ${
                          viewMode === 'chart' ? 'bg-white shadow-sm text-[#0B1220]' : 'text-[#64748B]'
                        }`}
                      >
                        Chart
                      </button>
                      <button
                        onClick={() => setViewMode('table')}
                        className={`whitespace-nowrap px-3 py-1 rounded text-xs font-medium ${
                          viewMode === 'table' ? 'bg-white shadow-sm text-[#0B1220]' : 'text-[#64748B]'
                        }`}
                      >
                        Table
                      </button>
                      <button
                        onClick={() => setViewMode('both')}
                        className={`whitespace-nowrap px-3 py-1 rounded text-xs font-medium ${
                          viewMode === 'both' ? 'bg-white shadow-sm text-[#0B1220]' : 'text-[#64748B]'
                        }`}
                      >
                        Both
                      </button>
                    </div>

                    {/* Chart Controls */}
                    <button className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs font-medium flex items-center gap-1 whitespace-nowrap">
                      <ArrowUpDown className="w-3 h-3" />
                      Sort
                    </button>
                    <button className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs font-medium flex items-center gap-1 whitespace-nowrap">
                      <Percent className="w-3 h-3" />
                      % of Total
                    </button>
                  </div>
                </div>

                {/* Chart */}
                {(viewMode === 'chart' || viewMode === 'both') && (
                  <div className="mb-6">
                    <div className="h-80 bg-gray-50 rounded-xl border border-[#E2E8F0] p-4 sm:p-6 flex items-end gap-4">
                      {resultData.map((item, idx) => {
                        const maxValue = Math.max(...resultData.map(d => d.netSales));
                        const height = (item.netSales / maxValue) * 100;
                        
                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-2 min-w-0">
                            <div className="w-full flex flex-col items-center" style={{ height: '280px' }}>
                              <div className="flex-1 flex items-end w-full justify-center">
                                <div
                                  className="w-16 bg-gradient-to-t from-[#0B1220] to-[#F59E0B] rounded-t-lg cursor-pointer hover:opacity-80 transition-opacity relative group"
                                  style={{ height: `${height}%` }}
                                >
                                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#0B1220] text-white text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                    AED {item.netSales.toLocaleString()}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <span className="text-xs text-[#64748B] font-medium">{item.orderType}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Summary Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Total</p>
                    <p className="text-lg font-bold text-[#0B1220]">
                      AED {resultData.reduce((sum, r) => sum + r.netSales, 0).toLocaleString()}
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Avg</p>
                    <p className="text-lg font-bold text-[#0B1220]">
                      AED {Math.round(resultData.reduce((sum, r) => sum + r.netSales, 0) / resultData.length).toLocaleString()}
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Max</p>
                    <p className="text-lg font-bold text-[#0B1220]">
                      AED {Math.max(...resultData.map(r => r.netSales)).toLocaleString()}
                    </p>
                  </div>
                  <div className="p-3 bg-amber-50 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">Min</p>
                    <p className="text-lg font-bold text-[#0B1220]">
                      AED {Math.min(...resultData.map(r => r.netSales)).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Row 4: Results Grid */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0]">
                <div className="p-4 border-b border-[#E2E8F0] flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B1220]">Results</h3>
                    <p className="text-xs text-[#64748B]">{resultData.length} rows</p>
                  </div>
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Column Chooser">
                      <Eye className="w-4 h-4 text-[#64748B]" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Filters">
                      <Filter className="w-4 h-4 text-[#64748B]" />
                    </button>
                    <button className="px-3 py-1.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg text-xs font-medium whitespace-nowrap">
                      Export Selected
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[920px]">
                    <thead className="bg-gray-50 border-b border-[#E2E8F0]">
                      <tr>
                        <th className="text-left py-3 px-4">
                          <input type="checkbox" className="rounded" />
                        </th>
                        <th className="text-left py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">
                          Order Type
                        </th>
                        <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">
                          Net Sales
                        </th>
                        <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">
                          Orders
                        </th>
                        <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">
                          Avg Ticket
                        </th>
                        <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">
                          Void Rate
                        </th>
                        <th className="text-right py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">
                          Growth
                        </th>
                        <th className="text-center py-3 px-4 text-xs text-[#64748B] font-semibold uppercase">
                          Drill
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {resultData.map((row, idx) => (
                        <tr key={idx} className="border-b border-[#E2E8F0] hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <input type="checkbox" className="rounded" />
                          </td>
                          <td className="py-3 px-4 text-sm text-[#0B1220] font-medium">
                            {row.orderType}
                          </td>
                          <td className="py-3 px-4 text-right text-sm text-[#0B1220] font-bold">
                            AED {row.netSales.toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-right text-sm text-[#64748B]">
                            {row.orders}
                          </td>
                          <td className="py-3 px-4 text-right text-sm text-[#64748B]">
                            AED {row.avgTicket}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <span className={`text-sm font-semibold ${
                              row.voidRate > 3 ? 'text-red-600' : row.voidRate > 2 ? 'text-amber-600' : 'text-green-600'
                            }`}>
                              {row.voidRate}%
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <span className="text-sm font-semibold text-green-600 flex items-center justify-end gap-1">
                              <TrendingUp className="w-3 h-3" />
                              {row.growth}%
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <button
                              onClick={() => setDrawerOpen(true)}
                              className="p-1.5 hover:bg-[#F59E0B]/10 rounded-lg transition-colors group"
                            >
                              <Search className="w-4 h-4 text-[#64748B] group-hover:text-[#F59E0B]" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 border-t border-[#E2E8F0] flex items-center justify-between max-2xl:flex-wrap gap-y-2">
                  <span className="text-sm text-[#64748B]">
                    Showing {resultData.length} of {resultData.length} rows
                  </span>
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <button className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-sm hover:bg-gray-50 whitespace-nowrap">
                      Previous
                    </button>
                    <button className="px-3 py-1.5 bg-[#0B1220] text-white rounded-lg text-sm whitespace-nowrap">
                      1
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-sm hover:bg-gray-50 whitespace-nowrap">
                      Next
                    </button>
                  </div>
                </div>
              </div>

              {/* Performance Guardrails */}
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-amber-900 font-semibold mb-1">
                    Performance Tip
                  </p>
                  <p className="text-xs text-amber-700">
                    This query may take longer to execute. Consider adding filters (Outlet, Date Range) to improve performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Drawer: Drill to Documents */}
      {drawerOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-[480px] bg-white shadow-2xl z-50 flex flex-col max-w-full">
            {/* Drawer Header */}
            <div className="p-4 sm:p-6 border-b border-[#E2E8F0] bg-[#0B1220]">
              <div className="flex items-center justify-between mb-4 gap-x-4 gap-y-2">
                <h3 className="text-lg text-white font-semibold min-w-0">Drill to Source</h3>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-white/20 text-inherit rounded-lg text-sm">
                  Dine-in Orders
                </span>
                <span className="text-sm text-gray-300">342 records</span>
              </div>
            </div>

            {/* Drawer Tabs */}
            <div className="border-b border-[#E2E8F0] bg-gray-50">
              <div className="flex">
                {[
                  { id: 'documents', label: 'Documents', icon: FileText },
                  { id: 'explain', label: 'Explain', icon: Info },
                  { id: 'audit', label: 'Audit', icon: Shield }
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setDrawerTab(tab.id as any)}
                      className={`min-w-0 flex-1 px-4 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${
                        drawerTab === tab.id
                          ? 'border-[#F59E0B] text-[#F59E0B] bg-white'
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

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {drawerTab === 'documents' && (
                <div className="space-y-3">
                  {drillDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-4 bg-gray-50 hover:bg-gray-100 border border-[#E2E8F0] rounded-xl cursor-pointer transition-all group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-[#0B1220] group-hover:text-[#F59E0B]">
                          {doc.orderNo}
                        </span>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium whitespace-nowrap">
                          {doc.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-[#64748B]">
                        <span>{doc.date}</span>
                        <span className="font-bold text-[#0B1220]">AED {doc.amount.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                  <button className="w-full mt-4 px-4 py-3 bg-gray-50 hover:bg-gray-100 border border-[#E2E8F0] rounded-lg text-sm text-[#0B1220] font-medium flex items-center justify-center gap-2">
                    Load More
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {drawerTab === 'explain' && (
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                    <h4 className="text-sm font-semibold text-[#0B1220] mb-2">Net Sales</h4>
                    <p className="text-xs text-[#64748B] mb-3">
                      Total revenue after deducting discounts, voids, and cancellations
                    </p>
                    <div className="p-3 bg-white rounded-lg font-mono text-xs text-[#0B1220]">
                      = Gross Sales - Discounts - Voids - Cancellations
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h4 className="text-sm font-semibold text-[#0B1220] mb-2">Included</h4>
                    <ul className="space-y-1 text-xs text-[#64748B]">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                        All completed orders
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                        All payment types
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                        All outlets (filtered)
                      </li>
                    </ul>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h4 className="text-sm font-semibold text-[#0B1220] mb-2">Excluded</h4>
                    <ul className="space-y-1 text-xs text-[#64748B]">
                      <li className="flex items-center gap-2">
                        <X className="w-3 h-3 text-red-600" />
                        Draft/pending orders
                      </li>
                      <li className="flex items-center gap-2">
                        <X className="w-3 h-3 text-red-600" />
                        Test transactions
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {drawerTab === 'audit' && (
                <div className="space-y-3">
                  {[
                    { action: 'Query created', user: 'Admin User', time: '2026-01-05 10:30 AM' },
                    { action: 'Filters applied', user: 'Admin User', time: '2026-01-05 10:31 AM' },
                    { action: 'Results exported', user: 'Admin User', time: '2026-01-05 10:35 AM' }
                  ].map((log, idx) => (
                    <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-[#0B1220] font-medium">{log.action}</span>
                        <span className="text-xs text-[#64748B]">{log.time}</span>
                      </div>
                      <p className="text-xs text-[#64748B]">by {log.user}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] bg-gray-50">
              <div className="flex gap-3 max-sm:flex-wrap">
                <button className="flex-1 px-4 py-3 bg-white border border-[#E2E8F0] text-[#0B1220] rounded-lg font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Open Full List
                </button>
                <button className="flex-1 px-4 py-3 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy rounded-lg font-semibold transition-colors whitespace-nowrap">
                  Export
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Helper Components
function FieldGroup({ title, fields, count }: { title: string; fields: Field[]; count: number }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors"
      >
        <div className="flex items-center gap-2">
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          <span className="text-xs font-semibold text-[#0B1220]">{title}</span>
          <span className="text-xs text-[#64748B]">({count})</span>
        </div>
      </button>
      
      {isOpen && (
        <div className="mt-1 space-y-1">
          {fields.map((field) => {
            const Icon = field.icon;
            return (
              <div
                key={field.id}
                className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-move transition-colors group"
                draggable
              >
                <GripVertical className="w-3 h-3 text-[#64748B] opacity-0 group-hover:opacity-100" />
                {Icon && <Icon className="w-3 h-3 text-[#64748B]" />}
                <span className="text-xs text-[#0B1220]">{field.name}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DropZone({ 
  label, 
  pills, 
  onRemove, 
  optional 
}: { 
  label: string; 
  pills: FieldPill[]; 
  onRemove: (index: number) => void;
  optional?: boolean;
}) {
  return (
    <div className="p-4 bg-gray-50 border-2 border-dashed border-[#E2E8F0] rounded-xl">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-[#64748B]">{label}</span>
        {optional && <span className="text-[10px] text-[#64748B]">Optional</span>}
      </div>
      
      <div className="min-h-[40px] flex flex-wrap gap-2 flex-shrink-0">
        {pills.length === 0 ? (
          <div className="w-full flex items-center justify-center py-2">
            <span className="text-xs text-[#64748B]">Drop fields here</span>
          </div>
        ) : (
          pills.map((pill, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg group max-sm:flex-wrap gap-y-2"
            >
              <GripVertical className="w-3 h-3 text-[#64748B]" />
              <span className="text-xs text-[#0B1220] font-medium">{pill.field.name}</span>
              {pill.aggregation && (
                <span className="text-[10px] text-[#64748B] bg-gray-100 px-1.5 py-0.5 rounded whitespace-nowrap">
                  {pill.aggregation}
                </span>
              )}
              <button
                onClick={() => onRemove(idx)}
                className="p-0.5 hover:bg-red-100 rounded transition-colors"
              >
                <X className="w-3 h-3 text-[#64748B] hover:text-red-600" />
              </button>
              <button className="p-0.5 hover:bg-gray-100 rounded transition-colors">
                <MoreVertical className="w-3 h-3 text-[#64748B]" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
