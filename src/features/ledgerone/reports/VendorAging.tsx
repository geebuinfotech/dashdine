import { useState } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  Columns,
  Calendar,
  Building2,
  Search,
  ChevronDown,
  Eye,
  FileText,
  CreditCard,
  X,
  TrendingDown,
  AlertTriangle,
  DollarSign,
  Clock,
  Star
} from 'lucide-react';

interface VendorAgingProps {
  onNavigate?: (screen: string) => void;
}

interface VendorAgingRow {
  id: string;
  vendorName: string;
  terms: string;
  current: number;
  bucket31_60: number;
  bucket61_90: number;
  bucket90Plus: number;
  total: number;
  lastPaymentDate: string;
}

export default function VendorAging({ onNavigate }: VendorAgingProps) {
  const [asOfDate, setAsOfDate] = useState('2026-01-09');
  const [outlet, setOutlet] = useState('All Outlets');
  const [agingBasis, setAgingBasis] = useState('Due Date');
  const [searchTerm, setSearchTerm] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<VendorAgingRow | null>(null);

  const kpis = [
    { id: 'total-ap', label: 'Total AP', value: '₹6,78,900', icon: DollarSign, color: 'text-red-600' },
    { id: 'overdue', label: 'Overdue AP', value: '₹1,23,400', icon: AlertTriangle, color: 'text-orange-600' },
    { id: 'current', label: '0-30 Days', value: '₹4,56,700', icon: TrendingDown, color: 'text-green-600' },
    { id: '31-60', label: '31-60 Days', value: '₹89,200', icon: Clock, color: 'text-yellow-600' },
    { id: '61-90', label: '61-90 Days', value: '₹45,600', icon: Clock, color: 'text-orange-600' },
    { id: '90plus', label: '90+ Days', value: '₹87,400', icon: AlertTriangle, color: 'text-red-600' }
  ];

  const vendors: VendorAgingRow[] = [
    {
      id: 'vend-1',
      vendorName: 'Fresh Foods Pvt Ltd',
      terms: 'Net 30',
      current: 195000,
      bucket31_60: 45000,
      bucket61_90: 0,
      bucket90Plus: 0,
      total: 240000,
      lastPaymentDate: '2026-01-05'
    },
    {
      id: 'vend-2',
      vendorName: 'Packaging Solutions LLC',
      terms: 'Net 15',
      current: 89000,
      bucket31_60: 0,
      bucket61_90: 0,
      bucket90Plus: 0,
      total: 89000,
      lastPaymentDate: '2026-01-03'
    },
    {
      id: 'vend-3',
      vendorName: 'Tech Equipment Rentals',
      terms: 'Net 30',
      current: 56000,
      bucket31_60: 44200,
      bucket61_90: 45600,
      bucket90Plus: 87400,
      total: 233200,
      lastPaymentDate: '2025-11-20'
    }
  ];

  const formatCurrency = (value: number) => {
    if (value === 0) return '-';
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const openVendorDrawer = (vendor: VendorAgingRow) => {
    setSelectedVendor(vendor);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedVendor(null);
  };

  const totals = {
    current: vendors.reduce((sum, v) => sum + v.current, 0),
    bucket31_60: vendors.reduce((sum, v) => sum + v.bucket31_60, 0),
    bucket61_90: vendors.reduce((sum, v) => sum + v.bucket61_90, 0),
    bucket90Plus: vendors.reduce((sum, v) => sum + v.bucket90Plus, 0),
    total: vendors.reduce((sum, v) => sum + v.total, 0)
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar */}
      <div className="min-h-18 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white sticky top-0 z-20 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate?.('arap-hub')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-black">Vendor Aging</h1>
            <p className="text-xs text-gray-500">AP Aging Analysis • Payables by Vendor</p>
          </div>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Calendar className="w-4 h-4 text-gray-600" />
            <input
              type="date"
              value={asOfDate}
              onChange={(e) => setAsOfDate(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            />
          </div>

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
            </select>
          </div>

          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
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

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Columns className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4 px-4 sm:px-6 py-4 border-b border-gray-200 bg-white">
        {kpis.map((kpi) => (
          <div
            key={kpi.id}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-start justify-between mb-2">
              <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
            </div>
            <div className={`text-xl font-bold mb-1 ${kpi.color}`}>{kpi.value}</div>
            <div className="text-xs text-gray-600 leading-tight">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Filters Bar */}
      <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
        <div className="grid grid-cols-2 xl:grid-cols-12 gap-3">
          <div className="xl:col-span-3">
            <label className="block text-xs font-medium text-gray-600 mb-1">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Vendor name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Aging Table */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Vendor
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Payment Terms
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-green-700 uppercase tracking-wider">
                      Current (0-30)
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-yellow-700 uppercase tracking-wider">
                      31-60
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-orange-700 uppercase tracking-wider">
                      61-90
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-red-700 uppercase tracking-wider">
                      90+
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-red-700 uppercase tracking-wider">
                      Total Payables
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Last Payment
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {vendors.map((vendor) => (
                    <tr key={vendor.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="text-sm font-medium text-gray-900">{vendor.vendorName}</div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{vendor.terms}</td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-green-600">
                        {formatCurrency(vendor.current)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-yellow-600">
                        {formatCurrency(vendor.bucket31_60)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-orange-600">
                        {formatCurrency(vendor.bucket61_90)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-red-600">
                        {formatCurrency(vendor.bucket90Plus)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-bold text-red-600">
                        {formatCurrency(vendor.total)}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{vendor.lastPaymentDate}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openVendorDrawer(vendor)}
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Pay">
                            <CreditCard className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

                <tfoot className="bg-gray-100 border-t-2 border-gray-800">
                  <tr>
                    <td colSpan={2} className="px-4 py-3 text-sm font-bold text-black">
                      TOTALS
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-green-600">
                      {formatCurrency(totals.current)}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-yellow-600">
                      {formatCurrency(totals.bucket31_60)}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-orange-600">
                      {formatCurrency(totals.bucket61_90)}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-red-600">
                      {formatCurrency(totals.bucket90Plus)}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-red-600">
                      {formatCurrency(totals.total)}
                    </td>
                    <td colSpan={2}></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>
              Showing {vendors.length} vendors • As of {asOfDate}
            </span>
            <span>Generated on: Jan 9, 2026 14:45</span>
          </div>
        </div>
      </div>

      {/* Vendor Detail Drawer */}
      {drawerOpen && selectedVendor && (
        <div className="fixed inset-y-0 right-0 w-[520px] bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="min-h-16 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2 py-2">
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-black">{selectedVendor.vendorName}</h3>
              <p className="text-xs text-gray-500 mt-0.5">Vendor Aging Summary</p>
            </div>
            <button onClick={closeDrawer} className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <h4 className="text-xs font-bold text-red-900 uppercase tracking-wide mb-3">Aging Breakdown</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-red-800">Current (0-30 days)</span>
                  <span className="text-lg font-bold text-green-600">{formatCurrency(selectedVendor.current)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-red-800">31-60 days</span>
                  <span className="text-lg font-bold text-yellow-600">
                    {formatCurrency(selectedVendor.bucket31_60)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-red-800">61-90 days</span>
                  <span className="text-lg font-bold text-orange-600">
                    {formatCurrency(selectedVendor.bucket61_90)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-red-800">90+ days</span>
                  <span className="text-lg font-bold text-red-600">
                    {formatCurrency(selectedVendor.bucket90Plus)}
                  </span>
                </div>
                <div className="pt-3 border-t-2 border-red-300 flex justify-between items-center">
                  <span className="text-sm font-bold text-red-900">Total Payable</span>
                  <span className="text-xl font-bold text-red-600">{formatCurrency(selectedVendor.total)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="min-h-16 border-t border-gray-200 px-4 sm:px-6 flex items-center justify-between gap-3 flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
            <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium flex items-center justify-center gap-2 whitespace-nowrap">
              <FileText className="w-4 h-4" />
              Statement
            </button>
            <button className="flex-1 px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors text-sm font-medium flex items-center justify-center gap-2 whitespace-nowrap">
              <CreditCard className="w-4 h-4" />
              Pay
            </button>
          </div>
        </div>
      )}

      {drawerOpen && <div className="fixed inset-0 bg-black/20 z-40" onClick={closeDrawer} />}
    </div>
  );
}
