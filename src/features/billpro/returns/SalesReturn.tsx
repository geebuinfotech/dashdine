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
  Clock,
  Package,
  RotateCcw,
  CreditCard,
  Wallet,
  Receipt,
  Shield,
  Lock
} from 'lucide-react';

interface SalesReturnProps {
  onBack: () => void;
}

interface ReturnLineItem {
  id: string;
  itemCode: string;
  itemName: string;
  soldQty: number;
  returnQty: number;
  previouslyReturned: number;
  unitPrice: number;
  discount: number;
  taxPercent: number;
  returnAmount: number;
  stockHandling: 'restock' | 'waste' | 'no-impact';
  notes: string;
}

interface OriginalInvoice {
  invoiceNo: string;
  date: string;
  total: number;
  paymentMode: string;
  customerName: string;
  customerTRN: string;
  customerPhone: string;
  items: any[];
  daysAgo: number;
}

export default function SalesReturn({ onBack }: SalesReturnProps) {
  const [returnMode, setReturnMode] = useState<'against-invoice' | 'without-invoice'>('against-invoice');
  const [originalInvoice, setOriginalInvoice] = useState<OriginalInvoice | null>(null);
  const [showInvoiceSearch, setShowInvoiceSearch] = useState(false);
  const [customer, setCustomer] = useState<any>(null);
  const [returnItems, setReturnItems] = useState<ReturnLineItem[]>([]);
  const [returnReason, setReturnReason] = useState('');
  const [returnNotes, setReturnNotes] = useState('');
  const [refundMethod, setRefundMethod] = useState<'cash' | 'card' | 'store-credit' | 'credit-note'>('cash');
  const [requiresApproval, setRequiresApproval] = useState(false);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  
  const invoiceSearchRef = useRef<HTMLInputElement>(null);

  // Mock invoice data
  const mockInvoices = [
    {
      invoiceNo: 'INV-2025-0542',
      date: '2025-01-05',
      total: 385.50,
      paymentMode: 'Cash',
      customerName: 'Walk-in Customer',
      customerTRN: '',
      customerPhone: '+971-50-123-4567',
      daysAgo: 2,
      items: [
        { code: 'ITM-001', name: 'Grilled Chicken Platter', qty: 2, price: 45.00, discount: 0, tax: 5 },
        { code: 'ITM-003', name: 'Fresh Orange Juice', qty: 3, price: 12.00, discount: 0, tax: 5 },
        { code: 'ITM-005', name: 'Margherita Pizza', qty: 4, price: 42.00, discount: 5, tax: 5 }
      ]
    },
    {
      invoiceNo: 'INV-2025-0538',
      date: '2025-01-04',
      total: 566.00,
      paymentMode: 'Card',
      customerName: 'Al Reef Restaurant',
      customerTRN: 'TRN12345678',
      customerPhone: '+971-50-987-6543',
      daysAgo: 3,
      items: [
        { code: 'ITM-002', name: 'Beef Biryani', qty: 5, price: 38.00, discount: 0, tax: 5 },
        { code: 'ITM-006', name: 'Seafood Pasta', qty: 6, price: 55.00, discount: 0, tax: 5 }
      ]
    }
  ];

  const returnReasons = [
    'Wrong Item Delivered',
    'Quality Issue',
    'Damaged / Defective',
    'Customer Overcharged',
    'Customer Cancellation',
    'Duplicate Order',
    'Other (Specify in Notes)'
  ];

  const handleInvoiceSelect = (invoice: any) => {
    setOriginalInvoice(invoice);
    setCustomer({
      name: invoice.customerName,
      trn: invoice.customerTRN,
      phone: invoice.customerPhone
    });
    
    // Convert invoice items to return items
    const items: ReturnLineItem[] = invoice.items.map((item: any) => ({
      id: Date.now().toString() + Math.random(),
      itemCode: item.code,
      itemName: item.name,
      soldQty: item.qty,
      returnQty: 0,
      previouslyReturned: 0,
      unitPrice: item.price,
      discount: item.discount,
      taxPercent: item.tax,
      returnAmount: 0,
      stockHandling: 'restock',
      notes: ''
    }));
    
    setReturnItems(items);
    setShowInvoiceSearch(false);
    
    // Check if approval needed based on days
    if (invoice.daysAgo > 7) {
      setRequiresApproval(true);
    }
  };

  const handleUpdateReturnItem = (index: number, field: keyof ReturnLineItem, value: any) => {
    const updated = [...returnItems];
    updated[index] = { ...updated[index], [field]: value };
    
    // Recalculate return amount
    const item = updated[index];
    const subtotal = item.returnQty * item.unitPrice;
    const discountAmount = subtotal * (item.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    const taxAmount = afterDiscount * (item.taxPercent / 100);
    item.returnAmount = afterDiscount + taxAmount;
    
    setReturnItems(updated);
  };

  const toggleRowExpansion = (itemId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedRows(newExpanded);
  };

  const handleReturnAll = () => {
    const updated = returnItems.map(item => ({
      ...item,
      returnQty: item.soldQty - item.previouslyReturned
    }));
    
    // Recalculate amounts
    updated.forEach(item => {
      const subtotal = item.returnQty * item.unitPrice;
      const discountAmount = subtotal * (item.discount / 100);
      const afterDiscount = subtotal - discountAmount;
      const taxAmount = afterDiscount * (item.taxPercent / 100);
      item.returnAmount = afterDiscount + taxAmount;
    });
    
    setReturnItems(updated);
  };

  // Calculate totals
  const returnSubtotal = returnItems.reduce((sum, item) => {
    return sum + (item.returnQty * item.unitPrice);
  }, 0);

  const totalDiscount = returnItems.reduce((sum, item) => {
    return sum + ((item.returnQty * item.unitPrice) * (item.discount / 100));
  }, 0);

  const taxableAmount = returnSubtotal - totalDiscount;

  const totalTax = returnItems.reduce((sum, item) => {
    const subtotal = item.returnQty * item.unitPrice;
    const discountAmount = subtotal * (item.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    return sum + (afterDiscount * (item.taxPercent / 100));
  }, 0);

  const netReturn = taxableAmount + totalTax;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // F2 to search invoices
    if (e.key === 'F2') {
      e.preventDefault();
      setShowInvoiceSearch(true);
      setTimeout(() => invoiceSearchRef.current?.focus(), 100);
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
        console.log('Post Return');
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
              <h1 className="text-xl font-bold text-black">Sales Return</h1>
              <p className="text-xs text-gray-500 mt-0.5">
                Return No: RET-2025-{Math.floor(Math.random() * 1000).toString().padStart(4, '0')} • {new Date().toLocaleDateString()}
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
              <span className="text-xs">F12</span> {requiresApproval ? 'Request Approval' : 'Post Return'}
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
            </div>
          </div>
        </div>
      </div>

      {/* Return Mode Strip */}
      <div className="border-b border-gray-200 bg-gray-50 px-4 sm:px-6 py-4">
        <div className="flex items-center gap-6">
          {/* Mode Toggle */}
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1 max-2xl:flex-wrap">
            <button
              onClick={() => setReturnMode('against-invoice')}
              className={`whitespace-nowrap px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                returnMode === 'against-invoice'
                  ? 'bg-[#F59E0B] text-dd-navy'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Against Invoice
            </button>
            <button
              onClick={() => setReturnMode('without-invoice')}
              className={`whitespace-nowrap px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                returnMode === 'without-invoice'
                  ? 'bg-[#F59E0B] text-dd-navy'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Without Invoice
            </button>
          </div>

          {/* Invoice Lookup */}
          {returnMode === 'against-invoice' && !originalInvoice && (
            <button
              onClick={() => setShowInvoiceSearch(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:text-black hover:border-[#F59E0B]/50 transition-colors whitespace-nowrap"
            >
              <Search className="w-4 h-4" />
              Search Invoice (F2)
            </button>
          )}

          {/* Invoice Summary */}
          {originalInvoice && (
            <div className="flex items-center gap-4 flex-1 max-2xl:flex-wrap min-w-0">
              <div className="flex items-center gap-3 px-4 py-2 bg-white border border-gray-200 rounded-lg">
                <Receipt className="w-4 h-4 text-[#F59E0B]" />
                <div>
                  <div className="text-sm font-medium text-black">{originalInvoice.invoiceNo}</div>
                  <div className="text-xs text-gray-500">
                    {originalInvoice.date} • ₹{originalInvoice.total.toFixed(2)} • {originalInvoice.paymentMode}
                  </div>
                </div>
              </div>

              <div className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                originalInvoice.daysAgo <= 7
                  ? 'bg-green-50 text-green-700'
                  : 'bg-orange-50 text-orange-700'
              }`}>
                {originalInvoice.daysAgo <= 7 ? (
                  <>
                    <CheckCircle className="w-3 h-3 inline mr-1" />
                    Within Return Window
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3 h-3 inline mr-1" />
                    Beyond 7 Days - Approval Required
                  </>
                )}
              </div>

              <button className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors flex items-center gap-1">
                <ExternalLink className="w-3 h-3" />
                View Original
              </button>

              <button
                onClick={() => {
                  setOriginalInvoice(null);
                  setReturnItems([]);
                  setCustomer(null);
                }}
                className="text-xs text-gray-500 hover:text-black transition-colors ml-auto"
              >
                Change Invoice
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3-Panel Working Area */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel - Customer & Context */}
        <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto max-h-[50vh] xl:max-h-none">
          <div className="p-4 space-y-4">
            {/* Customer Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Customer</h3>
              {customer ? (
                <div className="space-y-2">
                  <div className="text-sm font-medium text-black">{customer.name}</div>
                  {customer.trn && (
                    <div className="text-xs text-gray-500">TRN: {customer.trn}</div>
                  )}
                  {customer.phone && (
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Phone className="w-3 h-3" />
                      {customer.phone}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-xs text-gray-400 text-center py-2">
                  Select invoice or customer
                </div>
              )}
            </div>

            {/* Return Reason Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Return Reason *</h3>
              <select
                value={returnReason}
                onChange={(e) => setReturnReason(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] mb-3"
              >
                <option value="">Select reason...</option>
                {returnReasons.map((reason) => (
                  <option key={reason} value={reason}>{reason}</option>
                ))}
              </select>

              <label className="text-xs text-gray-600 mb-1.5 block">Notes</label>
              <textarea
                value={returnNotes}
                onChange={(e) => setReturnNotes(e.target.value)}
                placeholder="Add additional details..."
                rows={3}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
              />

              <button className="w-full mt-3 px-3 py-2 bg-white border border-dashed border-gray-200 rounded-lg text-xs text-gray-500 hover:border-[#F59E0B]/50 hover:text-black transition-colors flex items-center justify-center gap-2">
                <Upload className="w-3.5 h-3.5" />
                Attach Photos (Optional)
              </button>
            </div>

            {/* Policy & Controls Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Policy & Controls</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Return Type</span>
                  <span className="text-xs font-medium text-black">
                    {returnItems.some(i => i.returnQty > 0 && i.returnQty < i.soldQty) ? 'Partial' : 'Full'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Approval Required</span>
                  {requiresApproval ? (
                    <span className="text-xs px-2 py-0.5 bg-orange-50 text-orange-700 rounded-full flex items-center gap-1 whitespace-nowrap">
                      <Lock className="w-3 h-3" />
                      Yes
                    </span>
                  ) : (
                    <span className="text-xs px-2 py-0.5 bg-green-50 text-green-700 rounded-full flex items-center gap-1 whitespace-nowrap">
                      <CheckCircle className="w-3 h-3" />
                      No
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Refund Eligible</span>
                  <span className="text-xs font-medium text-green-600">Yes</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center Panel - Return Items Grid */}
        <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden min-w-0">
          {/* Tools Bar */}
          <div className="p-4 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search items..."
                    className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  Show only returnable items
                </label>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleReturnAll}
                  className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Return All
                </button>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="flex-1 overflow-auto">
            <table className="w-full min-w-[900px]">
              <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
                <tr>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">
                    Item Code
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">
                    Item Name
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">
                    Sold
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                    Return Qty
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
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">
                    Return Amt
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">
                    Stock
                  </th>
                </tr>
              </thead>
              <tbody>
                {returnItems.flatMap((item, index) => {
                  const rows = [
                    <tr key={`item-${item.id}`} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleRowExpansion(item.id)}
                            className="p-0.5 hover:bg-gray-200 rounded transition-colors"
                          >
                            {expandedRows.has(item.id) ? (
                              <ChevronDown className="w-3.5 h-3.5 text-gray-600" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
                            )}
                          </button>
                          <span className="text-xs text-gray-500 font-mono">{item.itemCode}</span>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="text-xs text-black">{item.itemName}</div>
                        {item.previouslyReturned > 0 && (
                          <div className="text-[10px] text-orange-600 mt-0.5">
                            Previously returned: {item.previouslyReturned}
                          </div>
                        )}
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-gray-600 text-right block">{item.soldQty}</span>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleUpdateReturnItem(index, 'returnQty', Math.max(0, item.returnQty - 1))}
                            className="w-6 h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded text-gray-600 transition-colors"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={item.returnQty}
                            onChange={(e) => {
                              const val = parseInt(e.target.value) || 0;
                              const max = item.soldQty - item.previouslyReturned;
                              handleUpdateReturnItem(index, 'returnQty', Math.min(max, Math.max(0, val)));
                            }}
                            className="w-12 px-2 py-1 bg-white border border-gray-200 text-xs text-black text-center focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                          />
                          <button
                            onClick={() => {
                              const max = item.soldQty - item.previouslyReturned;
                              handleUpdateReturnItem(index, 'returnQty', Math.min(max, item.returnQty + 1));
                            }}
                            className="w-6 h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded text-gray-600 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-gray-600 text-right block">₹{item.unitPrice.toFixed(2)}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-gray-600 text-right block">{item.discount}%</span>
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-gray-600 text-right block">{item.taxPercent}%</span>
                      </td>
                      <td className="p-3">
                        <span className="text-xs font-medium text-black text-right block">
                          ₹{item.returnAmount.toFixed(2)}
                        </span>
                      </td>
                      <td className="p-3">
                        <select
                          value={item.stockHandling}
                          onChange={(e) => handleUpdateReturnItem(index, 'stockHandling', e.target.value)}
                          className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="restock">Restock</option>
                          <option value="waste">Waste</option>
                          <option value="no-impact">No Stock Impact</option>
                        </select>
                      </td>
                    </tr>
                  ];

                  // Expandable notes row
                  if (expandedRows.has(item.id)) {
                    rows.push(
                      <tr key={`notes-${item.id}`} className="bg-gray-50 border-b border-gray-100">
                        <td colSpan={9} className="p-4">
                          <div className="flex items-start gap-3">
                            <FileText className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <label className="text-xs font-medium text-gray-600 mb-2 block">
                                Item-Specific Notes
                              </label>
                              <textarea
                                value={item.notes}
                                onChange={(e) => handleUpdateReturnItem(index, 'notes', e.target.value)}
                                placeholder="Add notes specific to this item return..."
                                rows={2}
                                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                              />
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  }

                  return rows;
                })}

                {returnItems.length === 0 && (
                  <tr>
                    <td colSpan={9} className="p-4 sm:p-6 lg:p-8 text-center">
                      <div className="text-gray-400 mb-2">No items loaded</div>
                      <div className="text-xs text-gray-400">
                        {returnMode === 'against-invoice' 
                          ? 'Select an invoice to load items'
                          : 'Add items manually'}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel - Totals & Refund */}
        <div className="w-full xl:w-80 border-t xl:border-t-0 xl:border-l border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Totals Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Return Summary</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">Return Subtotal</span>
                  <span className="text-sm text-black">₹{returnSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">Discount Reversal</span>
                  <span className="text-sm text-[#F59E0B]">-₹{totalDiscount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-t border-gray-200 pt-2">
                  <span className="text-xs text-gray-600">Taxable Amount</span>
                  <span className="text-sm text-black">₹{taxableAmount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">VAT Reversal (5%)</span>
                  <span className="text-sm text-black">₹{totalTax.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-t border-gray-200 mt-2">
                  <span className="text-sm font-semibold text-black">Net Return</span>
                  <span className="text-lg font-bold text-[#F59E0B]">₹{netReturn.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Refund Method Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Refund / Credit Method</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setRefundMethod('cash')}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    refundMethod === 'cash'
                      ? 'border-[#F59E0B] bg-[#F59E0B]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Wallet className={`w-4 h-4 ${refundMethod === 'cash' ? 'text-[#F59E0B]' : 'text-gray-400'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-black">Refund to Cash</div>
                      <div className="text-xs text-gray-500">Immediate refund</div>
                    </div>
                    {refundMethod === 'cash' && (
                      <Check className="w-4 h-4 text-[#F59E0B]" />
                    )}
                  </div>
                </button>

                <button
                  onClick={() => setRefundMethod('card')}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    refundMethod === 'card'
                      ? 'border-[#F59E0B] bg-[#F59E0B]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className={`w-4 h-4 ${refundMethod === 'card' ? 'text-[#F59E0B]' : 'text-gray-400'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-black">Refund to Card</div>
                      <div className="text-xs text-gray-500">2-5 business days</div>
                    </div>
                    {refundMethod === 'card' && (
                      <Check className="w-4 h-4 text-[#F59E0B]" />
                    )}
                  </div>
                </button>

                <button
                  onClick={() => setRefundMethod('store-credit')}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    refundMethod === 'store-credit'
                      ? 'border-[#F59E0B] bg-[#F59E0B]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Package className={`w-4 h-4 ${refundMethod === 'store-credit' ? 'text-[#F59E0B]' : 'text-gray-400'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-black">Store Credit</div>
                      <div className="text-xs text-gray-500">Customer balance</div>
                    </div>
                    {refundMethod === 'store-credit' && (
                      <Check className="w-4 h-4 text-[#F59E0B]" />
                    )}
                  </div>
                </button>

                <button
                  onClick={() => setRefundMethod('credit-note')}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    refundMethod === 'credit-note'
                      ? 'border-[#F59E0B] bg-[#F59E0B]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Receipt className={`w-4 h-4 ${refundMethod === 'credit-note' ? 'text-[#F59E0B]' : 'text-gray-400'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-black">Credit Note (B2B)</div>
                      <div className="text-xs text-gray-500">For account customers</div>
                    </div>
                    {refundMethod === 'credit-note' && (
                      <Check className="w-4 h-4 text-[#F59E0B]" />
                    )}
                  </div>
                </button>
              </div>
            </div>

            {/* Approval Status Card */}
            {requiresApproval && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-orange-900 mb-1">Approval Required</h3>
                    <p className="text-xs text-orange-700 mb-3">
                      This return requires manager approval due to policy restrictions.
                    </p>
                    <button
                      onClick={() => setShowApprovalModal(true)}
                      className="w-full px-3 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors"
                    >
                      Request Approval
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Audit Preview Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Post Preview</h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-start gap-2 text-gray-600">
                  <Check className="w-3.5 h-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                  Stock entries will be created
                </div>
                <div className="flex items-start gap-2 text-gray-600">
                  <Check className="w-3.5 h-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                  Credit note will be generated
                </div>
                <div className="flex items-start gap-2 text-gray-600">
                  <Check className="w-3.5 h-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                  Customer balance will be updated
                </div>
                <div className="flex items-start gap-2 text-gray-600">
                  <Check className="w-3.5 h-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                  VAT returns updated
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500">
                Created by: Admin • {new Date().toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Invoice Search Modal */}
      {showInvoiceSearch && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-gray-200 w-full max-w-2xl shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
              <h3 className="text-lg font-semibold text-black min-w-0">Select Invoice for Return</h3>
              <button
                onClick={() => setShowInvoiceSearch(false)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  ref={invoiceSearchRef}
                  type="text"
                  placeholder="Search by invoice no, customer phone, or scan QR..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {mockInvoices.map((invoice) => (
                  <button
                    key={invoice.invoiceNo}
                    onClick={() => handleInvoiceSelect(invoice)}
                    className="w-full p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left border border-gray-200 hover:border-[#F59E0B]/50"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-medium text-black mb-0.5">{invoice.invoiceNo}</div>
                        <div className="text-xs text-gray-500">{invoice.customerName}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-[#F59E0B]">₹{invoice.total.toFixed(2)}</div>
                        <div className={`text-xs px-2 py-0.5 rounded-full mt-1 ${
                          invoice.daysAgo <= 7
                            ? 'bg-green-50 text-green-700'
                            : 'bg-orange-50 text-orange-700'
                        }`}>
                          {invoice.daysAgo} days ago
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500 max-sm:flex-wrap">
                      <span>{invoice.date}</span>
                      <span>•</span>
                      <span>{invoice.paymentMode}</span>
                      <span>•</span>
                      <span>{invoice.items.length} items</span>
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
                    This return requires approval because it's beyond the standard return window.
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
                  console.log('Approved & Post Return');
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
