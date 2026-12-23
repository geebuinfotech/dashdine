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
  Mail,
  Phone,
  X,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Clock,
  Star
} from 'lucide-react';

interface CustomerAgingProps {
  onNavigate?: (screen: string) => void;
}

type AgingBasis = 'Invoice Date' | 'Due Date';

interface CustomerAgingRow {
  id: string;
  customerName: string;
  trn: string;
  creditLimit: number;
  current: number; // 0-30
  bucket31_60: number;
  bucket61_90: number;
  bucket90Plus: number;
  total: number;
  lastPaymentDate: string;
  customerGroup: string;
  creditHold: boolean;
  topOverdueInvoices?: OverdueInvoice[];
}

interface OverdueInvoice {
  invoiceNo: string;
  date: string;
  amount: number;
  daysOverdue: number;
}

interface KPITile {
  id: string;
  label: string;
  value: string;
  icon: any;
  color: string;
}

export default function CustomerAging({ onNavigate }: CustomerAgingProps) {
  const [asOfDate, setAsOfDate] = useState('2026-01-09');
  const [outlet, setOutlet] = useState('All Outlets');
  const [agingBasis, setAgingBasis] = useState<AgingBasis>('Due Date');
  const [customerGroup, setCustomerGroup] = useState('All');
  const [creditHoldFilter, setCreditHoldFilter] = useState('All');
  const [minBalance, setMinBalance] = useState('');
  const [showZeroBalances, setShowZeroBalances] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerAgingRow | null>(null);

  // Mock KPIs
  const kpis: KPITile[] = [
    { id: 'total-ar', label: 'Total AR', value: '₹12,45,600', icon: DollarSign, color: 'text-blue-600' },
    { id: 'overdue', label: 'Overdue AR', value: '₹3,45,200', icon: AlertTriangle, color: 'text-red-600' },
    { id: 'current', label: '0-30 Days', value: '₹6,78,900', icon: TrendingUp, color: 'text-green-600' },
    { id: '31-60', label: '31-60 Days', value: '₹1,56,800', icon: Clock, color: 'text-yellow-600' },
    { id: '61-90', label: '61-90 Days', value: '₹89,400', icon: Clock, color: 'text-orange-600' },
    { id: '90plus', label: '90+ Days', value: '₹99,000', icon: AlertTriangle, color: 'text-red-600' }
  ];

  // Mock data - Customer Aging
  const customers: CustomerAgingRow[] = [
    {
      id: 'cust-1',
      customerName: 'TechCorp Pvt Ltd',
      trn: '100234567800003',
      creditLimit: 500000,
      current: 125000,
      bucket31_60: 45000,
      bucket61_90: 0,
      bucket90Plus: 0,
      total: 170000,
      lastPaymentDate: '2026-01-05',
      customerGroup: 'B2B',
      creditHold: false,
      topOverdueInvoices: [
        { invoiceNo: 'INV-2024-856', date: '2025-12-10', amount: 45000, daysOverdue: 35 }
      ]
    },
    {
      id: 'cust-2',
      customerName: 'Luxury Hotels LLC',
      trn: '100445678900003',
      creditLimit: 750000,
      current: 340000,
      bucket31_60: 89000,
      bucket61_90: 56000,
      bucket90Plus: 78000,
      total: 563000,
      lastPaymentDate: '2025-12-28',
      customerGroup: 'Hotel',
      creditHold: false,
      topOverdueInvoices: [
        { invoiceNo: 'INV-2024-723', date: '2025-10-15', amount: 78000, daysOverdue: 86 },
        { invoiceNo: 'INV-2024-798', date: '2025-11-20', amount: 56000, daysOverdue: 50 }
      ]
    },
    {
      id: 'cust-3',
      customerName: 'Metro Catering Services',
      trn: '100556789000003',
      creditLimit: 300000,
      current: 156000,
      bucket31_60: 0,
      bucket61_90: 0,
      bucket90Plus: 0,
      total: 156000,
      lastPaymentDate: '2026-01-07',
      customerGroup: 'Catering',
      creditHold: false
    },
    {
      id: 'cust-4',
      customerName: 'Global Events Inc',
      trn: '100667890100003',
      creditLimit: 200000,
      current: 0,
      bucket31_60: 22800,
      bucket61_90: 33400,
      bucket90Plus: 21000,
      total: 77200,
      lastPaymentDate: '2025-11-15',
      customerGroup: 'Catering',
      creditHold: true,
      topOverdueInvoices: [
        { invoiceNo: 'INV-2024-634', date: '2025-09-20', amount: 21000, daysOverdue: 111 },
        { invoiceNo: 'INV-2024-745', date: '2025-11-05', amount: 33400, daysOverdue: 65 }
      ]
    },
    {
      id: 'cust-5',
      customerName: 'Corporate Food Solutions',
      trn: '100778901200003',
      creditLimit: 400000,
      current: 57900,
      bucket31_60: 0,
      bucket61_90: 0,
      bucket90Plus: 0,
      total: 57900,
      lastPaymentDate: '2026-01-08',
      customerGroup: 'B2B',
      creditHold: false
    }
  ];

  const formatCurrency = (value: number) => {
    if (value === 0) return '-';
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const openCustomerDrawer = (customer: CustomerAgingRow) => {
    setSelectedCustomer(customer);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedCustomer(null);
  };

  const calculateTotals = () => {
    return {
      current: customers.reduce((sum, c) => sum + c.current, 0),
      bucket31_60: customers.reduce((sum, c) => sum + c.bucket31_60, 0),
      bucket61_90: customers.reduce((sum, c) => sum + c.bucket61_90, 0),
      bucket90Plus: customers.reduce((sum, c) => sum + c.bucket90Plus, 0),
      total: customers.reduce((sum, c) => sum + c.total, 0)
    };
  };

  const totals = calculateTotals();

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Sticky Top Bar - Row 0 */}
      <div className="min-h-18 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between bg-white sticky top-0 z-20 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate?.('arap-hub')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-black">Customer Aging</h1>
            <p className="text-xs text-gray-500">AR Aging Analysis • Receivables by Customer</p>
          </div>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          {/* As-of Date */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Calendar className="w-4 h-4 text-gray-600" />
            <input
              type="date"
              value={asOfDate}
              onChange={(e) => setAsOfDate(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            />
          </div>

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
              <option value="Airport">Airport Branch</option>
            </select>
          </div>

          {/* Aging Basis */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Clock className="w-4 h-4 text-gray-600" />
            <select
              value={agingBasis}
              onChange={(e) => setAgingBasis(e.target.value as AgingBasis)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="Invoice Date">By Invoice Date</option>
              <option value="Due Date">By Due Date</option>
            </select>
          </div>

          {/* Export Dropdown */}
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
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Export CSV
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

      {/* KPI Strip - Row 1 */}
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

      {/* Filters Bar - Row 2 */}
      <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Customer Group */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Customer Group</label>
            <select
              value={customerGroup}
              onChange={(e) => setCustomerGroup(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="All">All Groups</option>
              <option value="B2B">B2B</option>
              <option value="Catering">Catering</option>
              <option value="Hotel">Hotel</option>
            </select>
          </div>

          {/* Credit Hold */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Credit Hold</label>
            <select
              value={creditHoldFilter}
              onChange={(e) => setCreditHoldFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="All">All</option>
              <option value="Yes">Credit Hold Only</option>
              <option value="No">Active Only</option>
            </select>
          </div>

          {/* Min Balance */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Min Balance</label>
            <input
              type="number"
              placeholder="0"
              value={minBalance}
              onChange={(e) => setMinBalance(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          {/* Show Zero Balances */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Display</label>
            <label className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-[#F59E0B]">
              <input
                type="checkbox"
                checked={showZeroBalances}
                onChange={(e) => setShowZeroBalances(e.target.checked)}
                className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
              />
              <span className="text-gray-700">Zero balances</span>
            </label>
          </div>

          {/* Search */}
          <div className="lg:col-span-4">
            <label className="block text-xs font-medium text-gray-600 mb-1">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Customer name or TRN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Aging Table - Row 3 */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      TRN
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Credit Limit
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
                    <th className="px-4 py-3 text-right text-xs font-semibold text-blue-700 uppercase tracking-wider">
                      Total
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
                  {customers.map((customer) => (
                    <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="text-sm font-medium text-gray-900">{customer.customerName}</div>
                        <div className="text-xs text-gray-500">{customer.customerGroup}</div>
                        {customer.creditHold && (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded whitespace-nowrap">
                            Credit Hold
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{customer.trn}</td>
                      <td className="px-4 py-3 text-right text-sm text-gray-700">
                        {formatCurrency(customer.creditLimit)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-green-600">
                        {formatCurrency(customer.current)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-yellow-600">
                        {formatCurrency(customer.bucket31_60)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-orange-600">
                        {formatCurrency(customer.bucket61_90)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-red-600">
                        {formatCurrency(customer.bucket90Plus)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-bold text-blue-600">
                        {formatCurrency(customer.total)}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{customer.lastPaymentDate}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openCustomerDrawer(customer)}
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="Statement"
                          >
                            <FileText className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="Follow-up"
                          >
                            <Phone className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

                {/* Table Footer - Totals */}
                <tfoot className="bg-gray-100 border-t-2 border-gray-800">
                  <tr>
                    <td colSpan={3} className="px-4 py-3 text-sm font-bold text-black">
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
                    <td className="px-4 py-3 text-right text-sm font-bold text-blue-600">
                      {formatCurrency(totals.total)}
                    </td>
                    <td colSpan={2}></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Info Footer */}
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>
              Showing {customers.length} customers • As of {asOfDate} • {agingBasis}
            </span>
            <span>Generated on: Jan 9, 2026 14:45 • Posted transactions only</span>
          </div>
        </div>
      </div>

      {/* Customer Detail Drawer */}
      {drawerOpen && selectedCustomer && (
        <div className="fixed inset-y-0 right-0 w-[520px] bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          {/* Drawer Header */}
          <div className="min-h-16 border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between flex-shrink-0 gap-x-4 gap-y-2 py-2">
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-black">{selectedCustomer.customerName}</h3>
              <p className="text-xs text-gray-500 mt-0.5">Customer Aging Summary</p>
            </div>
            <button onClick={closeDrawer} className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* Customer Info */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-3">Customer Info</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-1.5 border-b border-gray-200">
                  <span className="text-sm text-gray-600">TRN</span>
                  <span className="text-sm font-medium text-gray-900">{selectedCustomer.trn}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Group</span>
                  <span className="text-sm text-gray-900">{selectedCustomer.customerGroup}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Credit Limit</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {formatCurrency(selectedCustomer.creditLimit)}
                  </span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-sm text-gray-600">Last Payment</span>
                  <span className="text-sm text-gray-900">{selectedCustomer.lastPaymentDate}</span>
                </div>
              </div>
            </div>

            {/* Aging Breakdown */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wide mb-3">Aging Breakdown</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-800">Current (0-30 days)</span>
                  <span className="text-lg font-bold text-green-600">
                    {formatCurrency(selectedCustomer.current)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-800">31-60 days</span>
                  <span className="text-lg font-bold text-yellow-600">
                    {formatCurrency(selectedCustomer.bucket31_60)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-800">61-90 days</span>
                  <span className="text-lg font-bold text-orange-600">
                    {formatCurrency(selectedCustomer.bucket61_90)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-800">90+ days (Overdue)</span>
                  <span className="text-lg font-bold text-red-600">
                    {formatCurrency(selectedCustomer.bucket90Plus)}
                  </span>
                </div>
                <div className="pt-3 border-t-2 border-blue-300 flex justify-between items-center">
                  <span className="text-sm font-bold text-blue-900">Total Outstanding</span>
                  <span className="text-xl font-bold text-blue-600">{formatCurrency(selectedCustomer.total)}</span>
                </div>
              </div>
            </div>

            {/* Top Overdue Invoices */}
            {selectedCustomer.topOverdueInvoices && selectedCustomer.topOverdueInvoices.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-3">
                  Top Overdue Invoices
                </h4>
                <div className="space-y-2">
                  {selectedCustomer.topOverdueInvoices.map((invoice, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{invoice.invoiceNo}</div>
                        <div className="text-xs text-gray-600 mt-0.5">{invoice.date}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-red-600">{formatCurrency(invoice.amount)}</div>
                        <div className="text-xs text-red-500 mt-0.5">{invoice.daysOverdue} days overdue</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Credit Alert */}
            {selectedCustomer.total > selectedCustomer.creditLimit && (
              <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-red-900 mb-1">Credit Limit Exceeded</h4>
                    <p className="text-xs text-red-700">
                      Outstanding balance ({formatCurrency(selectedCustomer.total)}) exceeds credit limit (
                      {formatCurrency(selectedCustomer.creditLimit)}) by{' '}
                      {formatCurrency(selectedCustomer.total - selectedCustomer.creditLimit)}.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Drawer Actions */}
          <div className="min-h-16 border-t border-gray-200 px-4 sm:px-6 flex items-center justify-between gap-3 flex-shrink-0 max-2xl:flex-wrap gap-x-4 gap-y-2 py-2">
            <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium flex items-center justify-center gap-2 whitespace-nowrap">
              <FileText className="w-4 h-4" />
              Statement
            </button>
            <button className="flex-1 px-4 py-2 bg-[#F59E0B] text-dd-navy rounded-lg hover:bg-[#D97706] transition-colors text-sm font-medium flex items-center justify-center gap-2 whitespace-nowrap">
              <Phone className="w-4 h-4" />
              Follow-up
            </button>
          </div>
        </div>
      )}

      {/* Overlay when drawer is open */}
      {drawerOpen && <div className="fixed inset-0 bg-black/20 z-40" onClick={closeDrawer} />}
    </div>
  );
}
