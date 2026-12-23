import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Printer,
  Upload,
  MoreVertical,
  AlertCircle,
  CheckCircle2,
  Banknote,
  Building2,
  CreditCard,
  FileCheck,
  Zap,
  Filter
} from 'lucide-react';

interface ReceiptVoucherFormProps {
  onBack: () => void;
}

interface Invoice {
  id: string;
  invoiceNo: string;
  date: string;
  dueDate: string;
  originalAmount: number;
  outstanding: number;
  overdue: boolean;
  suggested: number;
  allocate: number;
}

export default function ReceiptVoucherForm({ onBack }: ReceiptVoucherFormProps) {
  const [formData, setFormData] = useState({
    receiptNo: 'RV-MB-2025-0005',
    date: '2025-01-07',
    outlet: 'Main Branch',
    customer: '',
    receiptType: 'Settlement',
    paymentMode: 'Bank',
    amount: '',
    reference: '',
    receivedInto: '',
    notes: ''
  });

  const [activeTab, setActiveTab] = useState<'allocate' | 'advance' | 'history'>('allocate');
  const [keepAsAdvance, setKeepAsAdvance] = useState(false);

  // Mock customer data
  const customerSnapshot = {
    outstanding: 85000,
    credit: 0,
    overdue: 45000,
    creditLimit: 100000,
    creditUsed: 85
  };

  // Mock open invoices
  const [openInvoices, setOpenInvoices] = useState<Invoice[]>([
    {
      id: '1',
      invoiceNo: 'INV-MB-2024-1234',
      date: '2024-12-15',
      dueDate: '2024-12-30',
      originalAmount: 25000,
      outstanding: 25000,
      overdue: true,
      suggested: 25000,
      allocate: 0
    },
    {
      id: '2',
      invoiceNo: 'INV-MB-2024-1256',
      date: '2024-12-20',
      dueDate: '2025-01-04',
      originalAmount: 20000,
      outstanding: 20000,
      overdue: true,
      suggested: 20000,
      allocate: 0
    },
    {
      id: '3',
      invoiceNo: 'INV-MB-2025-0012',
      date: '2025-01-02',
      dueDate: '2025-01-17',
      originalAmount: 15000,
      outstanding: 15000,
      overdue: false,
      suggested: 0,
      allocate: 0
    },
    {
      id: '4',
      invoiceNo: 'INV-MB-2025-0024',
      date: '2025-01-05',
      dueDate: '2025-01-20',
      originalAmount: 25000,
      outstanding: 25000,
      overdue: false,
      suggested: 0,
      allocate: 0
    }
  ]);

  const receiptAmount = parseFloat(formData.amount) || 0;
  const totalAllocated = openInvoices.reduce((sum, inv) => sum + inv.allocate, 0);
  const remaining = receiptAmount - totalAllocated;
  const allocationStatus = totalAllocated === 0 ? 'Unallocated' : totalAllocated === receiptAmount ? 'Full' : 'Partial';

  const handleAutoAllocate = () => {
    let remainingAmount = receiptAmount;
    const updated = [...openInvoices];

    // Sort: overdue first, then oldest due date
    const sorted = [...updated].sort((a, b) => {
      if (a.overdue !== b.overdue) return a.overdue ? -1 : 1;
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    });

    sorted.forEach((invoice) => {
      if (remainingAmount <= 0) {
        invoice.allocate = 0;
        return;
      }

      const allocateAmount = Math.min(invoice.outstanding, remainingAmount);
      invoice.allocate = allocateAmount;
      remainingAmount -= allocateAmount;
    });

    setOpenInvoices(sorted);
  };

  const handleInvoiceAllocationChange = (id: string, value: number) => {
    setOpenInvoices(prev => prev.map(inv =>
      inv.id === id ? { ...inv, allocate: Math.min(value, inv.outstanding) } : inv
    ));
  };

  const getModeIcon = () => {
    switch (formData.paymentMode) {
      case 'Cash':
        return <Banknote className="w-5 h-5" />;
      case 'Bank':
        return <Building2 className="w-5 h-5" />;
      case 'Card':
        return <CreditCard className="w-5 h-5" />;
      case 'Cheque':
        return <FileCheck className="w-5 h-5" />;
    }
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
                <h1 className="text-xl font-bold text-black">Receipt Voucher</h1>
                <p className="text-sm text-gray-500">Record customer payment and allocate to invoices</p>
              </div>
            </div>

            {/* Center */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Receipt:</span>
                <span className="text-sm font-mono font-medium text-black">{formData.receiptNo}</span>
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
              <label className="block text-xs text-gray-500 mb-1">Customer *</label>
              <select
                value={formData.customer}
                onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="">Select customer...</option>
                <option>Al Manara Hotels LLC</option>
                <option>Emirates Catering Services</option>
                <option>Dubai Food Corp</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Receipt Type</label>
              <select
                value={formData.receiptType}
                onChange={(e) => setFormData({ ...formData, receiptType: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>Settlement</option>
                <option>Advance</option>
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
                <option>Card</option>
                <option>Cheque</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Amount Received *</label>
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
              <label className="block text-xs text-gray-500 mb-1">Received Into *</label>
              <select
                value={formData.receivedInto}
                onChange={(e) => setFormData({ ...formData, receivedInto: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="">Select account...</option>
                <option>BNK-001 - Emirates NBD</option>
                <option>CSH-001 - Main Cash Drawer</option>
                <option>CLR-001 - Card Clearing</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 - 3-Panel Workspace */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* A) Left Panel - Customer Snapshot */}
          <div className="xl:col-span-3 space-y-4">
            {/* Customer Snapshot */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Customer Snapshot</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-xs text-gray-600">Outstanding:</span>
                  <span className="text-sm font-medium text-red-600">
                    {customerSnapshot.outstanding.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-600">Credit Balance:</span>
                  <span className="text-sm font-medium text-green-600">
                    {customerSnapshot.credit.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-600">Overdue:</span>
                  <span className="text-sm font-medium text-orange-600">
                    {customerSnapshot.overdue.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-gray-600">Credit Limit Used:</span>
                    <span className="text-xs font-medium text-black">{customerSnapshot.creditUsed}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500" style={{ width: `${customerSnapshot.creditUsed}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Open Invoices Quick List */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Top Overdue Invoices</h3>
              <div className="space-y-2">
                {openInvoices.filter(inv => inv.overdue).slice(0, 5).map((invoice) => (
                  <div key={invoice.id} className="p-2 bg-red-50 border border-red-200 rounded text-xs">
                    <div className="flex justify-between mb-1">
                      <span className="font-mono text-red-900">{invoice.invoiceNo}</span>
                      <span className="text-red-600">{invoice.dueDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-red-700">Outstanding:</span>
                      <span className="font-medium text-red-900">
                        {invoice.outstanding.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                      </span>
                    </div>
                  </div>
                ))}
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

            {/* Attachments */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-3">Attachments</h3>
              <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-100 transition-colors">
                <Upload className="w-4 h-4" />
                Upload File
              </button>
              <div className="text-xs text-gray-500 mt-2">
                Bank slip, POS report, cheque scan
              </div>
            </div>
          </div>

          {/* B) Center Panel - Allocation Workspace */}
          <div className="xl:col-span-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden h-full flex flex-col max-lg:block max-lg:overflow-y-auto">
              {/* Tabs */}
              <div className="border-b border-gray-200">
                <div className="flex items-center px-4 overflow-x-auto">
                  {[
                    { id: 'allocate', label: 'Allocate to Invoices' },
                    { id: 'advance', label: 'Keep as Advance / Credit' },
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

                      <div className="flex items-center gap-2">
                        <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                          <Filter className="w-4 h-4" />
                          Filter: Overdue
                        </button>
                      </div>
                    </div>

                    {/* Invoices Grid */}
                    <div className="border border-gray-200 rounded-lg overflow-x-auto">
                      <table className="w-full min-w-[560px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Invoice No</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 uppercase">Due Date</th>
                            <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase">Outstanding</th>
                            <th className="px-3 py-2 text-right text-xs font-medium text-gray-600 uppercase">Allocate</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {openInvoices.map((invoice) => (
                            <tr key={invoice.id} className={invoice.overdue ? 'bg-red-50' : ''}>
                              <td className="px-3 py-2">
                                <span className="text-sm font-mono text-black">{invoice.invoiceNo}</span>
                              </td>
                              <td className="px-3 py-2">
                                <span className={`text-sm ${invoice.overdue ? 'text-red-600 font-medium' : 'text-gray-700'}`}>
                                  {invoice.dueDate}
                                </span>
                              </td>
                              <td className="px-3 py-2 text-right">
                                <span className="text-sm font-medium text-black">
                                  {invoice.outstanding.toLocaleString('en-AE', { style: 'currency', currency: 'AED', minimumFractionDigits: 0 })}
                                </span>
                              </td>
                              <td className="px-3 py-2 text-right">
                                <input
                                  type="number"
                                  value={invoice.allocate || ''}
                                  onChange={(e) => handleInvoiceAllocationChange(invoice.id, parseFloat(e.target.value) || 0)}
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
                          Unallocated amount will be kept as customer credit and can be used for future invoices.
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
                      <span className="text-sm font-medium text-black">Keep unallocated amount as customer credit</span>
                    </label>

                    {keepAsAdvance && (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Credit Type
                          </label>
                          <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                            <option>Advance Payment</option>
                            <option>Deposit</option>
                            <option>Customer Wallet</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Notes for Credit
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
                          <span className="text-sm text-gray-700">Allow auto-apply on next invoice</span>
                        </label>
                      </div>
                    )}

                    {remaining > 0 && (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="text-sm font-bold text-green-900 mb-1">
                          Credit balance created:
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
                    No allocation history yet. Post receipt to view history.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* C) Right Panel - Totals & Preview */}
          <div className="xl:col-span-3 space-y-4">
            {/* Allocation Summary */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 sticky top-24">
              <h3 className="text-sm font-bold text-black mb-4">Allocation Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Receipt Amount:</span>
                  <span className="text-sm font-medium text-black">
                    {receiptAmount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}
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

            {/* Auto-allocation Rules */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Auto-allocation Rules</h3>
              <div className="space-y-3 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                  />
                  <span className="text-gray-700">Prioritize overdue invoices</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                  />
                  <span className="text-gray-700">Respect invoice due date</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                  />
                  <span className="text-gray-700">Allow multi-outlet allocation</span>
                </label>
              </div>
            </div>

            {/* Posting Preview */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Posting Preview</h3>
              <div className="space-y-2 text-xs">
                <div className="p-2 bg-green-50 rounded">
                  <div className="text-green-700 font-medium mb-1">Dr: {formData.receivedInto || 'Bank Account'}</div>
                  <div className="text-green-900">{receiptAmount.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</div>
                </div>
                <div className="p-2 bg-red-50 rounded">
                  <div className="text-red-700 font-medium mb-1">Cr: Accounts Receivable</div>
                  <div className="text-red-900">{totalAllocated.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</div>
                </div>
                {remaining > 0 && (
                  <div className="p-2 bg-blue-50 rounded">
                    <div className="text-blue-700 font-medium mb-1">Cr: Customer Credit</div>
                    <div className="text-blue-900">{remaining.toLocaleString('en-AE', { style: 'currency', currency: 'AED' })}</div>
                  </div>
                )}
              </div>
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-start gap-2 text-xs text-gray-600">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Posted receipts are locked. Use reversal to correct.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
