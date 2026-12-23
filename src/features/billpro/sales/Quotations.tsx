import { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Filter,
  Eye,
  Printer,
  Mail,
  MessageCircle,
  X,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingUp,
  FileCheck,
  Calendar,
  Building2,
  User as UserIcon,
  ChevronRight
} from 'lucide-react';

interface QuotationsProps {
  onNavigate: (screen: string) => void;
}

interface Quotation {
  quoteNo: string;
  version: number;
  date: string;
  customer: string;
  company: string;
  outlet: string;
  quoteType: 'standard' | 'catering' | 'package';
  validUntil: string;
  subtotal: number;
  tax: number;
  total: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';
  approvalStatus: 'pending' | 'approved' | 'not-required';
  convertedTo: string;
  createdBy: string;
  salesperson: string;
}

export default function Quotations({ onNavigate }: QuotationsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedQuote, setSelectedQuote] = useState<Quotation | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [dateRange, setDateRange] = useState('this-month');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  // Mock quotations
  const mockQuotations: Quotation[] = [
    {
      quoteNo: 'QT-2025-0125',
      version: 1,
      date: '2025-01-07',
      customer: 'Mohammed Al-Rahman',
      company: 'Al Reef Corporate Events',
      outlet: 'Main Branch',
      quoteType: 'catering',
      validUntil: '2025-01-21',
      subtotal: 12500.00,
      tax: 625.00,
      total: 13125.00,
      status: 'sent',
      approvalStatus: 'approved',
      convertedTo: '',
      createdBy: 'Admin',
      salesperson: 'Sales Rep 1'
    },
    {
      quoteNo: 'QT-2025-0124',
      version: 2,
      date: '2025-01-06',
      customer: 'Sarah Ahmed',
      company: 'Marina Hotels Group',
      outlet: 'Main Branch',
      quoteType: 'standard',
      validUntil: '2025-01-20',
      subtotal: 8900.00,
      tax: 445.00,
      total: 9345.00,
      status: 'accepted',
      approvalStatus: 'approved',
      convertedTo: 'SO-2025-0102',
      createdBy: 'Admin',
      salesperson: 'Sales Rep 2'
    },
    {
      quoteNo: 'QT-2025-0123',
      version: 1,
      date: '2025-01-05',
      customer: 'Ahmed Hassan',
      company: 'Dubai Catering Co',
      outlet: 'Main Branch',
      quoteType: 'package',
      validUntil: '2025-01-19',
      subtotal: 5600.00,
      tax: 280.00,
      total: 5880.00,
      status: 'draft',
      approvalStatus: 'pending',
      convertedTo: '',
      createdBy: 'Admin',
      salesperson: 'Admin'
    },
    {
      quoteNo: 'QT-2025-0122',
      version: 1,
      date: '2025-01-04',
      customer: 'Fatima Ali',
      company: 'Sharjah Foods LLC',
      outlet: 'Main Branch',
      quoteType: 'standard',
      validUntil: '2025-01-10',
      subtotal: 3200.00,
      tax: 160.00,
      total: 3360.00,
      status: 'expired',
      approvalStatus: 'not-required',
      convertedTo: '',
      createdBy: 'Admin',
      salesperson: 'Sales Rep 1'
    },
    {
      quoteNo: 'QT-2025-0121',
      version: 1,
      date: '2025-01-03',
      customer: 'Khalid Mohammed',
      company: 'Emirates Wholesale',
      outlet: 'Main Branch',
      quoteType: 'catering',
      validUntil: '2025-01-17',
      subtotal: 18500.00,
      tax: 925.00,
      total: 19425.00,
      status: 'rejected',
      approvalStatus: 'approved',
      convertedTo: '',
      createdBy: 'Admin',
      salesperson: 'Sales Rep 2'
    }
  ];

  // Calculate KPIs
  const totalQuotes = mockQuotations.length;
  const draftCount = mockQuotations.filter(q => q.status === 'draft').length;
  const sentCount = mockQuotations.filter(q => q.status === 'sent').length;
  const acceptedCount = mockQuotations.filter(q => q.status === 'accepted').length;
  const expiredCount = mockQuotations.filter(q => q.status === 'expired').length;
  const convertedCount = mockQuotations.filter(q => q.convertedTo !== '').length;

  const getStatusBadge = (status: Quotation['status']) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-700',
      sent: 'bg-blue-100 text-blue-700',
      accepted: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700',
      expired: 'bg-orange-100 text-orange-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  const getApprovalBadge = (status: Quotation['approvalStatus']) => {
    if (status === 'not-required') return null;

    const styles = {
      pending: 'bg-yellow-100 text-yellow-700',
      approved: 'bg-green-100 text-green-700',
      'not-required': ''
    };

    const icons = {
      pending: Clock,
      approved: CheckCircle,
      'not-required': null
    };

    const Icon = icons[status];

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium inline-flex items-center gap-1 ${styles[status]}`}>
        {Icon && <Icon className="w-3 h-3" />}
        {status === 'pending' ? 'Pending Approval' : 'Approved'}
      </span>
    );
  };

  const getTypeBadge = (type: Quotation['quoteType']) => {
    const styles = {
      standard: 'bg-gray-100 text-gray-700',
      catering: 'bg-purple-100 text-purple-700',
      package: 'bg-blue-100 text-blue-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${styles[type]}`}>
        {type.toUpperCase()}
      </span>
    );
  };

  const isExpiringSoon = (validUntil: string) => {
    const daysUntilExpiry = Math.ceil((new Date(validUntil).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 7 && daysUntilExpiry > 0;
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Quotations</h1>
            <p className="text-sm text-gray-500 mt-1">Manage quotes and convert to orders</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search quotes, customer, company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full sm:w-96 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`whitespace-nowrap px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${
                showFilters
                  ? 'bg-[#F59E0B] border-[#F59E0B] text-dd-navy'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <Filter className="w-4 h-4 inline mr-2" />
              Filters
            </button>
            <button
              onClick={() => onNavigate('new-quotation')}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Quotation
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Export">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
        <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Total Quotes</div>
                <div className="text-lg font-bold text-black">{totalQuotes}</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Draft</div>
                <div className="text-lg font-bold text-black">{draftCount}</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Sent</div>
                <div className="text-lg font-bold text-black">{sentCount}</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Accepted</div>
                <div className="text-lg font-bold text-black">{acceptedCount}</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Expired</div>
                <div className="text-lg font-bold text-black">{expiredCount}</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Converted</div>
                <div className="text-lg font-bold text-black">{convertedCount}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      {showFilters && (
        <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            <div className="xl:col-span-9">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-xs font-semibold text-gray-700 uppercase mb-3">Filters</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Date Range</label>
                    <select
                      value={dateRange}
                      onChange={(e) => setDateRange(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="today">Today</option>
                      <option value="this-week">This Week</option>
                      <option value="this-month">This Month</option>
                      <option value="last-month">Last Month</option>
                      <option value="custom">Custom Range</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Status</label>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="all">All Status</option>
                      <option value="draft">Draft</option>
                      <option value="sent">Sent</option>
                      <option value="accepted">Accepted</option>
                      <option value="rejected">Rejected</option>
                      <option value="expired">Expired</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Quote Type</label>
                    <select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="all">All Types</option>
                      <option value="standard">Standard</option>
                      <option value="catering">Catering</option>
                      <option value="package">Package</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Salesperson</label>
                    <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                      <option value="all">All</option>
                      <option value="sales1">Sales Rep 1</option>
                      <option value="sales2">Sales Rep 2</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="xl:col-span-3">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-xs font-semibold text-gray-700 uppercase mb-3">Quick Filters</h3>
                <div className="flex flex-wrap gap-2">
                  <button className="px-3 py-1.5 bg-gray-100 hover:bg-[#F59E0B] hover:text-white text-xs rounded-full transition-colors whitespace-nowrap">
                    Needs Approval
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 hover:bg-[#F59E0B] hover:text-white text-xs rounded-full transition-colors whitespace-nowrap">
                    High Value
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 hover:bg-[#F59E0B] hover:text-white text-xs rounded-full transition-colors whitespace-nowrap">
                    Expiring Soon
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 hover:bg-[#F59E0B] hover:text-white text-xs rounded-full transition-colors whitespace-nowrap">
                    Has Deposit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full min-w-[900px]">
          <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
            <tr>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">
                Quote No
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                Date
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">
                Customer / Company
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">
                Type
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                Valid Until
              </th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">
                Total
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">
                Status
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">
                Converted To
              </th>
              <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {mockQuotations.map((quote) => (
              <tr
                key={quote.quoteNo}
                onClick={() => setSelectedQuote(quote)}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-black">{quote.quoteNo}</span>
                    {quote.version > 1 && (
                      <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-medium rounded whitespace-nowrap">
                        v{quote.version}
                      </span>
                    )}
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{quote.date}</span>
                </td>
                <td className="p-3">
                  <div>
                    <div className="text-xs font-medium text-black">{quote.customer}</div>
                    <div className="text-xs text-gray-500">{quote.company}</div>
                  </div>
                </td>
                <td className="p-3">
                  {getTypeBadge(quote.quoteType)}
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    <span className={`text-xs ${isExpiringSoon(quote.validUntil) ? 'text-orange-600 font-medium' : 'text-gray-600'}`}>
                      {quote.validUntil}
                    </span>
                    {isExpiringSoon(quote.validUntil) && (
                      <AlertTriangle className="w-3 h-3 text-orange-600" />
                    )}
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-xs font-medium text-[#F59E0B] text-right block">
                    ₹{quote.total.toFixed(2)}
                  </span>
                </td>
                <td className="p-3">
                  <div className="space-y-1">
                    {getStatusBadge(quote.status)}
                    {getApprovalBadge(quote.approvalStatus)}
                  </div>
                </td>
                <td className="p-3">
                  {quote.convertedTo ? (
                    <div className="flex items-center gap-1 text-xs text-green-700">
                      <FileCheck className="w-3 h-3" />
                      {quote.convertedTo}
                    </div>
                  ) : (
                    <span className="text-xs text-gray-400">-</span>
                  )}
                </td>
                <td className="p-3">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('new-quotation');
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="View/Edit"
                    >
                      <Eye className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Print', quote.quoteNo);
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="Print"
                    >
                      <Printer className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Email', quote.quoteNo);
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="Email"
                    >
                      <Mail className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Right Drawer */}
      {selectedQuote && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <h3 className="text-lg font-semibold text-black min-w-0">Quote Details</h3>
            <button
              onClick={() => setSelectedQuote(null)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Quote Summary */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-black">{selectedQuote.quoteNo}</div>
                {getTypeBadge(selectedQuote.quoteType)}
              </div>
              <div className="text-xs text-gray-500 mb-3">{selectedQuote.date}</div>
              <div className="text-xl sm:text-2xl font-bold text-[#F59E0B] mb-2">
                ₹{selectedQuote.total.toFixed(2)}
              </div>
              <div className="flex items-center gap-2">
                {getStatusBadge(selectedQuote.status)}
                {getApprovalBadge(selectedQuote.approvalStatus)}
              </div>
            </div>

            {/* Customer Info */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Customer</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Name</span>
                  <span className="font-medium text-black">{selectedQuote.customer}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Company</span>
                  <span className="font-medium text-black">{selectedQuote.company}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Salesperson</span>
                  <span className="font-medium text-black">{selectedQuote.salesperson}</span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Timeline</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-black">Quote Created</div>
                    <div className="text-xs text-gray-500">{selectedQuote.date}</div>
                  </div>
                </div>
                {selectedQuote.status !== 'draft' && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-black">Sent to Customer</div>
                      <div className="text-xs text-gray-500">{selectedQuote.date}</div>
                    </div>
                  </div>
                )}
                {selectedQuote.status === 'accepted' && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-black">Quote Accepted</div>
                      <div className="text-xs text-gray-500">{selectedQuote.date}</div>
                    </div>
                  </div>
                )}
                {selectedQuote.convertedTo && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-black">Converted to {selectedQuote.convertedTo}</div>
                      <div className="text-xs text-gray-500">{selectedQuote.date}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <button
                onClick={() => onNavigate('new-quotation')}
                className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors"
              >
                Edit Quote
              </button>
              {selectedQuote.status === 'accepted' && !selectedQuote.convertedTo && (
                <div className="space-y-2">
                  <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                    Convert to Sales Order
                  </button>
                  <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                    Convert to Invoice
                  </button>
                </div>
              )}
              <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                Create Revision
              </button>
              <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                Duplicate Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}