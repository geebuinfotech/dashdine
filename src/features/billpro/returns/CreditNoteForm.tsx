import { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Search,
  Plus,
  X,
  Save,
  Printer,
  Mail,
  MessageCircle,
  User,
  Phone,
  MapPin,
  AlertCircle,
  Check,
  FileText,
  Trash2,
  ChevronDown,
  ChevronRight,
  Upload,
  ExternalLink,
  AlertTriangle,
  CheckCircle,
  Lock,
  Shield,
  Receipt,
  RotateCcw,
  DollarSign,
  Building2,
  CreditCard,
  Wallet,
  TrendingDown,
  FileCheck,
  Download
} from 'lucide-react';

interface CreditNoteFormProps {
  onBack: () => void;
}

interface CreditLine {
  id: string;
  lineType: 'item' | 'charge' | 'adjustment';
  description: string;
  qty: number;
  unitPrice: number;
  discount: number;
  taxPercent: number;
  taxAmount: number;
  lineTotal: number;
  reference: string;
}

interface InvoiceAllocation {
  invoiceNo: string;
  date: string;
  outstanding: number;
  allocated: number;
}

interface SourceDocument {
  type: 'invoice' | 'return';
  docNo: string;
  date: string;
  total: number;
  customerName: string;
  customerTRN: string;
  customerPhone: string;
  items: any[];
}

export default function CreditNoteForm({ onBack }: CreditNoteFormProps) {
  const [creditMode, setCreditMode] = useState<'against-invoice' | 'against-return' | 'unapplied'>('against-invoice');
  const [sourceDoc, setSourceDoc] = useState<SourceDocument | null>(null);
  const [showSourceSearch, setShowSourceSearch] = useState(false);
  const [customer, setCustomer] = useState<any>(null);
  const [creditLines, setCreditLines] = useState<CreditLine[]>([]);
  const [reason, setReason] = useState('');
  const [reasonNotes, setReasonNotes] = useState('');
  const [allocationType, setAllocationType] = useState<'apply-to-invoices' | 'customer-credit'>('apply-to-invoices');
  const [invoiceAllocations, setInvoiceAllocations] = useState<InvoiceAllocation[]>([]);
  const [requiresApproval, setRequiresApproval] = useState(false);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<'draft' | 'posted' | 'partially-applied' | 'fully-applied' | 'cancelled'>('draft');

  const sourceSearchRef = useRef<HTMLInputElement>(null);

  // Mock source documents
  const mockInvoices = [
    {
      type: 'invoice' as const,
      docNo: 'INV-2025-0542',
      date: '2025-01-05',
      total: 385.50,
      customerName: 'Al Reef Restaurant',
      customerTRN: 'TRN12345678',
      customerPhone: '+971-50-123-4567',
      items: [
        { code: 'ITM-001', name: 'Grilled Chicken Platter', qty: 2, price: 45.00, discount: 0, tax: 5 },
        { code: 'ITM-003', name: 'Fresh Orange Juice', qty: 3, price: 12.00, discount: 0, tax: 5 }
      ]
    },
    {
      type: 'return' as const,
      docNo: 'RET-2025-0015',
      date: '2025-01-06',
      total: 168.00,
      customerName: 'Marina Food Supply',
      customerTRN: 'TRN87654321',
      customerPhone: '+971-50-987-6543',
      items: [
        { code: 'ITM-002', name: 'Beef Biryani', qty: 2, price: 38.00, discount: 0, tax: 5 }
      ]
    }
  ];

  const mockOutstandingInvoices = [
    { invoiceNo: 'INV-2025-0540', date: '2025-01-03', outstanding: 450.00, allocated: 0 },
    { invoiceNo: 'INV-2025-0538', date: '2025-01-02', outstanding: 320.50, allocated: 0 },
    { invoiceNo: 'INV-2025-0535', date: '2025-01-01', outstanding: 185.75, allocated: 0 }
  ];

  const reasonOptions = [
    'Overcharge / Billing Error',
    'Price Correction',
    'Quality Issue',
    'Delivery Issue / Missing Items',
    'Promotional Adjustment',
    'Duplicate Billing',
    'Return Processing',
    'Other (Specify in Notes)'
  ];

  const handleSourceSelect = (doc: any) => {
    setSourceDoc(doc);
    setCustomer({
      name: doc.customerName,
      trn: doc.customerTRN,
      phone: doc.customerPhone
    });

    // Auto-populate credit lines from source document
    const lines: CreditLine[] = doc.items.map((item: any) => {
      const subtotal = item.qty * item.price;
      const discountAmount = subtotal * (item.discount / 100);
      const afterDiscount = subtotal - discountAmount;
      const taxAmount = afterDiscount * (item.tax / 100);
      
      return {
        id: Date.now().toString() + Math.random(),
        lineType: 'item' as const,
        description: item.name,
        qty: item.qty,
        unitPrice: item.price,
        discount: item.discount,
        taxPercent: item.tax,
        taxAmount: taxAmount,
        lineTotal: afterDiscount + taxAmount,
        reference: item.code
      };
    });

    setCreditLines(lines);
    setShowSourceSearch(false);

    // Set up invoice allocations if customer has outstanding invoices
    if (customer && allocationType === 'apply-to-invoices') {
      setInvoiceAllocations(mockOutstandingInvoices.map(inv => ({ ...inv, allocated: 0 })));
    }
  };

  const handleAddLine = () => {
    const newLine: CreditLine = {
      id: Date.now().toString(),
      lineType: 'item',
      description: '',
      qty: 1,
      unitPrice: 0,
      discount: 0,
      taxPercent: 5,
      taxAmount: 0,
      lineTotal: 0,
      reference: ''
    };
    setCreditLines([...creditLines, newLine]);
  };

  const handleUpdateLine = (index: number, field: keyof CreditLine, value: any) => {
    const updated = [...creditLines];
    updated[index] = { ...updated[index], [field]: value };

    // Recalculate amounts
    const line = updated[index];
    const subtotal = line.qty * line.unitPrice;
    const discountAmount = subtotal * (line.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    line.taxAmount = afterDiscount * (line.taxPercent / 100);
    line.lineTotal = afterDiscount + line.taxAmount;

    setCreditLines(updated);
  };

  const handleRemoveLine = (index: number) => {
    setCreditLines(creditLines.filter((_, i) => i !== index));
  };

  const toggleRowExpansion = (lineId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(lineId)) {
      newExpanded.delete(lineId);
    } else {
      newExpanded.add(lineId);
    }
    setExpandedRows(newExpanded);
  };

  const handleUpdateAllocation = (index: number, amount: number) => {
    const updated = [...invoiceAllocations];
    updated[index].allocated = Math.min(amount, updated[index].outstanding);
    setInvoiceAllocations(updated);
  };

  const handleAutoAllocate = () => {
    let remaining = netCredit;
    const updated = invoiceAllocations.map(inv => {
      if (remaining <= 0) return { ...inv, allocated: 0 };
      
      const allocate = Math.min(inv.outstanding, remaining);
      remaining -= allocate;
      return { ...inv, allocated: allocate };
    });
    setInvoiceAllocations(updated);
  };

  // Calculate totals
  const subtotalCredit = creditLines.reduce((sum, line) => {
    return sum + (line.qty * line.unitPrice * (1 - line.discount / 100));
  }, 0);

  const totalTax = creditLines.reduce((sum, line) => sum + line.taxAmount, 0);
  const netCredit = subtotalCredit + totalTax;

  const totalAllocated = invoiceAllocations.reduce((sum, inv) => sum + inv.allocated, 0);
  const unappliedAmount = netCredit - totalAllocated;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // F2 to search source docs
    if (e.key === 'F2') {
      e.preventDefault();
      setShowSourceSearch(true);
      setTimeout(() => sourceSearchRef.current?.focus(), 100);
    }

    // F9 to save draft
    if (e.key === 'F9') {
      e.preventDefault();
      console.log('Save Draft');
    }

    // F12 to post
    if (e.key === 'F12') {
      e.preventDefault();
      if (requiresApproval) {
        setShowApprovalModal(true);
      } else {
        console.log('Post Credit Note');
      }
    }
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto" onKeyDown={handleKeyDown} tabIndex={0}>
      {/* Header Bar */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">Credit Note</h1>
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                CN-2025-{Math.floor(Math.random() * 1000).toString().padStart(4, '0')} • {new Date().toLocaleDateString()}
                <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  status === 'draft' ? 'bg-gray-100 text-gray-700' :
                  status === 'posted' ? 'bg-green-100 text-green-700' :
                  status === 'partially-applied' ? 'bg-blue-100 text-blue-700' :
                  status === 'fully-applied' ? 'bg-purple-100 text-purple-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {status.toUpperCase().replace(/-/g, ' ')}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap">
              <span className="text-xs">F9</span> Save Draft
            </button>
            <button
              onClick={() => requiresApproval ? setShowApprovalModal(true) : console.log('Post')}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
            >
              <span className="text-xs">F12</span> {requiresApproval ? 'Request Approval' : 'Post Credit Note'}
            </button>
            <div className="flex items-center gap-1 ml-2 max-2xl:flex-wrap">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Print">
                <Printer className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Email">
                <Mail className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="WhatsApp">
                <MessageCircle className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Export PDF">
                <Download className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mode + Reference Strip */}
      <div className="border-b border-gray-200 bg-gray-50 px-4 sm:px-6 py-4">
        <div className="flex items-center gap-6">
          {/* Mode Toggle */}
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1 max-2xl:flex-wrap">
            <button
              onClick={() => setCreditMode('against-invoice')}
              className={`whitespace-nowrap px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                creditMode === 'against-invoice'
                  ? 'bg-[#F59E0B] text-dd-navy'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Against Invoice
            </button>
            <button
              onClick={() => setCreditMode('against-return')}
              className={`whitespace-nowrap px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                creditMode === 'against-return'
                  ? 'bg-[#F59E0B] text-dd-navy'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Against Return
            </button>
            <button
              onClick={() => setCreditMode('unapplied')}
              className={`whitespace-nowrap px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                creditMode === 'unapplied'
                  ? 'bg-[#F59E0B] text-dd-navy'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Unapplied
            </button>
          </div>

          {/* Source Lookup */}
          {creditMode !== 'unapplied' && !sourceDoc && (
            <button
              onClick={() => setShowSourceSearch(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:text-black hover:border-[#F59E0B]/50 transition-colors whitespace-nowrap"
            >
              <Search className="w-4 h-4" />
              Search {creditMode === 'against-invoice' ? 'Invoice' : 'Return'} (F2)
            </button>
          )}

          {/* Source Summary */}
          {sourceDoc && (
            <div className="flex items-center gap-4 flex-1 max-2xl:flex-wrap min-w-0">
              <div className="flex items-center gap-3 px-4 py-2 bg-white border border-gray-200 rounded-lg max-2xl:flex-wrap">
                {sourceDoc.type === 'invoice' ? (
                  <Receipt className="w-4 h-4 text-[#F59E0B]" />
                ) : (
                  <RotateCcw className="w-4 h-4 text-[#F59E0B]" />
                )}
                <div>
                  <div className="text-sm font-medium text-black">{sourceDoc.docNo}</div>
                  <div className="text-xs text-gray-500">
                    {sourceDoc.date} • ₹{sourceDoc.total.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 px-4 py-2 bg-white border border-gray-200 rounded-lg">
                <Building2 className="w-4 h-4 text-gray-400" />
                <div>
                  <div className="text-sm font-medium text-black">{sourceDoc.customerName}</div>
                  {sourceDoc.customerTRN && (
                    <div className="text-xs text-gray-500">TRN: {sourceDoc.customerTRN}</div>
                  )}
                </div>
              </div>

              <button className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors flex items-center gap-1">
                <ExternalLink className="w-3 h-3" />
                View Source
              </button>

              <button
                onClick={() => {
                  setSourceDoc(null);
                  setCreditLines([]);
                  setCustomer(null);
                }}
                className="text-xs text-gray-500 hover:text-black transition-colors ml-auto"
              >
                Change Source
              </button>
            </div>
          )}

          {creditMode === 'unapplied' && (
            <div className="flex items-center gap-3 px-4 py-2 bg-orange-50 border border-orange-200 rounded-lg">
              <AlertTriangle className="w-4 h-4 text-orange-600" />
              <span className="text-xs font-medium text-orange-900">
                Unapplied credit requires manager approval
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 3-Panel Working Area */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel - Customer & Reason */}
        <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto max-h-[50vh] xl:max-h-none">
          <div className="p-4 space-y-4">
            {/* Customer Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Customer *</h3>
              {customer ? (
                <div className="space-y-2">
                  <div className="text-sm font-medium text-black">{customer.name}</div>
                  {customer.trn && (
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <FileCheck className="w-3 h-3" />
                      TRN: {customer.trn}
                    </div>
                  )}
                  {customer.phone && (
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Phone className="w-3 h-3" />
                      {customer.phone}
                    </div>
                  )}
                </div>
              ) : (
                <button className="w-full px-3 py-2 bg-white border border-dashed border-gray-200 rounded-lg text-xs text-gray-500 hover:border-[#F59E0B]/50 hover:text-black transition-colors">
                  <User className="w-4 h-4 mx-auto mb-1" />
                  Select Customer
                </button>
              )}
            </div>

            {/* Reason Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Credit Reason *</h3>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] mb-3"
              >
                <option value="">Select reason...</option>
                {reasonOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>

              <label className="text-xs text-gray-600 mb-1.5 block">Notes</label>
              <textarea
                value={reasonNotes}
                onChange={(e) => setReasonNotes(e.target.value)}
                placeholder="Add detailed explanation..."
                rows={3}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
              />

              <button className="w-full mt-3 px-3 py-2 bg-white border border-dashed border-gray-200 rounded-lg text-xs text-gray-500 hover:border-[#F59E0B]/50 hover:text-black transition-colors flex items-center justify-center gap-2">
                <Upload className="w-3.5 h-3.5" />
                Attach Evidence (Optional)
              </button>
            </div>

            {/* Approval Status Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Approval Status</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Manager Approval</span>
                  {requiresApproval || creditMode === 'unapplied' ? (
                    <span className="text-xs px-2 py-0.5 bg-orange-50 text-orange-700 rounded-full flex items-center gap-1 whitespace-nowrap">
                      <Lock className="w-3 h-3" />
                      Required
                    </span>
                  ) : (
                    <span className="text-xs px-2 py-0.5 bg-green-50 text-green-700 rounded-full flex items-center gap-1 whitespace-nowrap">
                      <CheckCircle className="w-3 h-3" />
                      Not Required
                    </span>
                  )}
                </div>
                {(requiresApproval || creditMode === 'unapplied') && (
                  <button
                    onClick={() => setShowApprovalModal(true)}
                    className="w-full px-3 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-xs font-medium rounded-lg transition-colors mt-2"
                  >
                    Request Approval
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Center Panel - Credit Lines Grid */}
        <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden min-w-0">
          {/* Tools Bar */}
          <div className="p-4 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <button
                  onClick={handleAddLine}
                  className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Line
                </button>
                <div className="h-4 w-px bg-gray-200" />
                <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                  <input type="checkbox" className="rounded" defaultChecked />
                  Auto-calc from source
                </label>
              </div>

              <div className="text-xs text-gray-500">
                {creditLines.length} line{creditLines.length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>

          {/* Lines Table */}
          <div className="flex-1 overflow-auto">
            <table className="w-full min-w-[900px]">
              <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
                <tr>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                    Type
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">
                    Description
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">
                    Qty
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                    Unit Price
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">
                    Disc %
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">
                    Tax %
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                    Tax Amt
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">
                    Line Total
                  </th>
                  <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-16">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {creditLines.map((line, index) => (
                  <tr key={line.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-3">
                      <select
                        value={line.lineType}
                        onChange={(e) => handleUpdateLine(index, 'lineType', e.target.value)}
                        className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="item">Item</option>
                        <option value="charge">Charge</option>
                        <option value="adjustment">Adjust</option>
                      </select>
                    </td>
                    <td className="p-3">
                      <input
                        type="text"
                        value={line.description}
                        onChange={(e) => handleUpdateLine(index, 'description', e.target.value)}
                        placeholder="Enter description..."
                        className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        value={line.qty}
                        onChange={(e) => handleUpdateLine(index, 'qty', parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        step="0.01"
                        value={line.unitPrice}
                        onChange={(e) => handleUpdateLine(index, 'unitPrice', parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        value={line.discount}
                        onChange={(e) => handleUpdateLine(index, 'discount', parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        value={line.taxPercent}
                        onChange={(e) => handleUpdateLine(index, 'taxPercent', parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                      />
                    </td>
                    <td className="p-3">
                      <span className="text-xs text-gray-600 text-right block">₹{line.taxAmount.toFixed(2)}</span>
                    </td>
                    <td className="p-3">
                      <span className="text-xs font-medium text-[#F59E0B] text-right block">
                        ₹{line.lineTotal.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => handleRemoveLine(index)}
                        className="p-1.5 hover:bg-red-50 rounded transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-600" />
                      </button>
                    </td>
                  </tr>
                ))}

                {creditLines.length === 0 && (
                  <tr>
                    <td colSpan={9} className="p-4 sm:p-6 lg:p-8 text-center">
                      <div className="text-gray-400 mb-2">No credit lines</div>
                      <button
                        onClick={handleAddLine}
                        className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors"
                      >
                        + Add first line
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Bottom Tabs */}
          <div className="border-t border-gray-200 bg-gray-50 px-4 py-2">
            <div className="flex items-center gap-4 text-xs max-2xl:flex-wrap">
              <button className="px-3 py-1.5 bg-white border border-gray-200 rounded text-gray-700 font-medium whitespace-nowrap">
                Tax Breakdown
              </button>
              <button className="px-3 py-1.5 text-gray-500 hover:text-black transition-colors whitespace-nowrap">
                Allocation
              </button>
              <button className="px-3 py-1.5 text-gray-500 hover:text-black transition-colors whitespace-nowrap">
                History
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel - Totals & Allocation */}
        <div className="w-full xl:w-96 border-t xl:border-t-0 xl:border-l border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Totals Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Credit Totals</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">Subtotal</span>
                  <span className="text-sm text-black">₹{subtotalCredit.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">VAT Reversal (5%)</span>
                  <span className="text-sm text-black">₹{totalTax.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-t border-gray-200 mt-2">
                  <span className="text-sm font-semibold text-black">Net Credit</span>
                  <span className="text-lg font-bold text-[#F59E0B]">₹{netCredit.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Allocation Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Apply / Allocate Credit</h3>
              
              {/* Allocation Mode */}
              <div className="space-y-2 mb-4">
                <button
                  onClick={() => setAllocationType('apply-to-invoices')}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    allocationType === 'apply-to-invoices'
                      ? 'border-[#F59E0B] bg-[#F59E0B]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Receipt className={`w-4 h-4 ${allocationType === 'apply-to-invoices' ? 'text-[#F59E0B]' : 'text-gray-400'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-black">Apply to Invoices</div>
                      <div className="text-xs text-gray-500">Reduce AR balance</div>
                    </div>
                    {allocationType === 'apply-to-invoices' && (
                      <Check className="w-4 h-4 text-[#F59E0B]" />
                    )}
                  </div>
                </button>

                <button
                  onClick={() => setAllocationType('customer-credit')}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    allocationType === 'customer-credit'
                      ? 'border-[#F59E0B] bg-[#F59E0B]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Wallet className={`w-4 h-4 ${allocationType === 'customer-credit' ? 'text-[#F59E0B]' : 'text-gray-400'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-black">Customer Credit Balance</div>
                      <div className="text-xs text-gray-500">Store as credit liability</div>
                    </div>
                    {allocationType === 'customer-credit' && (
                      <Check className="w-4 h-4 text-[#F59E0B]" />
                    )}
                  </div>
                </button>
              </div>

              {/* Invoice Allocation Table */}
              {allocationType === 'apply-to-invoices' && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-gray-700">Outstanding Invoices</span>
                    <button
                      onClick={handleAutoAllocate}
                      className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors"
                    >
                      Auto-allocate
                    </button>
                  </div>
                  
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {invoiceAllocations.map((inv, index) => (
                      <div key={inv.invoiceNo} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <div className="text-xs font-medium text-black">{inv.invoiceNo}</div>
                            <div className="text-[10px] text-gray-500">{inv.date}</div>
                          </div>
                          <div className="text-xs font-medium text-gray-700">
                            ₹{inv.outstanding.toFixed(2)}
                          </div>
                        </div>
                        <input
                          type="number"
                          step="0.01"
                          value={inv.allocated}
                          onChange={(e) => handleUpdateAllocation(index, parseFloat(e.target.value) || 0)}
                          placeholder="Allocate amount..."
                          className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-600">Total Allocated</span>
                      <span className="font-medium text-black">₹{totalAllocated.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Unapplied</span>
                      <span className={`font-medium ${unappliedAmount > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                        ₹{unappliedAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Posting Preview Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">LedgerOne Posting Preview</h3>
              <div className="space-y-2">
                <div className="text-xs text-gray-700 font-medium mb-2">Journal Entries:</div>
                
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-start gap-2">
                    <TrendingDown className="w-3 h-3 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-gray-900">Dr: Sales Returns / Contra</div>
                      <div className="text-gray-500">₹{subtotalCredit.toFixed(2)}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2">
                    <TrendingDown className="w-3 h-3 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-gray-900">Dr: VAT Output Payable</div>
                      <div className="text-gray-500">₹{totalTax.toFixed(2)}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Check className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-gray-900">
                        Cr: {allocationType === 'apply-to-invoices' ? 'Accounts Receivable' : 'Customer Credit Liability'}
                      </div>
                      <div className="text-gray-500">₹{netCredit.toFixed(2)}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200 space-y-1.5 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <Check className="w-3 h-3 text-green-600" />
                    Stock impact: None (handled by return doc)
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3 h-3 text-green-600" />
                    VAT return updated
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3 h-3 text-green-600" />
                    Customer statement updated
                  </div>
                </div>
              </div>
            </div>

            {/* Audit Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-2">Audit Trail</h3>
              <div className="text-xs text-gray-500 space-y-1">
                <div>Created by: Admin</div>
                <div>Created: {new Date().toLocaleString()}</div>
                {sourceDoc && (
                  <div className="mt-2 pt-2 border-t border-gray-200">
                    <div className="text-gray-700 font-medium mb-1">Linked Documents:</div>
                    <div className="text-[#F59E0B]">{sourceDoc.docNo}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Source Search Modal */}
      {showSourceSearch && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-gray-200 w-full max-w-2xl shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
              <h3 className="text-lg font-semibold text-black min-w-0">
                Select {creditMode === 'against-invoice' ? 'Invoice' : 'Return'} for Credit Note
              </h3>
              <button
                onClick={() => setShowSourceSearch(false)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  ref={sourceSearchRef}
                  type="text"
                  placeholder={`Search by ${creditMode === 'against-invoice' ? 'invoice' : 'return'} no, customer phone, or scan QR...`}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {mockInvoices
                  .filter(doc => doc.type === (creditMode === 'against-invoice' ? 'invoice' : 'return'))
                  .map((doc) => (
                    <button
                      key={doc.docNo}
                      onClick={() => handleSourceSelect(doc)}
                      className="w-full p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left border border-gray-200 hover:border-[#F59E0B]/50"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="text-sm font-medium text-black mb-0.5">{doc.docNo}</div>
                          <div className="text-xs text-gray-500">{doc.customerName}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-[#F59E0B]">₹{doc.total.toFixed(2)}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-500 max-sm:flex-wrap">
                        <span>{doc.date}</span>
                        <span>•</span>
                        <span>{doc.items.length} items</span>
                        {doc.customerTRN && (
                          <>
                            <span>•</span>
                            <span>TRN: {doc.customerTRN}</span>
                          </>
                        )}
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Approval Modal */}
      {showApprovalModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-gray-200 w-full max-w-md shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-black">Manager Approval Required</h3>
            </div>

            <div className="p-4 sm:p-6">
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-orange-900">
                    {creditMode === 'unapplied' 
                      ? 'Unapplied credit notes require manager approval for audit compliance.'
                      : 'This credit note requires approval based on company policy.'}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-black mb-2 block">Manager PIN</label>
                  <input
                    type="password"
                    placeholder="Enter 4-digit PIN"
                    maxLength={4}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-center text-2xl font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-black mb-2 block">Approval Note</label>
                  <textarea
                    placeholder="Optional approval comments..."
                    rows={3}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 flex items-center gap-2 max-sm:flex-wrap">
              <button
                onClick={() => setShowApprovalModal(false)}
                className="flex-1 px-4 py-2.5 bg-white border border-gray-200 text-black text-sm font-medium rounded-lg hover:border-gray-300 transition-colors whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowApprovalModal(false);
                  setRequiresApproval(false);
                  console.log('Approved & Post Credit Note');
                }}
                className="flex-1 px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
              >
                Approve & Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
