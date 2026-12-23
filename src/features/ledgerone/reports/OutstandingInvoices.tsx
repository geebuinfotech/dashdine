import { useState } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  Calendar,
  Building2,
  Search,
  ChevronDown,
  Eye,
  Receipt,
  Link as LinkIcon,
  Star,
  Mail,
  AlertTriangle,
  DollarSign,
  Clock,
  CheckSquare,
  Square
} from 'lucide-react';

interface OutstandingInvoicesProps {
  onNavigate?: (screen: string) => void;
}

interface OutstandingInvoice {
  id: string;
  invoiceNo: string;
  date: string;
  dueDate: string;
  customer: string;
  totalAmount: number;
  paidAmount: number;
  outstandingAmount: number;
  agingDays: number;
  status: 'Open' | 'Partial' | 'Overdue';
  paymentTerms: string;
  hasDispute?: boolean;
}

export default function OutstandingInvoices({ onNavigate }: OutstandingInvoicesProps) {
  const [outlet, setOutlet] = useState('All Outlets');
  const [statusFilter, setStatusFilter] = useState('All');
  const [customerFilter, setCustomerFilter] = useState('All');
  const [dueDateStart, setDueDateStart] = useState('');
  const [dueDateEnd, setDueDateEnd] = useState('');
  const [agingBucket, setAgingBucket] = useState('All');
  const [minOutstanding, setMinOutstanding] = useState('');
  const [paymentTerms, setPaymentTerms] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([]);

  // Mock data
  const invoices: OutstandingInvoice[] = [
    {
      id: 'inv-1',
      invoiceNo: 'INV-2024-923',
      date: '2025-12-25',
      dueDate: '2026-01-09',
      customer: 'TechCorp Pvt Ltd',
      totalAmount: 55000,
      paidAmount: 0,
      outstandingAmount: 55000,
      agingDays: 0,
      status: 'Open',
      paymentTerms: 'Net 15'
    },
    {
      id: 'inv-2',
      invoiceNo: 'INV-2024-890',
      date: '2025-12-15',
      dueDate: '2025-12-30',
      customer: 'TechCorp Pvt Ltd',
      totalAmount: 65000,
      paidAmount: 30000,
      outstandingAmount: 35000,
      agingDays: 10,
      status: 'Partial',
      paymentTerms: 'Net 15'
    },
    {
      id: 'inv-3',
      invoiceNo: 'INV-2024-856',
      date: '2025-12-10',
      dueDate: '2025-12-25',
      customer: 'TechCorp Pvt Ltd',
      totalAmount: 45000,
      paidAmount: 45000,
      outstandingAmount: 0,
      agingDays: 0,
      status: 'Open',
      paymentTerms: 'Net 15'
    },
    {
      id: 'inv-4',
      invoiceNo: 'INV-2024-798',
      date: '2025-11-20',
      dueDate: '2025-12-05',
      customer: 'Luxury Hotels LLC',
      totalAmount: 56000,
      paidAmount: 0,
      outstandingAmount: 56000,
      agingDays: 35,
      status: 'Overdue',
      paymentTerms: 'Net 15'
    },
    {
      id: 'inv-5',
      invoiceNo: 'INV-2024-723',
      date: '2025-10-15',
      dueDate: '2025-10-30',
      customer: 'Luxury Hotels LLC',
      totalAmount: 78000,
      paidAmount: 0,
      outstandingAmount: 78000,
      agingDays: 71,
      status: 'Overdue',
      paymentTerms: 'Net 15',
      hasDispute: true
    },
    {
      id: 'inv-6',
      invoiceNo: 'INV-2024-745',
      date: '2025-11-05',
      dueDate: '2025-11-20',
      customer: 'Global Events Inc',
      totalAmount: 33400,
      paidAmount: 0,
      outstandingAmount: 33400,
      agingDays: 50,
      status: 'Overdue',
      paymentTerms: 'Net 15'
    },
    {
      id: 'inv-7',
      invoiceNo: 'INV-2024-878',
      date: '2025-12-20',
      dueDate: '2026-01-04',
      customer: 'Metro Catering',
      totalAmount: 42000,
      paidAmount: 0,
      outstandingAmount: 42000,
      agingDays: 5,
      status: 'Overdue',
      paymentTerms: 'Net 15'
    }
  ];

  const formatCurrency = (value: number) => {
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Open':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded whitespace-nowrap">
            <CheckSquare className="w-3 h-3" />
            Open
          </span>
        );
      case 'Partial':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded whitespace-nowrap">
            <Clock className="w-3 h-3" />
            Partial
          </span>
        );
      case 'Overdue':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded whitespace-nowrap">
            <AlertTriangle className="w-3 h-3" />
            Overdue
          </span>
        );
      default:
        return null;
    }
  };

  const toggleInvoiceSelection = (invoiceId: string) => {
    setSelectedInvoices((prev) =>
      prev.includes(invoiceId) ? prev.filter((id) => id !== invoiceId) : [...prev, invoiceId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedInvoices.length === invoices.length) {
      setSelectedInvoices([]);
    } else {
      setSelectedInvoices(invoices.map((inv) => inv.id));
    }
  };

  // Calculate KPIs
  const openInvoices = invoices.filter((inv) => inv.outstandingAmount > 0);
  const overdueInvoices = invoices.filter((inv) => inv.status === 'Overdue');
  const totalOutstanding = invoices.reduce((sum, inv) => sum + inv.outstandingAmount, 0);
  const totalOverdue = overdueInvoices.reduce((sum, inv) => sum + inv.outstandingAmount, 0);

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
            <h1 className="text-lg font-bold text-black">Outstanding Invoices</h1>
            <p className="text-xs text-gray-500">Open & Partially Paid Invoices • AR Tracking</p>
          </div>
        </div>

        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          {/* Period Filter */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Calendar className="w-4 h-4 text-gray-600" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="All">All Status</option>
              <option value="Open">Open Only</option>
              <option value="Partial">Partial Only</option>
              <option value="Overdue">Overdue Only</option>
            </select>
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
            </select>
          </div>

          {/* Bulk Actions */}
          {selectedInvoices.length > 0 && (
            <div className="relative group">
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors whitespace-nowrap">
                <CheckSquare className="w-4 h-4" />
                <span className="text-sm font-medium">Bulk Actions ({selectedInvoices.length})</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <div className="hidden group-hover:block absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-30">
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                  Send Statements
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                  Mark Dispute
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                  Export Selected
                </button>
              </div>
            </div>
          )}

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
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-4 sm:px-6 py-4 border-b border-gray-200 bg-white">
        <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-start justify-between mb-2">
            <DollarSign className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-xl font-bold mb-1 text-blue-600">{openInvoices.length}</div>
          <div className="text-xs text-gray-600 leading-tight">Open Invoices</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-start justify-between mb-2">
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-xl font-bold mb-1 text-green-600">{formatCurrency(totalOutstanding)}</div>
          <div className="text-xs text-gray-600 leading-tight">Total Outstanding</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-start justify-between mb-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div className="text-xl font-bold mb-1 text-red-600">{overdueInvoices.length}</div>
          <div className="text-xs text-gray-600 leading-tight">Overdue Count</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-start justify-between mb-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
          </div>
          <div className="text-xl font-bold mb-1 text-orange-600">{formatCurrency(totalOverdue)}</div>
          <div className="text-xs text-gray-600 leading-tight">Overdue Amount</div>
        </div>
      </div>

      {/* Filters Bar - Row 2 */}
      <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Customer */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Customer</label>
            <select
              value={customerFilter}
              onChange={(e) => setCustomerFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="All">All Customers</option>
              <option value="TechCorp">TechCorp Pvt Ltd</option>
              <option value="Luxury Hotels">Luxury Hotels LLC</option>
              <option value="Metro Catering">Metro Catering</option>
            </select>
          </div>

          {/* Due Date Range */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Due Date From</label>
            <input
              type="date"
              value={dueDateStart}
              onChange={(e) => setDueDateStart(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Due Date To</label>
            <input
              type="date"
              value={dueDateEnd}
              onChange={(e) => setDueDateEnd(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          {/* Aging Bucket */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Aging Bucket</label>
            <select
              value={agingBucket}
              onChange={(e) => setAgingBucket(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="All">All</option>
              <option value="Current">Current (0-30)</option>
              <option value="31-60">31-60 days</option>
              <option value="61-90">61-90 days</option>
              <option value="90+">90+ days</option>
            </select>
          </div>

          {/* Min Outstanding */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Min Outstanding</label>
            <input
              type="number"
              placeholder="0"
              value={minOutstanding}
              onChange={(e) => setMinOutstanding(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          {/* Search */}
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Invoice no..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#F59E0B]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Outstanding Invoices Table - Row 3 */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="w-10 px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedInvoices.length === invoices.length}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Invoice No
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Due Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Total
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-green-700 uppercase tracking-wider">
                      Paid
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-red-700 uppercase tracking-wider">
                      Outstanding
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Aging Days
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {invoices.map((invoice) => (
                    <tr key={invoice.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedInvoices.includes(invoice.id)}
                          onChange={() => toggleInvoiceSelection(invoice.id)}
                          className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm font-medium text-[#F59E0B] hover:text-[#D97706] cursor-pointer">
                          {invoice.invoiceNo}
                        </div>
                        {invoice.hasDispute && (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded whitespace-nowrap">
                            Dispute
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{invoice.date}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{invoice.dueDate}</td>
                      <td className="px-4 py-3 text-sm text-gray-900">{invoice.customer}</td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-gray-900">
                        {formatCurrency(invoice.totalAmount)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-green-600">
                        {formatCurrency(invoice.paidAmount)}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-bold text-red-600">
                        {formatCurrency(invoice.outstandingAmount)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`whitespace-nowrap inline-block px-2 py-1 text-xs font-bold rounded ${
                            invoice.agingDays === 0
                              ? 'bg-green-100 text-green-700'
                              : invoice.agingDays <= 30
                              ? 'bg-yellow-100 text-yellow-700'
                              : invoice.agingDays <= 60
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {invoice.agingDays}
                        </span>
                      </td>
                      <td className="px-4 py-3">{getStatusBadge(invoice.status)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            className="p-1.5 hover:bg-green-100 rounded transition-colors"
                            title="Receive Payment"
                          >
                            <Receipt className="w-4 h-4 text-green-600" />
                          </button>
                          <button
                            className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                            title="Allocate"
                          >
                            <LinkIcon className="w-4 h-4 text-blue-600" />
                          </button>
                          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="View">
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

                {/* Table Footer */}
                <tfoot className="bg-gray-100 border-t-2 border-gray-800">
                  <tr>
                    <td colSpan={5} className="px-4 py-3 text-sm font-bold text-black">
                      TOTALS
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-gray-900">
                      {formatCurrency(invoices.reduce((sum, inv) => sum + inv.totalAmount, 0))}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-green-600">
                      {formatCurrency(invoices.reduce((sum, inv) => sum + inv.paidAmount, 0))}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-red-600">
                      {formatCurrency(totalOutstanding)}
                    </td>
                    <td colSpan={3}></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Info Footer */}
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>Showing {invoices.length} outstanding invoices • {outlet}</span>
            <span>Generated on: Jan 9, 2026 14:45</span>
          </div>
        </div>
      </div>
    </div>
  );
}
