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
  FileText
} from 'lucide-react';

interface JournalVoucherListProps {
  onNavigate: (screen: string) => void;
}

interface Voucher {
  id: string;
  voucherNo: string;
  date: string;
  type: string;
  narration: string;
  debit: number;
  credit: number;
  status: 'draft' | 'posted' | 'pending-approval' | 'approved' | 'cancelled';
  createdBy: string;
  approvedBy?: string;
  backdated: boolean;
}

export default function JournalVoucherList({ onNavigate }: JournalVoucherListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);

  const mockVouchers: Voucher[] = [
    {
      id: '1',
      voucherNo: 'JV-MB-2025-0001',
      date: '2025-01-07',
      type: 'Journal Voucher',
      narration: 'Monthly rent expense - Main Branch',
      debit: 15000,
      credit: 15000,
      status: 'approved',
      createdBy: 'Finance User',
      approvedBy: 'Finance Manager',
      backdated: false
    },
    {
      id: '2',
      voucherNo: 'JV-MB-2025-0002',
      date: '2025-01-07',
      type: 'Journal Voucher',
      narration: 'Depreciation - Kitchen Equipment',
      debit: 5200,
      credit: 5200,
      status: 'pending-approval',
      createdBy: 'Finance User',
      backdated: false
    },
    {
      id: '3',
      voucherNo: 'JV-MB-2025-0003',
      date: '2025-01-06',
      type: 'Journal Voucher',
      narration: 'Utility bills adjustment',
      debit: 3450,
      credit: 3450,
      status: 'posted',
      createdBy: 'Admin',
      backdated: true
    },
    {
      id: '4',
      voucherNo: 'JV-MB-2025-0004',
      date: '2025-01-07',
      type: 'Journal Voucher',
      narration: 'Accrued expenses - December',
      debit: 8900,
      credit: 8900,
      status: 'draft',
      createdBy: 'Finance User',
      backdated: false
    }
  ];

  const getStatusBadge = (status: Voucher['status']) => {
    const styles = {
      'draft': 'bg-gray-100 text-gray-700',
      'posted': 'bg-green-100 text-green-700',
      'pending-approval': 'bg-yellow-100 text-yellow-700',
      'approved': 'bg-blue-100 text-blue-700',
      'cancelled': 'bg-red-100 text-red-700'
    };

    const icons = {
      'draft': FileText,
      'posted': CheckCircle,
      'pending-approval': Clock,
      'approved': CheckCircle,
      'cancelled': XCircle
    };

    const Icon = icons[status];

    return (
      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium inline-flex items-center gap-1 ${styles[status]}`}>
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
    cancelled: mockVouchers.filter(v => v.status === 'cancelled').length,
    backdated: mockVouchers.filter(v => v.backdated).length
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 - Top Bar */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div>
            <h1 className="text-xl font-bold text-black">Journal Vouchers</h1>
            <p className="text-sm text-gray-500 mt-1">Create and manage journal entries</p>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <div className="relative max-sm:w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Voucher No / Narration / Ledger..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full sm:w-96 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <button
              onClick={() => onNavigate('jv-create')}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Voucher
            </button>

            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Row 1 - KPI Strip */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-4 bg-gray-50">
        <div className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-6 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-xl sm:text-2xl font-bold text-black">{stats.total}</div>
            <div className="text-xs text-gray-500 mt-1">Total (Period)</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-xl sm:text-2xl font-bold text-gray-600">{stats.draft}</div>
            <div className="text-xs text-gray-500 mt-1">Draft</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-xl sm:text-2xl font-bold text-yellow-600">{stats.pendingApproval}</div>
            <div className="text-xs text-gray-500 mt-1">Pending Approval</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-xl sm:text-2xl font-bold text-green-600">{stats.posted}</div>
            <div className="text-xs text-gray-500 mt-1">Posted</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-xl sm:text-2xl font-bold text-red-600">{stats.cancelled}</div>
            <div className="text-xs text-gray-500 mt-1">Cancelled</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-xl sm:text-2xl font-bold text-orange-600">{stats.backdated}</div>
            <div className="text-xs text-gray-500 mt-1">Backdated</div>
          </div>
        </div>
      </div>

      {/* Row 2 - Filters */}
      <div className="border-b border-gray-200 px-4 sm:px-6 py-3 bg-gray-50">
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Date Range: This Month</option>
            <option>Today</option>
            <option>Yesterday</option>
            <option>This Week</option>
            <option>Custom Range</option>
          </select>

          <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Outlets</option>
            <option>Main Branch</option>
            <option>Branch 2</option>
          </select>

          <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>All Statuses</option>
            <option>Draft</option>
            <option>Pending Approval</option>
            <option>Posted</option>
            <option>Approved</option>
            <option>Cancelled</option>
          </select>

          <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Created By: All</option>
            <option>Finance User</option>
            <option>Admin</option>
          </select>

          <label className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded" />
            Backdated Only
          </label>

          <button className="ml-auto px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
            <Filter className="w-4 h-4" />
            More Filters
          </button>
        </div>
      </div>

      {/* Row 3 - Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full min-w-[900px]">
          <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
            <tr>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-40">Voucher No</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Date</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Type</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Narration</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Debit</th>
              <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Credit</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-40">Status</th>
              <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Created By</th>
              <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockVouchers.map((voucher) => (
              <tr
                key={voucher.id}
                onClick={() => setSelectedVoucher(voucher)}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-black">{voucher.voucherNo}</span>
                    {voucher.backdated && (
                      <AlertTriangle className="w-3.5 h-3.5 text-orange-600" title="Backdated" />
                    )}
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-sm text-gray-600">{voucher.date}</span>
                </td>
                <td className="p-3">
                  <span className="text-sm text-gray-600">{voucher.type}</span>
                </td>
                <td className="p-3">
                  <span className="text-sm text-black">{voucher.narration}</span>
                </td>
                <td className="p-3 text-right">
                  <span className="text-sm font-medium text-black">AED {voucher.debit.toLocaleString()}</span>
                </td>
                <td className="p-3 text-right">
                  <span className="text-sm font-medium text-black">AED {voucher.credit.toLocaleString()}</span>
                </td>
                <td className="p-3">
                  {getStatusBadge(voucher.status)}
                </td>
                <td className="p-3">
                  <span className="text-sm text-gray-600">{voucher.createdBy}</span>
                </td>
                <td className="p-3" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={() => setSelectedVoucher(voucher)}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="View"
                    >
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                    {voucher.status === 'draft' && (
                      <button
                        onClick={() => onNavigate('jv-create')}
                        className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Right Drawer - Voucher Preview */}
      {selectedVoucher && (
        <div className="fixed inset-y-0 right-0 w-[480px] bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <h3 className="text-lg font-semibold text-black min-w-0">Voucher Details</h3>
            <button
              onClick={() => setSelectedVoucher(null)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <XCircle className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-sm font-medium text-black mb-0.5">{selectedVoucher.voucherNo}</div>
                  <div className="text-xs text-gray-500">{selectedVoucher.date}</div>
                </div>
                {getStatusBadge(selectedVoucher.status)}
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Type</span>
                  <span className="text-black">{selectedVoucher.type}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Narration</span>
                  <span className="text-black">{selectedVoucher.narration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Debit</span>
                  <span className="font-medium text-black">AED {selectedVoucher.debit.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Credit</span>
                  <span className="font-medium text-black">AED {selectedVoucher.credit.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Created By</span>
                  <span className="text-black">{selectedVoucher.createdBy}</span>
                </div>
                {selectedVoucher.approvedBy && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Approved By</span>
                    <span className="text-black">{selectedVoucher.approvedBy}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-gray-200 space-y-2">
            {selectedVoucher.status === 'draft' && (
              <button
                onClick={() => onNavigate('jv-create')}
                className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Edit Voucher
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
