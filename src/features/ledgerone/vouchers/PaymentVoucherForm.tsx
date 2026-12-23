import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Printer,
  Upload,
  MoreVertical,
  AlertCircle,
  Banknote,
  Building2,
  FileCheck,
  FileText,
  Zap
} from 'lucide-react';
import AllocationDrawer from './AllocationDrawer';

interface PaymentVoucherFormProps {
  onBack: () => void;
}

interface Bill {
  id: string;
  billNo: string;
  date: string;
  dueDate: string;
  originalAmount: number;
  outstanding: number;
  overdue: boolean;
  suggested: number;
  allocate: number;
}

export default function PaymentVoucherForm({ onBack }: PaymentVoucherFormProps) {
  const [showAllocationDrawer, setShowAllocationDrawer] = useState(false);
  
  const [formData, setFormData] = useState({
    paymentNo: 'PV-MB-2025-0005',
    date: '2025-01-07',
    outlet: 'Main Branch',
    vendor: 'Fresh Produce Suppliers LLC',
    paymentType: 'Settlement',
    paymentMode: 'Bank',
    amount: '45000',
    reference: '',
    paidFrom: '',
    notes: '',
    
    // Cheque fields
    chequeBook: '',
    chequeNo: '',
    payeeName: '',
    chequeDate: '2025-01-07',
    chequeStatus: 'Pending'
  });

  const [activeTab, setActiveTab] = useState<'allocate' | 'advance' | 'history'>('allocate');
  const [keepAsAdvance, setKeepAsAdvance] = useState(false);
  const [showChequePrintModal, setShowChequePrintModal] = useState(false);

  // Mock vendor data
  const vendorSnapshot = {
    payables: 92000,
    advances: 5000,
    overdue: 45000,
    terms: 'Net 30 days'
  };

  // Mock open bills
  const [openBills, setOpenBills] = useState<Bill[]>([
    {
      id: '1',
      billNo: 'BILL-001',
      date: '2024-12-10',
      dueDate: '2024-12-25',
      originalAmount: 25000,
      outstanding: 25000,
      overdue: true,
      suggested: 25000,
      allocate: 0
    },
    {
      id: '2',
      billNo: 'BILL-002',
      date: '2024-12-18',
      dueDate: '2025-01-02',
      originalAmount: 20000,
      outstanding: 20000,
      overdue: true,
      suggested: 20000,
      allocate: 0
    },
    {
      id: '3',
      billNo: 'BILL-003',
      date: '2025-01-03',
      dueDate: '2025-01-18',
      originalAmount: 22000,
      outstanding: 22000,
      overdue: false,
      suggested: 0,
      allocate: 0
    }
  ]);

  const paymentAmount = parseFloat(formData.amount) || 0;
  const totalAllocated = openBills.reduce((sum, bill) => sum + bill.allocate, 0);
  const remaining = paymentAmount - totalAllocated;
  const allocationStatus = totalAllocated === 0 ? 'Unallocated' : totalAllocated === paymentAmount ? 'Full' : 'Partial';

  const handleAutoAllocate = () => {
    let remainingAmount = paymentAmount;
    const updated = [...openBills];

    const sorted = [...updated].sort((a, b) => {
      if (a.overdue !== b.overdue) return a.overdue ? -1 : 1;
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    });

    sorted.forEach((bill) => {
      if (remainingAmount <= 0) {
        bill.allocate = 0;
        return;
      }

      const allocateAmount = Math.min(bill.outstanding, remainingAmount);
      bill.allocate = allocateAmount;
      remainingAmount -= allocateAmount;
    });

    setOpenBills(sorted);
  };

  const handleBillAllocationChange = (id: string, value: number) => {
    setOpenBills(prev => prev.map(bill =>
      bill.id === id ? { ...bill, allocate: Math.min(value, bill.outstanding) } : bill
    ));
  };

  const getModeIcon = () => {
    switch (formData.paymentMode) {
      case 'Cash':
        return <Banknote className="w-5 h-5" />;
      case 'Bank':
        return <Building2 className="w-5 h-5" />;
      case 'Cheque':
        return <FileCheck className="w-5 h-5" />;
    }
  };

  const handlePrintCheque = () => {
    setShowChequePrintModal(true);
  };

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      {/* Row 0 - Sticky Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
            {/* Left */}
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-black">Payment Voucher</h1>
                <p className="text-sm text-gray-500">Make vendor payment and allocate to bills</p>
              </div>
            </div>

            {/* Center */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Payment:</span>
                <span className="text-sm font-mono font-medium text-black">{formData.paymentNo}</span>
              </div>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full whitespace-nowrap">
                DRAFT
              </span>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <Save className="w-4 h-4" />
                Save Draft
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
                Post
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Printer className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Upload className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <MoreVertical className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Row 1 - Meta Strip */}
        <div className="px-4 sm:px-6 py-3 bg-gray-50 border-t border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Vendor *</label>
              <select
                value={formData.vendor}
                onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>Fresh Produce Suppliers LLC</option>
                <option>Emirates Meat Trading</option>
                <option>Beverage Distributors UAE</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Payment Type</label>
              <select
                value={formData.paymentType}
                onChange={(e) => setFormData({ ...formData, paymentType: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>Settlement</option>
                <option>Advance to Vendor</option>
                <option>Mixed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Payment Mode *</label>
              <select
                value={formData.paymentMode}
                onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>Cash</option>
                <option>Bank</option>
                <option>Cheque</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Amount Paid *</label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0.00"
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Reference</label>
              <input
                type="text"
                value={formData.reference}
                onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                placeholder="TRX-123 / CHQ-456"
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Paid From *</label>
              <select
                value={formData.paidFrom}
                onChange={(e) => setFormData({ ...formData, paidFrom: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="">Select account...</option>
                <option>BNK-001 - Emirates NBD</option>
                <option>CSH-001 - Main Cash Drawer</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 - 3-Panel Workspace */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* A) Left Panel - Vendor Snapshot */}
          <div className="xl:col-span-3 space-y-4">
            {/* Vendor Snapshot */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Vendor Snapshot</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-xs text-gray-600">Payables:</span>
                  <span className="text-sm font-medium text-red-600">
                    {vendorSnapshot.payables.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-600">Vendor Advances:</span>
                  <span className="text-sm font-medium text-green-600">
                    {vendorSnapshot.advances.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-600">Overdue:</span>
                  <span className="text-sm font-medium text-orange-600">
                    {vendorSnapshot.overdue.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600">Terms:</span>
                    <span className="text-xs font-medium text-black">{vendorSnapshot.terms}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Open Bills Quick List */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Top Overdue Bills</h3>
              <div className="space-y-2">
                {openBills.filter(bill => bill.overdue).slice(0, 5).map((bill) => (
                  <div key={bill.id} className="p-2 bg-red-50 border border-red-200 rounded text-xs">
                    <div className="flex justify-between mb-1">
                      <span className="font-mono text-red-900">{bill.billNo}</span>
                      <span className="text-red-600">{bill.dueDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-red-700">Outstanding:</span>
                      <span className="font-medium text-red-900">
                        {bill.outstanding.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Attachments */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-3">Attachments</h3>
              <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-100 transition-colors">
                <Upload className="w-4 h-4" />
                Upload File
              </button>
              <div className="text-xs text-gray-500 mt-2">
                Supplier invoice, approval note, bank slip
              </div>
            </div>

            {/* Notes */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-3">Notes</h3>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                placeholder="Internal notes..."
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
              />
            </div>
          </div>

          {/* B) Center Panel - Allocation Workspace */}
          <div className="xl:col-span-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden h-full flex flex-col max-lg:block max-lg:overflow-y-auto">
              {/* Tabs */}
              <div className="border-b border-gray-200">
                <div className="flex items-center px-4 overflow-x-auto">
                  {[
                    { id: 'allocate', label: 'Allocate to Bills' },
                    { id: 'advance', label: 'Keep as Vendor Advance' },
                    { id: 'history', label: 'Allocation History' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === tab.id
                          ? 'border-[#F59E0B] text-[#F59E0B]'
                          : 'border-transparent text-gray-600 hover:text-black'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {activeTab === 'allocate' && (
                  <div className="space-y-4">
                    {/* Tools */}
                    <div className="flex items-center justify-between">
                      <button
                        onClick={handleAutoAllocate}
                        className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
                      >
                        <Zap className="w-4 h-4" />
                        Auto-Allocate (Oldest First)
                      </button>

                      <button
                        onClick={() => setShowAllocationDrawer(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                      >
                        Use Allocation Drawer
                      </button>
                    </div>

                    {/* Bills Grid */}
                    <div className="border border-gray-200 rounded-lg overflow-x-auto">
                      <table className="w-full min-w-[560px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Bill No</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Due Date</th>
                            <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase">Outstanding</th>
                            <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase">Allocate</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {openBills.map((bill) => (
                            <tr key={bill.id} className={bill.overdue ? 'bg-red-50' : ''}>
                              <td className="px-3 py-2">
                                <span className="text-sm font-mono text-black">{bill.billNo}</span>
                              </td>
                              <td className="px-3 py-2">
                                <span className={`text-sm ${bill.overdue ? 'text-red-600 font-medium' : 'text-gray-700'}`}>
                                  {bill.dueDate}
                                </span>
                              </td>
                              <td className="px-3 py-2 text-right">
                                <span className="text-sm font-medium text-black">
                                  {bill.outstanding.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                                </span>
                              </td>
                              <td className="px-3 py-2 text-right">
                                <input
                                  type="number"
                                  value={bill.allocate || ''}
                                  onChange={(e) => handleBillAllocationChange(bill.id, parseFloat(e.target.value) || 0)}
                                  placeholder="0.00"
                                  className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-sm text-right text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'advance' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-blue-700">
                          Unallocated amount will be kept as vendor advance and can be applied to future bills.
                        </div>
                      </div>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={keepAsAdvance}
                        onChange={(e) => setKeepAsAdvance(e.target.checked)}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm font-medium text-black">Keep unallocated as vendor advance</span>
                    </label>

                    {keepAsAdvance && (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Advance Type
                          </label>
                          <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                            <option>Vendor Deposit</option>
                            <option>Retainer</option>
                            <option>Project Advance</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Notes for Advance
                          </label>
                          <textarea
                            rows={3}
                            placeholder="Reason for advance payment..."
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                          />
                        </div>

                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                          />
                          <span className="text-sm text-gray-700">Auto-apply on next bill</span>
                        </label>
                      </div>
                    )}

                    {remaining > 0 && (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="text-sm font-bold text-green-900 mb-1">
                          Advance balance created:
                        </div>
                        <div className="text-xl sm:text-2xl font-bold text-green-700">
                          {remaining.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'history' && (
                  <div className="text-center py-8 text-sm text-gray-500">
                    No allocation history yet. Post payment to view history.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* C) Right Panel - Summary & Cheque */}
          <div className="xl:col-span-3 space-y-4">
            {/* Allocation Summary */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 sticky top-24">
              <h3 className="text-sm font-bold text-black mb-4">Allocation Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Payment Amount:</span>
                  <span className="text-sm font-medium text-black">
                    {paymentAmount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Allocated Total:</span>
                  <span className="text-sm font-medium text-green-700">
                    {totalAllocated.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Remaining:</span>
                  <span className={`text-sm font-medium ${remaining > 0 ? 'text-orange-600' : 'text-gray-400'}`}>
                    {remaining.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                  </span>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                      allocationStatus === 'Unallocated' ? 'bg-orange-100 text-orange-700' :
                      allocationStatus === 'Partial' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {allocationStatus}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Cheque Panel */}
            {formData.paymentMode === 'Cheque' && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-bold text-black mb-4">Cheque Details</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Cheque Book</label>
                    <select
                      value={formData.chequeBook}
                      onChange={(e) => setFormData({ ...formData, chequeBook: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="">Select book...</option>
                      <option>Emirates NBD - Book 1</option>
                      <option>ADCB - Book 2</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Cheque No</label>
                    <input
                      type="text"
                      value={formData.chequeNo}
                      onChange={(e) => setFormData({ ...formData, chequeNo: e.target.value })}
                      placeholder="Auto-next"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Payee Name</label>
                    <input
                      type="text"
                      value={formData.payeeName || formData.vendor}
                      onChange={(e) => setFormData({ ...formData, payeeName: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Cheque Date</label>
                    <input
                      type="date"
                      value={formData.chequeDate}
                      onChange={(e) => setFormData({ ...formData, chequeDate: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <button
                    onClick={handlePrintCheque}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    Print Cheque
                  </button>
                </div>
              </div>
            )}

            {/* Posting Preview */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Posting Preview</h3>
              <div className="space-y-2 text-xs">
                <div className="p-2 bg-red-50 rounded">
                  <div className="text-red-700 font-medium mb-1">Cr: {formData.paidFrom || 'Bank Account'}</div>
                  <div className="text-red-900">{paymentAmount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</div>
                </div>
                <div className="p-2 bg-green-50 rounded">
                  <div className="text-green-700 font-medium mb-1">Dr: Accounts Payable</div>
                  <div className="text-green-900">{totalAllocated.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</div>
                </div>
                {remaining > 0 && (
                  <div className="p-2 bg-blue-50 rounded">
                    <div className="text-blue-700 font-medium mb-1">Dr: Vendor Advances</div>
                    <div className="text-blue-900">{remaining.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</div>
                  </div>
                )}
              </div>
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-start gap-2 text-xs text-gray-600">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Posted payments are locked. Use reversal to correct.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Allocation Drawer */}
      <AllocationDrawer
        isOpen={showAllocationDrawer}
        onClose={() => setShowAllocationDrawer(false)}
        partyType="VENDOR"
        partyId="VEN-001"
        partyName={formData.vendor}
        sourceType="PAYMENT"
        sourceId="PV-MB-2025-0005"
        sourceDocNo={formData.paymentNo}
        currency="AED"
        availableAmount={paymentAmount}
        defaultStrategy="OLDEST_DUE"
        allowCrossOutlet={false}
        onApplyAllocation={(allocations, remaining, keepAsAdvance) => {
          console.log('Allocations applied:', allocations, remaining, keepAsAdvance);
          // Update openBills with allocations from drawer
          setOpenBills(prev => prev.map(bill => {
            const allocation = allocations.find(a => a.id === bill.id);
            return allocation ? { ...bill, allocate: allocation.allocate } : bill;
          }));
        }}
      />

      {/* Cheque Print Modal */}
      {showChequePrintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="bg-white rounded-lg shadow-xl w-[480px] p-4 sm:p-6 max-h-[calc(100dvh-2rem)] overflow-y-auto max-w-[calc(100vw-2rem)]">
            <h3 className="text-lg font-bold text-black mb-4">Print Cheque</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Printer</label>
                <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>HP LaserJet Pro (Default)</option>
                  <option>Canon Printer 1</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cheque Design Template</label>
                <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option>Emirates NBD Template (Published)</option>
                  <option>ADCB Template (Published)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Copies</label>
                <input
                  type="number"
                  defaultValue={1}
                  min={1}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-sm font-medium text-gray-700 mb-2">Cheque Preview</div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payee:</span>
                    <span className="text-black">{formData.payeeName || formData.vendor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount:</span>
                    <span className="text-black font-medium">
                      {paymentAmount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="text-black">{formData.chequeDate}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-6 max-sm:flex-wrap">
              <button
                onClick={() => setShowChequePrintModal(false)}
                className="flex-1 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowChequePrintModal(false);
                  // Create print queue job
                  alert('Cheque sent to print queue');
                }}
                className="flex-1 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                Print
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
