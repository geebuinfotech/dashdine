import { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Filter,
  Eye,
  Edit,
  Printer,
  Banknote,
  Building2,
  FileCheck,
  AlertCircle,
  CheckCircle2,
  XCircle,
  ChevronRight,
  FileText
} from 'lucide-react';

interface PaymentVoucherListProps {
  onNavigate: (screen: string) => void;
}

interface Payment {
  id: string;
  paymentNo: string;
  date: string;
  vendor: string;
  vendorId: string;
  outlet: string;
  mode: 'Cash' | 'Bank' | 'Cheque';
  amount: number;
  allocated: number;
  unallocated: number;
  status: 'draft' | 'posted' | 'cancelled';
  allocationStatus: 'Unallocated' | 'Partial' | 'Full';
  reference?: string;
  chequeNo?: string;
  chequeStatus?: 'Pending' | 'Issued' | 'Deposited' | 'Cleared' | 'Bounced';
  createdBy: string;
  createdAt: string;
  hasAttachment: boolean;
  billsAllocated?: number;
}

export default function PaymentVoucherList({ onNavigate }: PaymentVoucherListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [filterMode, setFilterMode] = useState('All');
  const [filterAllocation, setFilterAllocation] = useState('All');

  const mockPayments: Payment[] = [
    {
      id: '1',
      paymentNo: 'PV-MB-2025-0001',
      date: '2025-01-07',
      vendor: 'Fresh Produce Suppliers LLC',
      vendorId: 'VEN-001',
      outlet: 'Main Branch',
      mode: 'Bank',
      amount: 35000,
      allocated: 35000,
      unallocated: 0,
      status: 'posted',
      allocationStatus: 'Full',
      reference: 'TRX-20250107-9821',
      createdBy: 'Finance Manager',
      createdAt: '2025-01-07 09:45',
      hasAttachment: true,
      billsAllocated: 2
    },
    {
      id: '2',
      paymentNo: 'PV-MB-2025-0002',
      date: '2025-01-07',
      vendor: 'Emirates Meat Trading',
      vendorId: 'VEN-002',
      outlet: 'Main Branch',
      mode: 'Cheque',
      amount: 28500,
      allocated: 28500,
      unallocated: 0,
      status: 'posted',
      allocationStatus: 'Full',
      chequeNo: 'CHQ-001234',
      chequeStatus: 'Issued',
      createdBy: 'Finance Manager',
      createdAt: '2025-01-07 10:30',
      hasAttachment: true,
      billsAllocated: 3
    },
    {
      id: '3',
      paymentNo: 'PV-MM-2025-0003',
      date: '2025-01-07',
      vendor: 'Beverage Distributors UAE',
      vendorId: 'VEN-003',
      outlet: 'Marina Mall',
      mode: 'Bank',
      amount: 15000,
      allocated: 10000,
      unallocated: 5000,
      status: 'posted',
      allocationStatus: 'Partial',
      reference: 'TRX-20250107-3456',
      createdBy: 'Ahmad Ali',
      createdAt: '2025-01-07 13:15',
      hasAttachment: false,
      billsAllocated: 1
    },
    {
      id: '4',
      paymentNo: 'PV-MB-2025-0004',
      date: '2025-01-07',
      vendor: 'Kitchen Equipment Rental',
      vendorId: 'VEN-004',
      outlet: 'Main Branch',
      mode: 'Cash',
      amount: 3500,
      allocated: 0,
      unallocated: 3500,
      status: 'draft',
      allocationStatus: 'Unallocated',
      createdBy: 'Sarah Khan',
      createdAt: '2025-01-07 15:20',
      hasAttachment: false,
      billsAllocated: 0
    }
  ];

  const getModeIcon = (mode: Payment['mode']) => {
    switch (mode) {
      case 'Cash':
        return <Banknote className="w-4 h-4" />;
      case 'Bank':
        return <Building2 className="w-4 h-4" />;
      case 'Cheque':
        return <FileCheck className="w-4 h-4" />;
    }
  };

  const getAllocationBadge = (status: Payment['allocationStatus']) => {
    const styles = {
      'Unallocated': 'bg-orange-100 text-orange-700',
      'Partial': 'bg-yellow-100 text-yellow-700',
      'Full': 'bg-green-100 text-green-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const getStatusBadge = (status: Payment['status']) => {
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

  const getChequeStatusBadge = (status: Payment['chequeStatus']) => {
    if (!status) return null;

    const styles = {
      'Pending': 'bg-yellow-100 text-yellow-700',
      'Issued': 'bg-blue-100 text-blue-700',
      'Deposited': 'bg-purple-100 text-purple-700',
      'Cleared': 'bg-green-100 text-green-700',
      'Bounced': 'bg-red-100 text-red-700'
    };

    return (
      <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const stats = {
    totalPaid: mockPayments.reduce((sum, p) => sum + p.amount, 0),
    unallocated: mockPayments.filter(p => p.allocationStatus === 'Unallocated').length,
    partial: mockPayments.filter(p => p.allocationStatus === 'Partial').length,
    full: mockPayments.filter(p => p.allocationStatus === 'Full').length,
    chequesPending: mockPayments.filter(p => p.mode === 'Cheque' && p.chequeStatus !== 'Cleared').length,
    cancelled: mockPayments.filter(p => p.status === 'cancelled').length
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 max-lg:block max-lg:overflow-y-auto">
      {/* Row 0 - Sticky Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div>
              <h1 className="text-xl font-bold text-black">Payment Vouchers</h1>
              <p className="text-sm text-gray-500">Make vendor payments and allocate to bills</p>
            </div>

            {/* Center - Search */}
            <div className="flex-1 max-w-md lg:mx-8 max-sm:basis-full min-w-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="PV No / Vendor / Reference / Cheque No..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button
                onClick={() => onNavigate('payment-create')}
                className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                New Payment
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
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-black">
                {stats.totalPaid.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
              </div>
              <div className="text-xs text-gray-500">Total Paid</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-orange-600">{stats.unallocated}</div>
              <div className="text-xs text-gray-500">Unallocated</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-yellow-600">{stats.partial}</div>
              <div className="text-xs text-gray-500">Partially Allocated</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-green-600">{stats.full}</div>
              <div className="text-xs text-gray-500">Fully Allocated</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-purple-600">{stats.chequesPending}</div>
              <div className="text-xs text-gray-500">Cheques Pending</div>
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
            value={filterMode}
            onChange={(e) => setFilterMode(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Payment Modes</option>
            <option>Cash</option>
            <option>Bank</option>
            <option>Cheque</option>
          </select>

          <select
            value={filterAllocation}
            onChange={(e) => setFilterAllocation(e.target.value)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          >
            <option>All Allocations</option>
            <option>Unallocated</option>
            <option>Partial</option>
            <option>Full</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Vendor: All</option>
            <option>Fresh Produce Suppliers</option>
            <option>Emirates Meat Trading</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Status: All</option>
            <option>Draft</option>
            <option>Posted</option>
            <option>Cancelled</option>
          </select>

          <select className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
            <option>Cheque Status: All</option>
            <option>Pending</option>
            <option>Issued</option>
            <option>Deposited</option>
            <option>Cleared</option>
            <option>Bounced</option>
          </select>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
            />
            <span className="text-sm text-gray-700">Has Attachment</span>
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
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Payment No</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Vendor</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Mode</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Amount</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Allocated</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Unallocated</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Created By</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockPayments.map((payment) => (
                  <tr
                    key={payment.id}
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedPayment(payment)}
                  >
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono font-medium text-black">{payment.paymentNo}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-700">{payment.date}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm font-medium text-black">{payment.vendor}</div>
                      <div className="text-xs text-gray-500">{payment.outlet}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className={`p-1.5 rounded ${
                          payment.mode === 'Cash' ? 'bg-green-100 text-green-700' :
                          payment.mode === 'Bank' ? 'bg-blue-100 text-blue-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {getModeIcon(payment.mode)}
                        </span>
                        <div>
                          <div className="text-sm text-gray-700">{payment.mode}</div>
                          {payment.chequeNo && (
                            <div className="text-xs text-gray-500">{payment.chequeNo}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-medium text-black">
                        {payment.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm text-green-700">
                        {payment.allocated.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={`text-sm ${payment.unallocated > 0 ? 'text-orange-600 font-medium' : 'text-gray-400'}`}>
                        {payment.unallocated.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        {getStatusBadge(payment.status)}
                        {getAllocationBadge(payment.allocationStatus)}
                        {payment.chequeStatus && getChequeStatusBadge(payment.chequeStatus)}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-xs">
                        <div className="text-gray-700">{payment.createdBy}</div>
                        <div className="text-gray-500">{payment.createdAt}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setSelectedPayment(payment)}
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {payment.allocationStatus !== 'Full' && (
                          <button
                            className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                            title="Allocate"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                          title="Print"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        {payment.mode === 'Cheque' && (
                          <button
                            className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                            title="Print Cheque"
                          >
                            <FileText className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Drawer - Payment Details */}
      {selectedPayment && (
        <div className="fixed right-0 top-0 bottom-0 w-[480px] bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto max-w-full">
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6 gap-x-4 gap-y-2">
              <h3 className="text-lg font-bold text-black min-w-0">Payment Details</h3>
              <button
                onClick={() => setSelectedPayment(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <XCircle className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-sm font-mono font-medium text-black">{selectedPayment.paymentNo}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{selectedPayment.date}</div>
                  </div>
                  <div className="space-y-1">
                    {getStatusBadge(selectedPayment.status)}
                    {getAllocationBadge(selectedPayment.allocationStatus)}
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Vendor:</span>
                    <span className="text-black font-medium">{selectedPayment.vendor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Outlet:</span>
                    <span className="text-black">{selectedPayment.outlet}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Mode:</span>
                    <span className="text-black">{selectedPayment.mode}</span>
                  </div>
                  {selectedPayment.reference && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Reference:</span>
                      <span className="text-black font-mono">{selectedPayment.reference}</span>
                    </div>
                  )}
                  {selectedPayment.chequeNo && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cheque No:</span>
                        <span className="text-black font-mono">{selectedPayment.chequeNo}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cheque Status:</span>
                        {getChequeStatusBadge(selectedPayment.chequeStatus)}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="text-sm font-bold text-red-900 mb-3">Allocation Summary</div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-red-700">Payment Amount:</span>
                    <span className="font-medium text-red-900">
                      {selectedPayment.amount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-red-700">Allocated:</span>
                    <span className="font-medium text-green-700">
                      {selectedPayment.allocated.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-red-700">Unallocated:</span>
                    <span className={`font-medium ${selectedPayment.unallocated > 0 ? 'text-orange-700' : 'text-gray-500'}`}>
                      {selectedPayment.unallocated.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                    </span>
                  </div>
                  {selectedPayment.billsAllocated && selectedPayment.billsAllocated > 0 && (
                    <div className="flex justify-between pt-2 border-t border-red-300">
                      <span className="text-red-700">Bills Allocated:</span>
                      <span className="font-medium text-red-900">{selectedPayment.billsAllocated}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm font-bold text-black mb-3">Audit Trail</div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Created by:</span>
                    <span className="text-black">{selectedPayment.createdBy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Created at:</span>
                    <span className="text-black">{selectedPayment.createdAt}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 space-y-2">
                {selectedPayment.allocationStatus !== 'Full' && (
                  <button className="w-full px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors">
                    Allocate to Bills
                  </button>
                )}
                {selectedPayment.mode === 'Cheque' && (
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                    <FileText className="w-4 h-4" />
                    Print Cheque
                  </button>
                )}
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  <Printer className="w-4 h-4" />
                  Print Payment
                </button>
                {selectedPayment.status === 'draft' && (
                  <button
                    onClick={() => onNavigate('payment-create')}
                    className="w-full px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Edit Payment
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
