import { useState } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  Calendar,
  Building2,
  ChevronDown,
  Star,
  TrendingUp,
  ShoppingCart,
  Receipt,
  RefreshCcw,
  CreditCard,
  DollarSign,
  AlertTriangle,
  FileText,
  Eye,
  Package
} from 'lucide-react';

interface VATSummaryProps {
  onNavigate?: (screen: string) => void;
}

interface KPITile {
  id: string;
  label: string;
  value: string;
  icon: any;
  color: string;
  registerFilter?: string;
}

interface TaxCodeBreakdown {
  code: string;
  description: string;
  rate: number;
  taxableAmount: number;
  vatAmount: number;
  totalAmount: number;
}

interface OutletBreakdown {
  outlet: string;
  output: number;
  reversal: number;
  net: number;
}

interface TrendDataPoint {
  period: string;
  output: number;
  net: number;
}

interface Exception {
  type: string;
  count: number;
  severity: 'high' | 'medium' | 'low';
  description: string;
}

export default function VATSummary({ onNavigate }: VATSummaryProps) {
  const [period, setPeriod] = useState('Month');
  const [selectedMonth, setSelectedMonth] = useState('2026-01');
  const [outlet, setOutlet] = useState('All Outlets');

  // Mock KPIs
  const kpis: KPITile[] = [
    {
      id: 'taxable-sales',
      label: 'Taxable Sales',
      value: '₹24,56,000',
      icon: ShoppingCart,
      color: 'text-blue-600',
      registerFilter: 'taxable-sales'
    },
    {
      id: 'vat-output',
      label: 'VAT Output',
      value: '₹1,22,800',
      icon: TrendingUp,
      color: 'text-green-600',
      registerFilter: 'vat-output'
    },
    {
      id: 'vat-reversal',
      label: 'VAT Reversal',
      value: '₹12,450',
      icon: RefreshCcw,
      color: 'text-orange-600',
      registerFilter: 'vat-reversal'
    },
    {
      id: 'taxable-purchases',
      label: 'Taxable Purchases',
      value: '₹8,45,000',
      icon: Package,
      color: 'text-purple-600',
      registerFilter: 'taxable-purchases'
    },
    {
      id: 'vat-input',
      label: 'VAT Input',
      value: '₹42,250',
      icon: CreditCard,
      color: 'text-indigo-600',
      registerFilter: 'vat-input'
    },
    {
      id: 'net-vat',
      label: 'Net VAT Payable',
      value: '₹68,100',
      icon: DollarSign,
      color: 'text-red-600',
      registerFilter: 'net-vat'
    }
  ];

  // Mock tax code breakdown
  const taxCodeBreakdown: TaxCodeBreakdown[] = [
    {
      code: 'VAT5',
      description: 'Standard VAT @ 5%',
      rate: 5,
      taxableAmount: 2456000,
      vatAmount: 122800,
      totalAmount: 2578800
    },
    {
      code: 'VAT0',
      description: 'Zero-rated',
      rate: 0,
      taxableAmount: 345000,
      vatAmount: 0,
      totalAmount: 345000
    },
    {
      code: 'EXEMPT',
      description: 'Exempt',
      rate: 0,
      taxableAmount: 156000,
      vatAmount: 0,
      totalAmount: 156000
    }
  ];

  // Mock outlet breakdown
  const outletBreakdown: OutletBreakdown[] = [
    { outlet: 'Main Kitchen', output: 67890, reversal: 5600, net: 62290 },
    { outlet: 'City Center', output: 34560, reversal: 3450, net: 31110 },
    { outlet: 'Airport Branch', output: 20350, reversal: 3400, net: 16950 }
  ];

  // Mock trend data
  const trendData: TrendDataPoint[] = [
    { period: 'Sep 2025', output: 98500, net: 54300 },
    { period: 'Oct 2025', output: 105400, net: 59600 },
    { period: 'Nov 2025', output: 112300, net: 64200 },
    { period: 'Dec 2025', output: 118900, net: 66800 },
    { period: 'Jan 2026', output: 122800, net: 68100 }
  ];

  // Mock exceptions
  const exceptions: Exception[] = [
    {
      type: 'missing-trn',
      count: 12,
      severity: 'high',
      description: 'B2B invoices missing customer TRN'
    },
    {
      type: 'manual-override',
      count: 5,
      severity: 'medium',
      description: 'Manual tax overrides'
    },
    {
      type: 'backdated',
      count: 3,
      severity: 'medium',
      description: 'Backdated VAT documents'
    },
    {
      type: 'negative-vat',
      count: 1,
      severity: 'low',
      description: 'Negative VAT anomalies'
    }
  ];

  const formatCurrency = (value: number) => {
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const handleKPIClick = (filter?: string) => {
    if (filter) {
      onNavigate?.('vat-register');
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'low':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar - Row 0 */}
      <div className="min-h-18 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white sticky top-0 z-20 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate?.('dashboard')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-black">VAT Summary</h1>
            <p className="text-xs text-gray-500">Value Added Tax • Compliance Overview</p>
          </div>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          {/* Period Selector */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Calendar className="w-4 h-4 text-gray-600" />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="Month">Monthly</option>
              <option value="Quarter">Quarterly</option>
              <option value="Custom">Custom Range</option>
            </select>
          </div>

          {/* Month Selector */}
          {period === 'Month' && (
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
              />
            </div>
          )}

          {/* Outlet Selector */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Building2 className="w-4 h-4 text-gray-600" />
            <select
              value={outlet}
              onChange={(e) => setOutlet(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="All Outlets">All Outlets</option>
              <option value="Main Kitchen">Main Kitchen</option>
              <option value="City Center">City Center</option>
              <option value="Airport Branch">Airport Branch</option>
            </select>
          </div>

          {/* Export Pack CTA */}
          <button
            onClick={() => onNavigate?.('vat-return-pack')}
            className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">Export Pack</span>
          </button>

          {/* Export Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
              <Download className="w-4 h-4" />
              <span className="text-sm font-medium">Export</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <div className="hidden group-hover:block absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-30">
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Export PDF
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Export Excel
              </button>
            </div>
          </div>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Printer className="w-5 h-5 text-gray-700" />
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Star className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* KPI Strip - Row 1 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4 px-4 sm:px-6 py-4 border-b border-gray-200 bg-white">
        {kpis.map((kpi) => (
          <button
            key={kpi.id}
            onClick={() => handleKPIClick(kpi.registerFilter)}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-[#F59E0B] transition-all cursor-pointer text-left"
          >
            <div className="flex items-start justify-between mb-2">
              <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
            </div>
            <div className={`text-xl font-bold mb-1 ${kpi.color}`}>{kpi.value}</div>
            <div className="text-xs text-gray-600 leading-tight">{kpi.label}</div>
            <div className="text-xs text-gray-400 mt-1">Click for details</div>
          </button>
        ))}
      </div>

      {/* Period Lock Warning */}
      <div className="mx-6 mt-4 px-4 py-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <div>
          <div className="text-sm font-medium text-yellow-900">Period Not Locked</div>
          <div className="text-xs text-yellow-700 mt-0.5">
            January 2026 is still open. Numbers may change. Lock the period for final VAT reporting.
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        {/* Breakdown Cards - Row 2 */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 mb-6">
          {/* VAT by Tax Code */}
          <div className="xl:col-span-7 bg-white border border-gray-200 rounded-lg p-5">
            <h3 className="text-sm font-bold text-black mb-4">VAT by Tax Code</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[690px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase">Code</th>
                    <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase">
                      Description
                    </th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700 uppercase">Rate</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-blue-700 uppercase">Taxable</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-green-700 uppercase">VAT</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700 uppercase">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {taxCodeBreakdown.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-3 py-2 text-sm font-medium text-gray-900">{item.code}</td>
                      <td className="px-3 py-2 text-sm text-gray-700">{item.description}</td>
                      <td className="px-3 py-2 text-sm text-right text-gray-700">{item.rate}%</td>
                      <td className="px-3 py-2 text-sm text-right font-semibold text-blue-600">
                        {formatCurrency(item.taxableAmount)}
                      </td>
                      <td className="px-3 py-2 text-sm text-right font-semibold text-green-600">
                        {formatCurrency(item.vatAmount)}
                      </td>
                      <td className="px-3 py-2 text-sm text-right font-bold text-gray-900">
                        {formatCurrency(item.totalAmount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-100 border-t-2 border-gray-800">
                  <tr>
                    <td colSpan={3} className="px-3 py-2 text-sm font-bold text-black">
                      TOTALS
                    </td>
                    <td className="px-3 py-2 text-sm text-right font-bold text-blue-600">
                      {formatCurrency(taxCodeBreakdown.reduce((sum, item) => sum + item.taxableAmount, 0))}
                    </td>
                    <td className="px-3 py-2 text-sm text-right font-bold text-green-600">
                      {formatCurrency(taxCodeBreakdown.reduce((sum, item) => sum + item.vatAmount, 0))}
                    </td>
                    <td className="px-3 py-2 text-sm text-right font-bold text-gray-900">
                      {formatCurrency(taxCodeBreakdown.reduce((sum, item) => sum + item.totalAmount, 0))}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* VAT by Outlet */}
          <div className="xl:col-span-5 bg-white border border-gray-200 rounded-lg p-5">
            <h3 className="text-sm font-bold text-black mb-4">VAT by Outlet</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase">Outlet</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-green-700 uppercase">Output</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-orange-700 uppercase">
                      Reversal
                    </th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-red-700 uppercase">Net</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {outletBreakdown.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-3 py-2 text-sm font-medium text-gray-900">{item.outlet}</td>
                      <td className="px-3 py-2 text-sm text-right font-semibold text-green-600">
                        {formatCurrency(item.output)}
                      </td>
                      <td className="px-3 py-2 text-sm text-right font-semibold text-orange-600">
                        {formatCurrency(item.reversal)}
                      </td>
                      <td className="px-3 py-2 text-sm text-right font-bold text-red-600">
                        {formatCurrency(item.net)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-100 border-t-2 border-gray-800">
                  <tr>
                    <td className="px-3 py-2 text-sm font-bold text-black">TOTALS</td>
                    <td className="px-3 py-2 text-sm text-right font-bold text-green-600">
                      {formatCurrency(outletBreakdown.reduce((sum, item) => sum + item.output, 0))}
                    </td>
                    <td className="px-3 py-2 text-sm text-right font-bold text-orange-600">
                      {formatCurrency(outletBreakdown.reduce((sum, item) => sum + item.reversal, 0))}
                    </td>
                    <td className="px-3 py-2 text-sm text-right font-bold text-red-600">
                      {formatCurrency(outletBreakdown.reduce((sum, item) => sum + item.net, 0))}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>

        {/* Trend + Exceptions - Row 3 */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Trend Chart */}
          <div className="xl:col-span-8 bg-white border border-gray-200 rounded-lg p-5">
            <h3 className="text-sm font-bold text-black mb-4">VAT Trend (Last 5 Periods)</h3>
            <div className="space-y-3">
              {trendData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-24 text-sm font-medium text-gray-700">{item.period}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="text-xs text-gray-600 w-16">Output:</div>
                      <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden min-w-0">
                        <div
                          className="bg-green-500 h-full flex items-center justify-end pr-2"
                          style={{ width: `${(item.output / 130000) * 100}%` }}
                        >
                          <span className="text-xs font-medium text-white">{formatCurrency(item.output)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-xs text-gray-600 w-16">Net:</div>
                      <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden min-w-0">
                        <div
                          className="bg-red-500 h-full flex items-center justify-end pr-2"
                          style={{ width: `${(item.net / 130000) * 100}%` }}
                        >
                          <span className="text-xs font-medium text-white">{formatCurrency(item.net)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Exceptions */}
          <div className="xl:col-span-4 bg-white border border-gray-200 rounded-lg p-5">
            <h3 className="text-sm font-bold text-black mb-4">Exceptions & Alerts</h3>
            <div className="space-y-3">
              {exceptions.map((exception, idx) => (
                <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <span
                      className={`whitespace-nowrap inline-block px-2 py-0.5 text-xs font-medium rounded ${getSeverityBadge(
                        exception.severity
                      )}`}
                    >
                      {exception.severity.toUpperCase()}
                    </span>
                    <span className="text-lg font-bold text-gray-900">{exception.count}</span>
                  </div>
                  <div className="text-xs text-gray-700 leading-relaxed">{exception.description}</div>
                </div>
              ))}
            </div>

            <button className="w-full mt-4 px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors text-sm font-medium flex items-center justify-center gap-2">
              <Eye className="w-4 h-4" />
              View All Exceptions
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-xs text-gray-500 text-center">
          <p>
            VAT Summary for {selectedMonth} • {outlet} • Posted transactions only
          </p>
          <p className="mt-1">Generated on: Jan 9, 2026 14:45 • Period not locked</p>
        </div>
      </div>
    </div>
  );
}
