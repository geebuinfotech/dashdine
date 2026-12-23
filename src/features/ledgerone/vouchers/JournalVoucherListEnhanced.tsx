import { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Filter,
  Eye,
  Edit,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  FileText,
  Paperclip,
  RefreshCcw,
  MoreVertical,
  ChevronRight
} from 'lucide-react';

interface JournalVoucherListEnhancedProps {
  onNavigate: (screen: string) => void;
}

interface JVLine {
  ledger: string;
  subLedger?: string;
  debit: number;
  credit: number;
  narration?: string;
}

interface Voucher {
  id: string;
  voucherNo: string;
  date: string;
  outlet: string;
  costCenter?: string;
  narration: string;
  debit: number;
  credit: number;
  lines: JVLine[];
  status: 'draft' | 'posted' | 'pending-approval' | 'approved' | 'cancelled' | 'rejected';
  createdBy: string;
  createdAt: string;
  approvedBy?: string;
  approvedAt?: string;
  postedBy?: string;
  postedAt?: string;
  backdated: boolean;
  hasAttachments: boolean;
  template?: string;
  tags?: string[];
}

export default function JournalVoucherListEnhanced({ onNavigate }: JournalVoucherListEnhancedProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterBackdated, setFilterBackdated] = useState(false);
  const [filterAttachments, setFilterAttachments] = useState(false);

  const mockVouchers: Voucher[] = [
    {
      id: '1',
      voucherNo: 'JV-MB-2025-0001',
      date: '2025-01-07',
      outlet: 'Main Branch',
      costCenter: 'CC-ADM',
      narration: 'Monthly rent expense - Main Branch',
      debit: 15000,
      credit: 15000,
      lines: [
        { ledger: '5100 - Rent Expense', debit: 15000, credit: 0 },
        { ledger: '2100 - Accounts Payable', subLedger: 'Landlord - Emirates Properties', debit: 0, credit: 15000 }
      ],
      status: 'posted',
      createdBy: 'Sarah Khan',
      createdAt: '2025-01-07 09:15',
      approvedBy: 'Finance Manager',
      approvedAt: '2025-01-07 10:30',
      postedBy: 'Finance Manager',
      postedAt: '2025-01-07 10:31',
      backdated: false,
      hasAttachments: true,
      template: 'Monthly Rent',
      tags: ['Rent', 'Recurring']
    },
    {
      id: '2',
      voucherNo: 'JV-MB-2025-0002',
      date: '2025-01-07',
      outlet: 'Main Branch',
      costCenter: 'CC-KIT',
      narration: 'Depreciation - Kitchen Equipment Q1',
      debit: 5200,
      credit: 5200,
      lines: [
        { ledger: '5300 - Depreciation Expense', debit: 5200, credit: 0 },
        { ledger: '1500 - Accumulated Depreciation', debit: 0, credit: 5200 }
      ],
      status: 'pending-approval',
      createdBy: 'Ahmad Ali',
      createdAt: '2025-01-07 11:22',
      backdated: false,
      hasAttachments: false,
      template: 'Quarterly Depreciation',
      tags: ['Depreciation']
    },
    {
      id: '3',
      voucherNo: 'JV-MB-2025-0003',
      date: '2025-01-05',
      outlet: 'Marina Mall',
      narration: 'Utility bills adjustment - December',
      debit: 3450,
      credit: 3450,
      lines: [
        { ledger: '5200 - Utilities', debit: 3450, credit: 0 },
        { ledger: '2300 - Accrued Expenses', debit: 0, credit: 3450 }
      ],
      status: 'posted',
      createdBy: 'Finance User',
      createdAt: '2025-01-06 14:45',
      approvedBy: 'CFO',
      approvedAt: '2025-01-06 15:12',
      postedBy: 'CFO',
      postedAt: '2025-01-06 15:13',
      backdated: true,
      hasAttachments: true,
      tags: ['Utilities', 'Adjustment']
    },
    {
      id: '4',
      voucherNo: 'JV-MB-2025-0004',
      date: '2025-01-07',
      outlet: 'Main Branch',
      narration: 'Accrued expenses - December payroll',
      debit: 8900,
      credit: 8900,
      lines: [
        { ledger: '5400 - Salaries Expense', debit: 8900, credit: 0 },
        { ledger: '2300 - Accrued Expenses', debit: 0, credit: 8900 }
      ],
      status: 'draft',
      createdBy: 'Sarah Khan',
      createdAt: '2025-01-07 16:30',
      backdated: false,
      hasAttachments: false,
      tags: ['Accrual']
    }
  ];

  const getStatusBadge = (status: Voucher['status']) => {
    const styles = {
      'draft': 'bg-gray-100 text-gray-700',
      'posted': 'bg-green-100 text-green-700',
      'pending-approval': 'bg-yellow-100 text-yellow-700',
      'approved': 'bg-blue-100 text-blue-700',
      'cancelled': 'bg-red-100 text-red-700',
      'rejected': 'bg-red-100 text-red-700'
    };

    const icons = {
      'draft': FileText,
      'posted': CheckCircle,
      'pending-approval': Clock,
      'approved': CheckCircle,
      'cancelled': XCircle,
      'rejected': XCircle
    };

    const Icon = icons[status];

    return (
      <span className={`whitespace-nowrap px-2 py-1 rounded text-xs font-medium inline-flex items-center gap-1 ${styles[status]}`}>
        <Icon className="w-3 h-3" />
        {status.toUpperCase().replace('-', ' ')}
      </span>
    );
  };

  const stats = {
    total: mockVouchers.length,
    draft: mockVouchers.filter(v => v.status === 'draft').length,
    pendingApproval: mockVouchers.filter(v => v.status === 'pending-approval').length,
    posted: mockVouchers.filter(v => v.status === 'posted').length,
    backdated: mockVouchers.filter(v => v.backdated).length,
    cancelled: mockVouchers.filter(v => v.status === 'cancelled').length
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 - Sticky Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div>
              <h1 className="text-xl font-bold text-black">Journal Vouchers</h1>
              <p className="text-sm text-gray-500">Create and manage journal entries</p>
            </div>

            {/* Center - Search */}
            <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="JV No / Narration / Ledger / Amount..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => onNavigate('jv-create')}
                className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                New JV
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
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">{stats.total}</div>
              <div className="text-xs text-gray-500">Total (Period)</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-gray-600">{stats.draft}</div>
              <div className="text-xs text-gray-500">Draft</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-yellow-600">{stats.pendingApproval}</div>
              <div className="text-xs text-gray-500">Pending Approval</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-green-600">{stats.posted}</div>
              <div className="text-xs text-gray-500">Posted</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-orange-600">{stats.backdated}</div>
              <div className="text-xs text-gray-500">Backdated</div>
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
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Statuses</option>
            <option>Draft</option>
            <option>Pending Approval</option>
            <option>Approved</option>
            <option>Posted</option>
            <option>Cancelled</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Created By: All</option>
            <option>Sarah Khan</option>
            <option>Ahmad Ali</option>
            <option>Finance User</option>
          </select>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filterAttachments}
              onChange={(e) => setFilterAttachments(e.target.checked)}
              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
            />
            <span className="text-sm text-gray-700">Has Attachment</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filterBackdated}
              onChange={(e) => setFilterBackdated(e.target.checked)}
              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
            />
            <span className="text-sm text-gray-700">Backdated</span>
          </label>
        </div>
      </div>

      {/* Row 3 - Table */}
      <div className="flex-1 overflow-hidden p-4 sm:p-6">
        <div className="bg-white border border-gray-200 rounded-lg h-full overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">JV No</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Outlet/Center</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Narration</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Total Dr</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Approval</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Created By</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockVouchers.map((voucher) => (
                  <tr
                    key={voucher.id}
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedVoucher(voucher)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono font-medium text-black">{voucher.voucherNo}</span>
                        {voucher.backdated && (
                          <AlertTriangle className="w-4 h-4 text-orange-600" title="Backdated" />
                        )}
                        {voucher.hasAttachments && (
                          <Paperclip className="w-4 h-4 text-gray-400" title="Has attachments" />
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{voucher.date}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-gray-700">{voucher.outlet}</div>
                      {voucher.costCenter && (
                        <div className="text-xs text-gray-500">{voucher.costCenter}</div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-black">{voucher.narration}</div>
                      {voucher.tags && voucher.tags.length > 0 && (
                        <div className="flex items-center gap-1 mt-1">
                          {voucher.tags.map((tag, idx) => (
                            <span key={idx} className="px-1.5 py-0.5 bg-blue-50 text-blue-700 text-xs rounded whitespace-nowrap">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-medium text-black">
                        {voucher.debit.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(voucher.status)}
                    </td>
                    <td className="px-4 py-3">
                      {voucher.approvedBy ? (
                        <div className="text-xs">
                          <div className="text-green-700 font-medium">{voucher.approvedBy}</div>
                          <div className="text-gray-500">{voucher.approvedAt}</div>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-xs">
                        <div className="text-gray-700">{voucher.createdBy}</div>
                        <div className="text-gray-500">{voucher.createdAt}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setSelectedVoucher(voucher)}
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {voucher.status === 'draft' && (
                          <button
                            onClick={() => onNavigate('jv-create')}
                            className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="More"
                        >
                          <MoreVertical className="w-4 h-4" />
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

      {/* Right Drawer - Voucher Preview */}
      {selectedVoucher && (
        <div className="fixed right-0 top-0 bottom-0 w-[480px] bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto max-w-full">
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
              <h3 className="text-lg font-bold text-black min-w-0">Voucher Details</h3>
              <button
                onClick={() => setSelectedVoucher(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <XCircle className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-sm font-mono font-medium text-black">{selectedVoucher.voucherNo}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{selectedVoucher.date}</div>
                  </div>
                  {getStatusBadge(selectedVoucher.status)}
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Outlet:</span>
                    <span className="text-black">{selectedVoucher.outlet}</span>
                  </div>
                  {selectedVoucher.costCenter && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cost Center:</span>
                      <span className="text-black">{selectedVoucher.costCenter}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Dr:</span>
                    <span className="font-medium text-black">
                      {selectedVoucher.debit.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Cr:</span>
                    <span className="font-medium text-black">
                      {selectedVoucher.credit.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm font-bold text-black mb-2">Narration</div>
                <div className="p-3 bg-gray-50 rounded text-sm text-gray-700">
                  {selectedVoucher.narration}
                </div>
              </div>

              <div>
                <div className="text-sm font-bold text-black mb-2">Lines Preview</div>
                <div className="space-y-2">
                  {selectedVoucher.lines.map((line, idx) => (
                    <div key={idx} className="p-3 bg-gray-50 rounded-lg text-xs">
                      <div className="font-medium text-black mb-1">{line.ledger}</div>
                      {line.subLedger && (
                        <div className="text-gray-500 mb-1">→ {line.subLedger}</div>
                      )}
                      <div className="flex justify-between">
                        {line.debit > 0 && (
                          <span className="text-green-700">Dr: {line.debit.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</span>
                        )}
                        {line.credit > 0 && (
                          <span className="text-red-700">Cr: {line.credit.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm font-bold text-black mb-3">Audit Trail</div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Created by:</span>
                    <span className="text-black">{selectedVoucher.createdBy} at {selectedVoucher.createdAt}</span>
                  </div>
                  {selectedVoucher.approvedBy && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Approved by:</span>
                      <span className="text-green-700">{selectedVoucher.approvedBy} at {selectedVoucher.approvedAt}</span>
                    </div>
                  )}
                  {selectedVoucher.postedBy && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Posted by:</span>
                      <span className="text-blue-700">{selectedVoucher.postedBy} at {selectedVoucher.postedAt}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 space-y-2">
                {selectedVoucher.status === 'draft' && (
                  <button
                    onClick={() => onNavigate('jv-create')}
                    className="w-full px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors"
                  >
                    Edit Voucher
                  </button>
                )}
                {selectedVoucher.status === 'posted' && (
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                    <RefreshCcw className="w-4 h-4" />
                    Create Reversal
                  </button>
                )}
                <button className="w-full px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Print / PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
