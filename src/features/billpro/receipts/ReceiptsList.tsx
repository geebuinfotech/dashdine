import { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Filter,
  Eye,
  Printer,
  X,
  CheckCircle,
  Clock,
  AlertTriangle,
  FileText,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  Building2,
  CreditCard,
  Wallet as WalletIcon
} from 'lucide-react';

interface ReceiptsListProps {
  onNavigate: (screen: string) => void;
}

interface Receipt {
  receiptNo: string;
  date: string;
  outlet: string;
  customer: string;
  paymentMode: string;
  amount: number;
  allocated: number;
  unallocated: number;
  reference: string;
  status: 'draft' | 'posted' | 'cheque-pending' | 'cleared' | 'cancelled';
  settlementStatus: 'pending' | 'matched' | 'reconciled';
  createdBy: string;
  hasAttachment: boolean;
}

export default function ReceiptsList({ onNavigate }: ReceiptsListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReceipt, setSelectedReceipt] = useState<Receipt | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [dateRange, setDateRange] = useState('today');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentModeFilter, setPaymentModeFilter] = useState('all');
  const [allocationFilter, setAllocationFilter] = useState('all');

  // Mock receipts data
  const mockReceipts: Receipt[] = [
    {
      receiptNo: 'RCP-2025-0125',
      date: '2025-01-07',
      outlet: 'Main Branch',
      customer: 'Al Reef Restaurant',
      paymentMode: 'Bank Transfer',
      amount: 3250.50,
      allocated: 3250.50,
      unallocated: 0,
      reference: 'BNK-TXN-789456',
      status: 'posted',
      settlementStatus: 'reconciled',
      createdBy: 'Admin',
      hasAttachment: true
    },
    {
      receiptNo: 'RCP-2025-0124',
      date: '2025-01-07',
      outlet: 'Main Branch',
      customer: 'Marina Food Supply',
      paymentMode: 'Cheque',
      amount: 1500.00,
      allocated: 1500.00,
      unallocated: 0,
      reference: 'CHQ-123456',
      status: 'cheque-pending',
      settlementStatus: 'pending',
      createdBy: 'Admin',
      hasAttachment: true
    },
    {
      receiptNo: 'RCP-2025-0123',
      date: '2025-01-06',
      outlet: 'Main Branch',
      customer: 'Walk-in Customer',
      paymentMode: 'Cash',
      amount: 385.50,
      allocated: 385.50,
      unallocated: 0,
      reference: 'CASH-001',
      status: 'posted',
      settlementStatus: 'matched',
      createdBy: 'Cashier',
      hasAttachment: false
    },
    {
      receiptNo: 'RCP-2025-0122',
      date: '2025-01-06',
      outlet: 'Main Branch',
      customer: 'Dubai Catering Co',
      paymentMode: 'Card',
      amount: 5680.75,
      allocated: 4500.00,
      unallocated: 1180.75,
      reference: 'CARD-AUTH-456789',
      status: 'posted',
      settlementStatus: 'pending',
      createdBy: 'Admin',
      hasAttachment: false
    },
    {
      receiptNo: 'RCP-2025-0121',
      date: '2025-01-05',
      outlet: 'Main Branch',
      customer: 'Sharjah Foods LLC',
      paymentMode: 'Bank Transfer',
      amount: 2400.00,
      allocated: 0,
      unallocated: 2400.00,
      reference: 'BNK-TXN-123789',
      status: 'draft',
      settlementStatus: 'pending',
      createdBy: 'Admin',
      hasAttachment: true
    }
  ];

  // Calculate KPIs
  const totalReceived = mockReceipts
    .filter(r => r.status !== 'draft' && r.status !== 'cancelled')
    .reduce((sum, r) => sum + r.amount, 0);
  
  const unallocatedTotal = mockReceipts.reduce((sum, r) => sum + r.unallocated, 0);
  const draftCount = mockReceipts.filter(r => r.status === 'draft').length;
  const postedCount = mockReceipts.filter(r => r.status === 'posted').length;
  const chequePendingCount = mockReceipts.filter(r => r.status === 'cheque-pending').length;
  const reconciledCount = mockReceipts.filter(r => r.settlementStatus === 'reconciled').length;

  const getStatusBadge = (status: Receipt['status']) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-700',
      posted: 'bg-green-100 text-green-700',
      'cheque-pending': 'bg-yellow-100 text-yellow-700',
      cleared: 'bg-blue-100 text-blue-700',
      cancelled: 'bg-red-100 text-red-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.toUpperCase().replace(/-/g, ' ')}
      </span>
    );
  };

  const getSettlementBadge = (status: Receipt['settlementStatus']) => {
    const styles = {
      pending: 'bg-gray-100 text-gray-600',
      matched: 'bg-blue-100 text-blue-700',
      reconciled: 'bg-green-100 text-green-700'
    };

    const icons = {
      pending: Clock,
      matched: CheckCircle,
      reconciled: CheckCircle
    };

    const Icon = icons[status];

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium inline-flex items-center gap-1 ${styles[status]}`}>
        <Icon className="w-3 h-3" />
        {status.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Receipts</h1>
            <p className="text-sm text-gray-500 mt-1">Manage customer payments and allocations</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts, customer, invoice..."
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
              onClick={() => onNavigate('new-receipt')}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Receipt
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
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Total Received</div>
                <div className="text-lg font-bold text-black">₹{totalReceived.toFixed(2)}</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Unallocated</div>
                <div className="text-lg font-bold text-orange-600">₹{unallocatedTotal.toFixed(2)}</div>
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
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Posted</div>
                <div className="text-lg font-bold text-black">{postedCount}</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Cheque Pending</div>
                <div className="text-lg font-bold text-black">{chequePendingCount}</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Reconciled</div>
                <div className="text-lg font-bold text-black">{reconciledCount}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Bar (collapsible) */}
      {showFilters && (
        <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* Main Filters */}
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
                      <option value="yesterday">Yesterday</option>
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
                      <option value="posted">Posted</option>
                      <option value="cheque-pending">Cheque Pending</option>
                      <option value="cleared">Cleared</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Payment Mode</label>
                    <select
                      value={paymentModeFilter}
                      onChange={(e) => setPaymentModeFilter(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="all">All Modes</option>
                      <option value="cash">Cash</option>
                      <option value="card">Card</option>
                      <option value="bank-transfer">Bank Transfer</option>
                      <option value="cheque">Cheque</option>
                      <option value="wallet">Wallet</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Allocation Status</label>
                    <select
                      value={allocationFilter}
                      onChange={(e) => setAllocationFilter(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="all">All</option>
                      <option value="unallocated">Unallocated</option>
                      <option value="partially">Partially Allocated</option>
                      <option value="fully">Fully Allocated</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Toggles */}
            <div className="xl:col-span-3">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-xs font-semibold text-gray-700 uppercase mb-3">Quick Filters</h3>
                <div className="flex flex-wrap gap-2">
                  <button className="px-3 py-1.5 bg-gray-100 hover:bg-[#F59E0B] hover:text-white text-xs rounded-full transition-colors whitespace-nowrap">
                    High Value
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 hover:bg-[#F59E0B] hover:text-white text-xs rounded-full transition-colors whitespace-nowrap">
                    Unallocated Only
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 hover:bg-[#F59E0B] hover:text-white text-xs rounded-full transition-colors whitespace-nowrap">
                    Bank Transfer
                  </button>
                  <button className="px-3 py-1.5 bg-gray-100 hover:bg-[#F59E0B] hover:text-white text-xs rounded-full transition-colors whitespace-nowrap">
                    Has Attachment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full min-w-[1100px]">
          <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
            <tr>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">
                Receipt No
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                Date
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">
                Outlet
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">
                Customer
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">
                Payment Mode
              </th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                Amount
              </th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                Allocated
              </th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                Unallocated
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">
                Status
              </th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">
                Settlement
              </th>
              <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {mockReceipts.map((receipt) => (
              <tr
                key={receipt.receiptNo}
                onClick={() => setSelectedReceipt(receipt)}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-black">{receipt.receiptNo}</span>
                    {receipt.hasAttachment && (
                      <FileText className="w-3 h-3 text-gray-400" />
                    )}
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-xs text-gray-600">{receipt.date}</span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-600">{receipt.outlet}</span>
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-xs text-black">{receipt.customer}</span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1.5">
                    {receipt.paymentMode === 'Card' && <CreditCard className="w-3 h-3 text-gray-400" />}
                    {receipt.paymentMode === 'Cash' && <DollarSign className="w-3 h-3 text-gray-400" />}
                    {(receipt.paymentMode === 'Bank Transfer' || receipt.paymentMode === 'Cheque') && <Building2 className="w-3 h-3 text-gray-400" />}
                    {receipt.paymentMode === 'Wallet' && <WalletIcon className="w-3 h-3 text-gray-400" />}
                    <span className="text-xs text-gray-600">{receipt.paymentMode}</span>
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-xs font-medium text-black text-right block">
                    ₹{receipt.amount.toFixed(2)}
                  </span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-green-600 text-right block">
                    ₹{receipt.allocated.toFixed(2)}
                  </span>
                </td>
                <td className="p-3">
                  <span className={`text-xs text-right block ${
                    receipt.unallocated > 0 ? 'text-orange-600 font-medium' : 'text-gray-400'
                  }`}>
                    ₹{receipt.unallocated.toFixed(2)}
                  </span>
                </td>
                <td className="p-3">
                  {getStatusBadge(receipt.status)}
                </td>
                <td className="p-3">
                  {getSettlementBadge(receipt.settlementStatus)}
                </td>
                <td className="p-3">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedReceipt(receipt);
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="View"
                    >
                      <Eye className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Print', receipt.receiptNo);
                      }}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="Print"
                    >
                      <Printer className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Right Drawer - Receipt Details */}
      {selectedReceipt && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <h3 className="text-lg font-semibold text-black min-w-0">Receipt Details</h3>
            <button
              onClick={() => setSelectedReceipt(null)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Receipt Summary */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="text-sm font-medium text-black mb-1">{selectedReceipt.receiptNo}</div>
              <div className="text-xs text-gray-500 mb-3">{selectedReceipt.date}</div>
              <div className="text-xl sm:text-2xl font-bold text-[#F59E0B] mb-2">
                ₹{selectedReceipt.amount.toFixed(2)}
              </div>
              <div className="flex items-center gap-2">
                {getStatusBadge(selectedReceipt.status)}
                {getSettlementBadge(selectedReceipt.settlementStatus)}
              </div>
            </div>

            {/* Customer & Payment Info */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Details</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Customer</span>
                  <span className="font-medium text-black">{selectedReceipt.customer}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Payment Mode</span>
                  <span className="font-medium text-black">{selectedReceipt.paymentMode}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Reference</span>
                  <span className="font-medium text-black">{selectedReceipt.reference}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Outlet</span>
                  <span className="font-medium text-black">{selectedReceipt.outlet}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Created By</span>
                  <span className="font-medium text-black">{selectedReceipt.createdBy}</span>
                </div>
              </div>
            </div>

            {/* Allocation Summary */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-black mb-3">Allocation</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Allocated</span>
                  <span className="font-medium text-green-600">₹{selectedReceipt.allocated.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Unallocated</span>
                  <span className={`font-medium ${selectedReceipt.unallocated > 0 ? 'text-orange-600' : 'text-gray-400'}`}>
                    ₹{selectedReceipt.unallocated.toFixed(2)}
                  </span>
                </div>
              </div>

              {selectedReceipt.allocated > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="text-xs font-medium text-gray-700 mb-2">Allocated to Invoices:</div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">INV-2025-0540</span>
                      <span className="text-black">₹450.00</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">INV-2025-0538</span>
                      <span className="text-black">₹320.50</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors">
                Edit Receipt
              </button>
              <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                Print Receipt
              </button>
              {selectedReceipt.unallocated > 0 && (
                <button className="w-full px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors">
                  Allocate to Invoices
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
