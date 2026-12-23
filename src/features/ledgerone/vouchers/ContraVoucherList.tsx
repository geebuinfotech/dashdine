import { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Filter,
  Eye,
  Printer,
  ArrowRightLeft,
  TrendingUp,
  TrendingDown,
  Repeat,
  AlertCircle,
  CheckCircle2,
  XCircle,
  ChevronRight
} from 'lucide-react';

interface ContraVoucherListProps {
  onNavigate: (screen: string) => void;
}

interface Contra {
  id: string;
  contraNo: string;
  date: string;
  outlet: string;
  type: 'Cash→Bank' | 'Bank→Cash' | 'Bank→Bank' | 'Drawer Deposit';
  fromAccount: string;
  toAccount: string;
  amount: number;
  status: 'draft' | 'posted' | 'cancelled';
  brsStatus?: 'Unreconciled' | 'Matched' | 'Reconciled';
  reference?: string;
  createdBy: string;
  createdAt: string;
  hasAttachment: boolean;
}

export default function ContraVoucherList({ onNavigate }: ContraVoucherListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContra, setSelectedContra] = useState<Contra | null>(null);
  const [filterType, setFilterType] = useState('All');

  const mockContras: Contra[] = [
    {
      id: '1',
      contraNo: 'CV-MB-2025-0001',
      date: '2025-01-07',
      outlet: 'Main Branch',
      type: 'Cash→Bank',
      fromAccount: 'CSH-001 Main Cash Drawer',
      toAccount: 'BNK-001 Emirates NBD',
      amount: 45000,
      status: 'posted',
      brsStatus: 'Reconciled',
      reference: 'DEP-20250107-001',
      createdBy: 'Sarah Khan',
      createdAt: '2025-01-07 09:30',
      hasAttachment: true
    },
    {
      id: '2',
      contraNo: 'CV-MB-2025-0002',
      date: '2025-01-07',
      outlet: 'Main Branch',
      type: 'Bank→Bank',
      fromAccount: 'BNK-001 Emirates NBD',
      toAccount: 'BNK-002 ADCB',
      amount: 100000,
      status: 'posted',
      brsStatus: 'Matched',
      reference: 'TRX-20250107-567',
      createdBy: 'Finance Manager',
      createdAt: '2025-01-07 11:15',
      hasAttachment: false
    },
    {
      id: '3',
      contraNo: 'CV-MM-2025-0003',
      date: '2025-01-07',
      outlet: 'Marina Mall',
      type: 'Drawer Deposit',
      fromAccount: 'CSH-002 Marina Cash Drawer',
      toAccount: 'BNK-001 Emirates NBD',
      amount: 28500,
      status: 'posted',
      brsStatus: 'Unreconciled',
      reference: 'SHIFT-MM-070125',
      createdBy: 'Shift Manager',
      createdAt: '2025-01-07 22:45',
      hasAttachment: true
    },
    {
      id: '4',
      contraNo: 'CV-MB-2025-0004',
      date: '2025-01-07',
      outlet: 'Main Branch',
      type: 'Bank→Cash',
      fromAccount: 'BNK-001 Emirates NBD',
      toAccount: 'CSH-001 Main Cash Drawer',
      amount: 5000,
      status: 'draft',
      reference: 'PETTY-REPLENISH',
      createdBy: 'Ahmad Ali',
      createdAt: '2025-01-07 14:20',
      hasAttachment: false
    }
  ];

  const getTypeIcon = (type: Contra['type']) => {
    switch (type) {
      case 'Cash→Bank':
        return <TrendingUp className="w-4 h-4" />;
      case 'Bank→Cash':
        return <TrendingDown className="w-4 h-4" />;
      case 'Bank→Bank':
        return <Repeat className="w-4 h-4" />;
      case 'Drawer Deposit':
        return <ArrowRightLeft className="w-4 h-4" />;
    }
  };

  const getTypeBadge = (type: Contra['type']) => {
    const styles = {
      'Cash→Bank': 'bg-green-100 text-green-700',
      'Bank→Cash': 'bg-orange-100 text-orange-700',
      'Bank→Bank': 'bg-blue-100 text-blue-700',
      'Drawer Deposit': 'bg-purple-100 text-purple-700'
    };

    return (
      <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded ${styles[type]}`}>
        {getTypeIcon(type)}
        {type}
      </span>
    );
  };

  const getStatusBadge = (status: Contra['status']) => {
    const styles = {
      'draft': 'bg-gray-100 text-gray-700',
      'posted': 'bg-green-100 text-green-700',
      'cancelled': 'bg-red-100 text-red-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${styles[status]}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  const getBRSStatusBadge = (status?: Contra['brsStatus']) => {
    if (!status) return null;

    const styles = {
      'Unreconciled': 'bg-orange-100 text-orange-700',
      'Matched': 'bg-yellow-100 text-yellow-700',
      'Reconciled': 'bg-green-100 text-green-700'
    };

    const icons = {
      'Unreconciled': AlertCircle,
      'Matched': CheckCircle2,
      'Reconciled': CheckCircle2
    };

    const Icon = icons[status];

    return (
      <span className={`whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded ${styles[status]}`}>
        <Icon className="w-3 h-3" />
        {status}
      </span>
    );
  };

  const stats = {
    total: mockContras.reduce((sum, c) => sum + c.amount, 0),
    cashToBank: mockContras.filter(c => c.type === 'Cash→Bank').length,
    bankToCash: mockContras.filter(c => c.type === 'Bank→Cash').length,
    bankToBank: mockContras.filter(c => c.type === 'Bank→Bank').length,
    pendingBRS: mockContras.filter(c => c.brsStatus === 'Unreconciled').length,
    cancelled: mockContras.filter(c => c.status === 'cancelled').length
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 - Sticky Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div>
              <h1 className="text-xl font-bold text-black">Contra Vouchers</h1>
              <p className="text-sm text-gray-500">Cash & bank transfers between accounts</p>
            </div>

            {/* Center - Search */}
            <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Contra No / Reference / From-To Account..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => onNavigate('contra-create')}
                className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                New Contra
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4 text-gray-600" />
              </button>
              <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                Saved Views
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row 1 - KPI Strip */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <ArrowRightLeft className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">
                {stats.total.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
              </div>
              <div className="text-xs text-gray-500">Total Transfers</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-green-600">{stats.cashToBank}</div>
              <div className="text-xs text-gray-500">Cash→Bank</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-orange-600">{stats.bankToCash}</div>
              <div className="text-xs text-gray-500">Bank→Cash</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Repeat className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-blue-600">{stats.bankToBank}</div>
              <div className="text-xs text-gray-500">Bank→Bank</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-yellow-600">{stats.pendingBRS}</div>
              <div className="text-xs text-gray-500">Pending BRS</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-red-600">{stats.cancelled}</div>
              <div className="text-xs text-gray-500">Cancelled</div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 - Filters Bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Date: This Month</option>
            <option>Today</option>
            <option>This Week</option>
            <option>Last Month</option>
            <option>Custom Range</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Outlets</option>
            <option>Main Branch</option>
            <option>Marina Mall</option>
            <option>JBR</option>
          </select>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Transfer Types</option>
            <option>Cash→Bank</option>
            <option>Bank→Cash</option>
            <option>Bank→Bank</option>
            <option>Drawer Deposit</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>From Account: All</option>
            <option>CSH-001 Main Cash Drawer</option>
            <option>BNK-001 Emirates NBD</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Status: All</option>
            <option>Draft</option>
            <option>Posted</option>
            <option>Cancelled</option>
          </select>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
            />
            <span className="text-sm text-gray-700">Has Attachment</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
            />
            <span className="text-sm text-gray-700">Needs BRS Match</span>
          </label>
        </div>
      </div>

      {/* Row 3 - Table */}
      <div className="flex-1 overflow-hidden p-4 sm:p-6">
        <div className="bg-white border border-gray-200 rounded-lg h-full overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <table className="w-full min-w-[1000px]">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Contra No</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Outlet</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">From</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">To</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Created By</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockContras.map((contra) => (
                  <tr
                    key={contra.id}
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedContra(contra)}
                  >
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono font-medium text-black">{contra.contraNo}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{contra.date}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{contra.outlet}</span>
                    </td>
                    <td className="px-4 py-3">
                      {getTypeBadge(contra.type)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{contra.fromAccount}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{contra.toAccount}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-medium text-black">
                        {contra.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        {getStatusBadge(contra.status)}
                        {contra.brsStatus && getBRSStatusBadge(contra.brsStatus)}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-xs">
                        <div className="text-gray-700">{contra.createdBy}</div>
                        <div className="text-gray-500">{contra.createdAt}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setSelectedContra(contra)}
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="Print"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Drawer - Contra Details */}
      {selectedContra && (
        <div className="fixed right-0 top-0 bottom-0 w-[480px] bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto max-w-full">
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
              <h3 className="text-lg font-bold text-black min-w-0">Contra Details</h3>
              <button
                onClick={() => setSelectedContra(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <XCircle className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-sm font-mono font-medium text-black">{selectedContra.contraNo}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{selectedContra.date}</div>
                  </div>
                  <div className="space-y-1">
                    {getStatusBadge(selectedContra.status)}
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    {getTypeBadge(selectedContra.type)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Outlet:</span>
                    <span className="text-black">{selectedContra.outlet}</span>
                  </div>
                  {selectedContra.reference && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Reference:</span>
                      <span className="text-black font-mono">{selectedContra.reference}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="text-sm font-bold text-blue-900 mb-3">Transfer Details</div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-blue-700">From:</span>
                    <span className="text-blue-900 font-medium">{selectedContra.fromAccount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">To:</span>
                    <span className="text-blue-900 font-medium">{selectedContra.toAccount}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-blue-300">
                    <span className="text-blue-700">Amount:</span>
                    <span className="text-lg font-bold text-blue-900">
                      {selectedContra.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                    </span>
                  </div>
                </div>
              </div>

              {selectedContra.brsStatus && (
                <div className="p-4 bg-white border border-gray-200 rounded-lg">
                  <div className="text-sm font-bold text-black mb-3">BRS Status</div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Reconciliation:</span>
                    {getBRSStatusBadge(selectedContra.brsStatus)}
                  </div>
                  {selectedContra.brsStatus === 'Unreconciled' && (
                    <div className="mt-3 p-2 bg-orange-50 rounded text-xs text-orange-700">
                      ⚠️ Awaiting bank statement match
                    </div>
                  )}
                </div>
              )}

              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm font-bold text-black mb-3">Posting Preview</div>
                <div className="space-y-2 text-xs">
                  {selectedContra.type === 'Cash→Bank' || selectedContra.type === 'Drawer Deposit' ? (
                    <>
                      <div className="p-2 bg-green-50 rounded">
                        <div className="text-green-700 font-medium mb-1">Dr: {selectedContra.toAccount}</div>
                        <div className="text-green-900">{selectedContra.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</div>
                      </div>
                      <div className="p-2 bg-red-50 rounded">
                        <div className="text-red-700 font-medium mb-1">Cr: {selectedContra.fromAccount}</div>
                        <div className="text-red-900">{selectedContra.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-2 bg-green-50 rounded">
                        <div className="text-green-700 font-medium mb-1">Dr: {selectedContra.toAccount}</div>
                        <div className="text-green-900">{selectedContra.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</div>
                      </div>
                      <div className="p-2 bg-red-50 rounded">
                        <div className="text-red-700 font-medium mb-1">Cr: {selectedContra.fromAccount}</div>
                        <div className="text-red-900">{selectedContra.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm font-bold text-black mb-3">Audit Trail</div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Created by:</span>
                    <span className="text-black">{selectedContra.createdBy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Created at:</span>
                    <span className="text-black">{selectedContra.createdAt}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 space-y-2">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  <Printer className="w-4 h-4" />
                  Print Contra
                </button>
                {selectedContra.status === 'draft' && (
                  <button
                    onClick={() => onNavigate('contra-create')}
                    className="w-full px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors"
                  >
                    Edit Contra
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
