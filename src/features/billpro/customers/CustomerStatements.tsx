import { useState, useRef } from 'react';
import {
  Search,
  Download,
  Mail,
  MessageCircle,
  CreditCard,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Users,
  Filter,
  X,
  Eye,
  Printer,
  FileText,
  Lock,
  Calendar,
  Clock,
  Building2,
  Phone,
  Bookmark
} from 'lucide-react';
import AllocationDrawer from '../receipts/AllocationDrawer';
import CollectionsDrawer from '../receipts/CollectionsDrawer';

interface CustomerStatementsProps {
  onNavigate: (screen: string) => void;
}

interface LedgerEntry {
  id: string;
  date: string;
  docType: 'invoice' | 'receipt' | 'credit-note' | 'return' | 'opening-dr' | 'opening-cr';
  docNo: string;
  reference: string;
  description: string;
  debit: number;
  credit: number;
  allocated: number;
  balance: number;
  dueDate?: string;
  daysOverdue?: number;
  allocationStatus: 'unallocated' | 'partial' | 'allocated';
}

interface Customer {
  id: string;
  name: string;
  company: string;
  outstanding: number;
  creditBalance: number;
  overdueAmount: number;
  unallocatedReceipts: number;
  creditLimit: number;
  paymentTerms: string;
  creditHold: boolean;
}

export default function CustomerStatements({ onNavigate }: CustomerStatementsProps) {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showCustomerSearch, setShowCustomerSearch] = useState(false);
  const [dateFrom, setDateFrom] = useState('2024-01-01');
  const [dateTo, setDateTo] = useState('2025-01-31');
  const [selectedEntry, setSelectedEntry] = useState<LedgerEntry | null>(null);
  const [showAllocationDrawer, setShowAllocationDrawer] = useState(false);
  const [showCollectionsDrawer, setShowCollectionsDrawer] = useState(false);
  const [agingView, setAgingView] = useState<'amount' | 'count'>('amount');
  const [selectedAgingBucket, setSelectedAgingBucket] = useState<string | null>(null);
  const [docTypeFilters, setDocTypeFilters] = useState<string[]>(['invoice', 'receipt', 'credit-note']);
  const [showRunningBalance, setShowRunningBalance] = useState(true);
  const [ledgerSearchQuery, setLedgerSearchQuery] = useState('');

  const customerSearchRef = useRef<HTMLInputElement>(null);

  // Mock customer
  const mockCustomer: Customer = {
    id: 'CUST-00125',
    name: 'Mohammed Al-Rahman',
    company: 'Al Reef Corporate Events',
    outstanding: 12500.50,
    creditBalance: 0,
    overdueAmount: 3200.00,
    unallocatedReceipts: 1500.00,
    creditLimit: 50000.00,
    paymentTerms: 'Net 30',
    creditHold: false
  };

  // Mock ledger entries
  const mockLedgerEntries: LedgerEntry[] = [
    {
      id: '1',
      date: '2024-12-01',
      docType: 'opening-dr',
      docNo: 'OPN-DR-001',
      reference: 'Opening Balance',
      description: 'Opening receivable balance',
      debit: 5000.00,
      credit: 0,
      allocated: 0,
      balance: 5000.00,
      allocationStatus: 'unallocated'
    },
    {
      id: '2',
      date: '2024-12-15',
      docType: 'invoice',
      docNo: 'INV-2024-0542',
      reference: 'SO-2024-0234',
      description: 'Corporate catering event',
      debit: 8500.00,
      credit: 0,
      allocated: 0,
      balance: 13500.00,
      dueDate: '2025-01-14',
      daysOverdue: 7,
      allocationStatus: 'unallocated'
    },
    {
      id: '3',
      date: '2024-12-20',
      docType: 'receipt',
      docNo: 'RCP-2024-0125',
      reference: 'Bank Transfer',
      description: 'Payment received',
      debit: 0,
      credit: 5000.00,
      allocated: 5000.00,
      balance: 8500.00,
      allocationStatus: 'allocated'
    },
    {
      id: '4',
      date: '2024-12-28',
      docType: 'invoice',
      docNo: 'INV-2024-0538',
      reference: 'Standalone',
      description: 'Food supplies order',
      debit: 4200.50,
      credit: 0,
      allocated: 200.50,
      balance: 12700.50,
      dueDate: '2025-01-27',
      daysOverdue: 0,
      allocationStatus: 'partial'
    },
    {
      id: '5',
      date: '2025-01-05',
      docType: 'receipt',
      docNo: 'RCP-2025-0008',
      reference: 'Card Payment',
      description: 'Partial payment',
      debit: 0,
      credit: 200.00,
      allocated: 200.00,
      balance: 12500.50,
      allocationStatus: 'allocated'
    }
  ];

  // Calculate aging
  const aging = {
    current: 8500.50,
    days30: 2800.00,
    days60: 1200.00,
    days90: 0
  };

  const agingCount = {
    current: 2,
    days30: 1,
    days60: 1,
    days90: 0
  };

  const avgDaysToPay = 42; // Mock calculation

  const handleToggleDocTypeFilter = (docType: string) => {
    setDocTypeFilters(prev =>
      prev.includes(docType) ? prev.filter(d => d !== docType) : [...prev, docType]
    );
  };

  const getDocTypeBadge = (docType: LedgerEntry['docType']) => {
    const styles = {
      'invoice': 'bg-blue-100 text-blue-700',
      'receipt': 'bg-green-100 text-green-700',
      'credit-note': 'bg-orange-100 text-orange-700',
      'return': 'bg-purple-100 text-purple-700',
      'opening-dr': 'bg-gray-100 text-gray-700',
      'opening-cr': 'bg-gray-100 text-gray-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${styles[docType]}`}>
        {docType.toUpperCase().replace('-', ' ')}
      </span>
    );
  };

  const getAllocationBadge = (status: LedgerEntry['allocationStatus']) => {
    const styles = {
      'unallocated': 'bg-red-100 text-red-700',
      'partial': 'bg-yellow-100 text-yellow-700',
      'allocated': 'bg-green-100 text-green-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  const filteredLedger = mockLedgerEntries.filter(entry => {
    if (!docTypeFilters.includes(entry.docType)) return false;
    if (ledgerSearchQuery && !entry.docNo.toLowerCase().includes(ledgerSearchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Top Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Customer Statement</h1>
            <p className="text-sm text-gray-500 mt-1">Ledger-style AR aging & collections</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="flex items-center gap-2 max-2xl:flex-wrap">
              <label className="text-xs text-gray-600">From</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
              <label className="text-xs text-gray-600">To</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            {selectedCustomer ? (
              <button
                onClick={() => setShowCustomerSearch(true)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <Building2 className="w-4 h-4" />
                {selectedCustomer.name}
              </button>
            ) : (
              <button
                onClick={() => setShowCustomerSearch(true)}
                className="px-4 py-2 bg-white border border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-[#F59E0B]/50 transition-colors whitespace-nowrap"
              >
                Select Customer
              </button>
            )}

            <button
              onClick={() => setShowCollectionsDrawer(true)}
              disabled={!selectedCustomer}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCustomer
                  ? 'bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              Receive Payment
            </button>

            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Export PDF">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Send Email">
              <Mail className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Send WhatsApp">
              <MessageCircle className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Saved Views">
              <Bookmark className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {selectedCustomer ? (
        <>
          {/* Snapshot Strip */}
          <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
            <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign className="w-5 h-5 text-[#F59E0B]" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-[#F59E0B]">₹{selectedCustomer.outstanding.toLocaleString()}</div>
                <div className="text-xs text-gray-500 mt-1">Outstanding (Dr)</div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-green-600">₹{selectedCustomer.creditBalance.toLocaleString()}</div>
                <div className="text-xs text-gray-500 mt-1">Credit Balance (Cr)</div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-red-600">₹{selectedCustomer.overdueAmount.toLocaleString()}</div>
                <div className="text-xs text-gray-500 mt-1">Overdue Amount</div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-blue-600">₹{selectedCustomer.unallocatedReceipts.toLocaleString()}</div>
                <div className="text-xs text-gray-500 mt-1">Unallocated Receipts</div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <Clock className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-purple-600">{avgDaysToPay}</div>
                <div className="text-xs text-gray-500 mt-1">Avg Days to Pay</div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-5 h-5 text-gray-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-black">
                  {((selectedCustomer.outstanding / selectedCustomer.creditLimit) * 100).toFixed(0)}%
                </div>
                <div className="text-xs text-gray-500 mt-1">Credit Limit Used</div>
              </div>
            </div>
          </div>

          {/* Aging + Controls/Collections */}
          <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
              {/* Aging Breakdown */}
              <div className="xl:col-span-8">
                <div className="bg-white border border-gray-200 rounded-lg p-4 h-full">
                  <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                    <h3 className="text-sm font-semibold text-black">Aging Breakdown</h3>
                    <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 rounded-lg p-1 max-2xl:flex-wrap">
                      <button
                        onClick={() => setAgingView('amount')}
                        className={`whitespace-nowrap px-3 py-1 text-xs font-medium rounded transition-colors ${
                          agingView === 'amount' ? 'bg-[#F59E0B] text-dd-navy' : 'text-gray-600 hover:text-black'
                        }`}
                      >
                        Amount
                      </button>
                      <button
                        onClick={() => setAgingView('count')}
                        className={`whitespace-nowrap px-3 py-1 text-xs font-medium rounded transition-colors ${
                          agingView === 'count' ? 'bg-[#F59E0B] text-dd-navy' : 'text-gray-600 hover:text-black'
                        }`}
                      >
                        Count
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {[
                      { label: '0-30 days', key: 'current', color: 'green' },
                      { label: '31-60 days', key: 'days30', color: 'yellow' },
                      { label: '61-90 days', key: 'days60', color: 'orange' },
                      { label: '90+ days', key: 'days90', color: 'red' }
                    ].map((bucket) => {
                      const value = agingView === 'amount' ? aging[bucket.key as keyof typeof aging] : agingCount[bucket.key as keyof typeof agingCount];
                      const isSelected = selectedAgingBucket === bucket.key;

                      return (
                        <button
                          key={bucket.key}
                          onClick={() => setSelectedAgingBucket(isSelected ? null : bucket.key)}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            isSelected
                              ? 'border-[#F59E0B] bg-[#F59E0B]/5'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-xs text-gray-500 mb-1">{bucket.label}</div>
                          <div className={`text-xl sm:text-2xl font-bold ${
                            bucket.color === 'green' ? 'text-green-600' :
                            bucket.color === 'yellow' ? 'text-yellow-600' :
                            bucket.color === 'orange' ? 'text-orange-600' :
                            'text-red-600'
                          }`}>
                            {agingView === 'amount' ? `₹${value.toLocaleString()}` : value}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {selectedAgingBucket && (
                    <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded text-xs text-blue-700">
                      Ledger filtered to show {selectedAgingBucket} invoices
                    </div>
                  )}
                </div>
              </div>

              {/* Collections Card */}
              <div className="xl:col-span-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4 h-full">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-black">Collections</h3>
                    {selectedCustomer.overdueAmount > 0 && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full whitespace-nowrap">
                        ₹{selectedCustomer.overdueAmount.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-600">Next Follow-up</span>
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      </div>
                      <div className="text-sm font-medium text-black">Jan 09, 2025 • 10:00 AM</div>
                      <div className="text-xs text-gray-500 mt-0.5">WhatsApp • Sarah Ahmed</div>
                    </div>

                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="text-xs text-green-700 mb-1 font-medium">Promise to Pay</div>
                      <div className="text-sm font-medium text-green-800">Jan 10, 2025</div>
                      <div className="text-xs text-green-700 mt-0.5">₹8,500.00</div>
                    </div>

                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="text-xs text-gray-600 mb-1">Last Contact</div>
                      <div className="text-sm font-medium text-black">2 days ago</div>
                      <div className="text-xs text-gray-500">Call • Mohammed Ali</div>
                    </div>

                    <button
                      onClick={() => setShowCollectionsDrawer(true)}
                      className="w-full px-3 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-xs font-medium rounded-lg transition-colors"
                    >
                      Log Activity
                    </button>

                    <button
                      onClick={() => setShowCollectionsDrawer(true)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors"
                    >
                      View Full Log
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ledger Filters */}
          <div className="border-b border-gray-200 px-4 sm:px-6 py-3 bg-gray-50">
            <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-600 font-medium">Doc Type:</span>
                {[
                  { id: 'invoice', label: 'Invoice' },
                  { id: 'receipt', label: 'Receipt' },
                  { id: 'credit-note', label: 'Credit Note' },
                  { id: 'return', label: 'Return' },
                  { id: 'opening-dr', label: 'Opening Dr' },
                  { id: 'opening-cr', label: 'Opening Cr' }
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => handleToggleDocTypeFilter(type.id)}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      docTypeFilters.includes(type.id)
                        ? 'bg-[#F59E0B] text-dd-navy'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showRunningBalance}
                    onChange={(e) => setShowRunningBalance(e.target.checked)}
                    className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                  />
                  Show running balance
                </label>

                <div className="relative max-sm:w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search ledger..."
                    value={ledgerSearchQuery}
                    onChange={(e) => setLedgerSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full sm:w-64 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Ledger Table */}
          <div className="flex-1 overflow-auto">
            <table className="w-full min-w-[1200px]">
              <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
                <tr>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Date</th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Doc Type</th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Doc No</th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Reference</th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Description</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Debit (Dr)</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Credit (Cr)</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Allocated</th>
                  {showRunningBalance && (
                    <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Balance</th>
                  )}
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Due Date</th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Status</th>
                  <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLedger.map((entry) => (
                  <tr
                    key={entry.id}
                    onClick={() => setSelectedEntry(entry)}
                    className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <td className="p-3">
                      <span className="text-xs text-gray-600">{entry.date}</span>
                    </td>
                    <td className="p-3">{getDocTypeBadge(entry.docType)}</td>
                    <td className="p-3">
                      <span className="text-xs font-medium text-black">{entry.docNo}</span>
                    </td>
                    <td className="p-3">
                      <span className="text-xs text-gray-600">{entry.reference}</span>
                    </td>
                    <td className="p-3">
                      <span className="text-xs text-gray-600">{entry.description}</span>
                    </td>
                    <td className="p-3">
                      {entry.debit > 0 && (
                        <span className="text-xs font-medium text-[#F59E0B] text-right block">
                          ₹{entry.debit.toFixed(2)}
                        </span>
                      )}
                    </td>
                    <td className="p-3">
                      {entry.credit > 0 && (
                        <span className="text-xs font-medium text-green-600 text-right block">
                          ₹{entry.credit.toFixed(2)}
                        </span>
                      )}
                    </td>
                    <td className="p-3">
                      {entry.allocated > 0 && (
                        <span className="text-xs text-gray-600 text-right block">
                          ₹{entry.allocated.toFixed(2)}
                        </span>
                      )}
                    </td>
                    {showRunningBalance && (
                      <td className="p-3">
                        <span className="text-xs font-medium text-black text-right block">
                          ₹{entry.balance.toFixed(2)}
                        </span>
                      </td>
                    )}
                    <td className="p-3">
                      {entry.dueDate && (
                        <div>
                          <div className="text-xs text-gray-600">{entry.dueDate}</div>
                          {entry.daysOverdue && entry.daysOverdue > 0 && (
                            <div className="text-xs text-red-600 font-medium">{entry.daysOverdue}d overdue</div>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="p-3">{getAllocationBadge(entry.allocationStatus)}</td>
                    <td className="p-3">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEntry(entry);
                          }}
                          className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                          title="View"
                        >
                          <Eye className="w-3.5 h-3.5 text-gray-600" />
                        </button>
                        {(entry.docType === 'invoice' || entry.docType === 'receipt') && entry.allocationStatus !== 'allocated' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowAllocationDrawer(true);
                            }}
                            className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                            title="Allocate"
                          >
                            <CreditCard className="w-3.5 h-3.5 text-gray-600" />
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log('Print', entry.docNo);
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
        </>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <div className="text-lg font-medium text-gray-600 mb-2">Select a customer to view statement</div>
            <button
              onClick={() => setShowCustomerSearch(true)}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
            >
              Select Customer
            </button>
          </div>
        </div>
      )}

      {/* Customer Search Modal */}
      {showCustomerSearch && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-gray-200 w-full max-w-2xl shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
              <h3 className="text-lg font-semibold text-black min-w-0">Select Customer</h3>
              <button onClick={() => setShowCustomerSearch(false)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  ref={customerSearchRef}
                  type="text"
                  placeholder="Search by name, company, code..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                <button
                  onClick={() => {
                    setSelectedCustomer(mockCustomer);
                    setShowCustomerSearch(false);
                  }}
                  className="w-full p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left border border-gray-200 hover:border-[#F59E0B]/50"
                >
                  <div className="text-sm font-medium text-black mb-0.5">{mockCustomer.name}</div>
                  <div className="text-xs text-gray-500">{mockCustomer.company}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-gray-500">Outstanding: ₹{mockCustomer.outstanding.toLocaleString()}</span>
                    {mockCustomer.overdueAmount > 0 && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full whitespace-nowrap">
                        Overdue: ₹{mockCustomer.overdueAmount.toLocaleString()}
                      </span>
                    )}
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Allocation Drawer */}
      <AllocationDrawer
        isOpen={showAllocationDrawer}
        onClose={() => setShowAllocationDrawer(false)}
        context={{
          customer: selectedCustomer || mockCustomer,
          source: {
            type: 'receipt',
            id: 'RCP-001',
            number: 'RCP-2025-0125',
            availableAmount: 5000.00
          }
        }}
        onApply={(allocations) => {
          console.log('Allocations applied:', allocations);
          setShowAllocationDrawer(false);
        }}
      />

      {/* Collections Drawer */}
      <CollectionsDrawer
        isOpen={showCollectionsDrawer}
        onClose={() => setShowCollectionsDrawer(false)}
        customer={selectedCustomer || mockCustomer}
      />
    </div>
  );
}