import { useState, useRef } from 'react';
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
  Building2,
  AlertCircle,
  Check,
  FileText,
  Upload,
  DollarSign,
  CreditCard,
  Wallet,
  FileCheck,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingDown,
  TrendingUp,
  Lock,
  Shield,
  Calendar,
  Hash,
  RefreshCw
} from 'lucide-react';

interface ReceiptFormProps {
  onBack: () => void;
}

interface InvoiceAllocation {
  invoiceNo: string;
  date: string;
  dueDate: string;
  outstanding: number;
  allocated: number;
}

interface Customer {
  id: string;
  name: string;
  trn: string;
  phone: string;
  email: string;
  totalOutstanding: number;
  aging: {
    current: number;
    days30: number;
    days60: number;
    days90: number;
  };
  creditBalance: number;
  onCreditHold: boolean;
}

export default function ReceiptForm({ onBack }: ReceiptFormProps) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [showCustomerSearch, setShowCustomerSearch] = useState(false);
  const [paymentMode, setPaymentMode] = useState<'cash' | 'card' | 'bank-transfer' | 'cheque' | 'wallet'>('cash');
  const [receiptAmount, setReceiptAmount] = useState<number>(0);
  const [reference, setReference] = useState('');
  const [notes, setNotes] = useState('');
  const [invoiceAllocations, setInvoiceAllocations] = useState<InvoiceAllocation[]>([]);
  const [autoAllocate, setAutoAllocate] = useState<'oldest' | 'highest' | 'manual'>('oldest');
  const [filterInvoices, setFilterInvoices] = useState<'all' | 'open' | 'overdue'>('all');
  const [keepAsCredit, setKeepAsCredit] = useState(true);
  const [status, setStatus] = useState<'draft' | 'posted' | 'cheque-pending' | 'cleared' | 'bounced'>('draft');

  // Cheque specific fields
  const [chequeNo, setChequeNo] = useState('');
  const [chequeBank, setChequeBank] = useState('');
  const [chequeDueDate, setChequeDueDate] = useState('');

  // Card specific fields
  const [cardTerminal, setCardTerminal] = useState('');
  const [authCode, setAuthCode] = useState('');

  // Bank transfer specific fields
  const [bankAccount, setBankAccount] = useState('');
  const [bankReference, setBankReference] = useState('');

  const customerSearchRef = useRef<HTMLInputElement>(null);

  // Mock customers
  const mockCustomers: Customer[] = [
    {
      id: '1',
      name: 'Al Reef Restaurant',
      trn: 'TRN12345678',
      phone: '+971-50-123-4567',
      email: 'accounts@alreef.ae',
      totalOutstanding: 3250.50,
      aging: {
        current: 1500.00,
        days30: 850.50,
        days60: 600.00,
        days90: 300.00
      },
      creditBalance: 0,
      onCreditHold: false
    },
    {
      id: '2',
      name: 'Marina Food Supply',
      trn: 'TRN87654321',
      phone: '+971-50-987-6543',
      email: 'billing@marinafood.ae',
      totalOutstanding: 5680.75,
      aging: {
        current: 2200.00,
        days30: 1480.75,
        days60: 1200.00,
        days90: 800.00
      },
      creditBalance: 250.00,
      onCreditHold: true
    }
  ];

  // Mock outstanding invoices
  const mockInvoices = [
    { invoiceNo: 'INV-2025-0540', date: '2025-01-03', dueDate: '2025-02-02', outstanding: 450.00, allocated: 0 },
    { invoiceNo: 'INV-2025-0538', date: '2025-01-02', dueDate: '2025-02-01', outstanding: 320.50, allocated: 0 },
    { invoiceNo: 'INV-2025-0535', date: '2025-01-01', dueDate: '2025-01-31', outstanding: 185.75, allocated: 0 },
    { invoiceNo: 'INV-2025-0530', date: '2024-12-28', dueDate: '2025-01-27', outstanding: 680.25, allocated: 0 },
    { invoiceNo: 'INV-2025-0525', date: '2024-12-25', dueDate: '2025-01-24', outstanding: 1250.00, allocated: 0 }
  ];

  const handleCustomerSelect = (cust: Customer) => {
    setCustomer(cust);
    setInvoiceAllocations(mockInvoices.map(inv => ({ ...inv, allocated: 0 })));
    setShowCustomerSearch(false);
  };

  const handleUpdateAllocation = (index: number, amount: number) => {
    const updated = [...invoiceAllocations];
    updated[index].allocated = Math.min(amount, updated[index].outstanding);
    setInvoiceAllocations(updated);
  };

  const handleAllocateFull = (index: number) => {
    const updated = [...invoiceAllocations];
    const remaining = receiptAmount - totalAllocated;
    updated[index].allocated = Math.min(updated[index].outstanding, remaining + updated[index].allocated);
    setInvoiceAllocations(updated);
  };

  const handleAllocateRemaining = () => {
    let remaining = receiptAmount;
    const updated = invoiceAllocations.map(inv => {
      if (remaining <= 0) return { ...inv, allocated: 0 };
      
      const allocate = Math.min(inv.outstanding, remaining);
      remaining -= allocate;
      return { ...inv, allocated: allocate };
    });
    setInvoiceAllocations(updated);
  };

  const handleClearAllocation = (index: number) => {
    const updated = [...invoiceAllocations];
    updated[index].allocated = 0;
    setInvoiceAllocations(updated);
  };

  const handleAutoAllocate = () => {
    if (autoAllocate === 'manual') return;

    let remaining = receiptAmount;
    const sorted = [...invoiceAllocations].sort((a, b) => {
      if (autoAllocate === 'oldest') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      } else {
        return b.outstanding - a.outstanding;
      }
    });

    const allocated = sorted.map(inv => {
      if (remaining <= 0) return { ...inv, allocated: 0 };
      
      const allocate = Math.min(inv.outstanding, remaining);
      remaining -= allocate;
      return { ...inv, allocated: allocate };
    });

    // Resort back to original order (by invoice no)
    const resorted = invoiceAllocations.map(original => {
      const found = allocated.find(a => a.invoiceNo === original.invoiceNo);
      return found || original;
    });

    setInvoiceAllocations(resorted);
  };

  // Calculate totals
  const totalAllocated = invoiceAllocations.reduce((sum, inv) => sum + inv.allocated, 0);
  const unallocatedAmount = receiptAmount - totalAllocated;

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // F2 to search customer
    if (e.key === 'F2') {
      e.preventDefault();
      setShowCustomerSearch(true);
      setTimeout(() => customerSearchRef.current?.focus(), 100);
    }

    // F9 to save draft
    if (e.key === 'F9') {
      e.preventDefault();
      console.log('Save Draft');
    }

    // F12 to post
    if (e.key === 'F12') {
      e.preventDefault();
      console.log('Post Receipt');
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
              <h1 className="text-xl font-bold text-black">New Receipt</h1>
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                RCP-2025-{Math.floor(Math.random() * 1000).toString().padStart(4, '0')} • {new Date().toLocaleDateString()}
                <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  status === 'draft' ? 'bg-gray-100 text-gray-700' :
                  status === 'posted' ? 'bg-green-100 text-green-700' :
                  status === 'cheque-pending' ? 'bg-yellow-100 text-yellow-700' :
                  status === 'cleared' ? 'bg-blue-100 text-blue-700' :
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
              onClick={() => console.log('Post Receipt')}
              className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
            >
              <span className="text-xs">F12</span> Post Receipt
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

      {/* Receipt Meta Strip */}
      <div className="border-b border-gray-200 bg-gray-50 px-4 sm:px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Customer */}
          <div className="lg:col-span-3">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Customer *</label>
            {customer ? (
              <div className="px-3 py-2 bg-white border border-gray-200 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="text-sm font-medium text-black">{customer.name}</div>
                    <div className="text-xs text-gray-500">{customer.phone}</div>
                  </div>
                </div>
                <button
                  onClick={() => setShowCustomerSearch(true)}
                  className="text-xs text-[#F59E0B] hover:text-[#D97706]"
                >
                  Change
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowCustomerSearch(true)}
                className="w-full px-3 py-2 bg-white border border-dashed border-gray-200 rounded-lg text-xs text-gray-500 hover:border-[#F59E0B]/50 hover:text-black transition-colors flex items-center justify-center gap-2"
              >
                <User className="w-4 h-4" />
                Select Customer (F2)
              </button>
            )}
          </div>

          {/* Payment Mode */}
          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Payment Mode *</label>
            <select
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value as any)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="cash">Cash</option>
              <option value="card">Card</option>
              <option value="bank-transfer">Bank Transfer</option>
              <option value="cheque">Cheque</option>
              <option value="wallet">Wallet / Gateway</option>
            </select>
          </div>

          {/* Amount */}
          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Amount Received *</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="number"
                step="0.01"
                value={receiptAmount || ''}
                onChange={(e) => setReceiptAmount(parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
          </div>

          {/* Reference (conditional based on payment mode) */}
          <div className="lg:col-span-3">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">
              {paymentMode === 'cheque' ? 'Cheque No' :
               paymentMode === 'bank-transfer' ? 'Bank Reference' :
               paymentMode === 'card' ? 'Auth Code' :
               'Reference'}
            </label>
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={
                  paymentMode === 'cheque' ? chequeNo :
                  paymentMode === 'bank-transfer' ? bankReference :
                  paymentMode === 'card' ? authCode :
                  reference
                }
                onChange={(e) => {
                  if (paymentMode === 'cheque') setChequeNo(e.target.value);
                  else if (paymentMode === 'bank-transfer') setBankReference(e.target.value);
                  else if (paymentMode === 'card') setAuthCode(e.target.value);
                  else setReference(e.target.value);
                }}
                placeholder={
                  paymentMode === 'cheque' ? 'Enter cheque number' :
                  paymentMode === 'bank-transfer' ? 'Enter bank reference' :
                  paymentMode === 'card' ? 'Enter auth code' :
                  'Optional reference'
                }
                className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Notes</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional notes"
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>
        </div>

        {/* Extended fields for specific payment modes */}
        {paymentMode === 'cheque' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-12 gap-4 mt-3">
            <div className="xl:col-span-3">
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Bank Name</label>
              <input
                type="text"
                value={chequeBank}
                onChange={(e) => setChequeBank(e.target.value)}
                placeholder="Enter bank name"
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
            <div className="xl:col-span-3">
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Cheque Due Date</label>
              <input
                type="date"
                value={chequeDueDate}
                onChange={(e) => setChequeDueDate(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
          </div>
        )}

        {paymentMode === 'card' && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 mt-3">
            <div className="xl:col-span-3">
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Card Terminal</label>
              <input
                type="text"
                value={cardTerminal}
                onChange={(e) => setCardTerminal(e.target.value)}
                placeholder="Terminal ID"
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
          </div>
        )}

        {paymentMode === 'bank-transfer' && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 mt-3">
            <div className="xl:col-span-3">
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Bank Account</label>
              <select
                value={bankAccount}
                onChange={(e) => setBankAccount(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="">Select account...</option>
                <option value="acc1">Emirates NBD - **** 1234</option>
                <option value="acc2">ADCB - **** 5678</option>
                <option value="acc3">Mashreq - **** 9012</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* 3-Panel Working Area */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel - Customer & AR Snapshot */}
        <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto max-h-[50vh] xl:max-h-none">
          <div className="p-4 space-y-4">
            {customer ? (
              <>
                {/* Customer Info Card */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h3 className="text-sm font-semibold text-black mb-3">Customer Info</h3>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Building2 className="w-3.5 h-3.5" />
                      {customer.name}
                    </div>
                    {customer.trn && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <FileCheck className="w-3.5 h-3.5" />
                        TRN: {customer.trn}
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="w-3.5 h-3.5" />
                      {customer.phone}
                    </div>
                  </div>
                </div>

                {/* Outstanding Summary Card */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h3 className="text-sm font-semibold text-black mb-3">Outstanding Summary</h3>
                  <div className="mb-3">
                    <div className="text-xs text-gray-500 mb-1">Total Outstanding</div>
                    <div className="text-xl sm:text-2xl font-bold text-[#F59E0B]">
                      ₹{customer.totalOutstanding.toFixed(2)}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Current (0-30 days)</span>
                      <span className="font-medium text-black">₹{customer.aging.current.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">31-60 days</span>
                      <span className="font-medium text-orange-600">₹{customer.aging.days30.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">61-90 days</span>
                      <span className="font-medium text-orange-700">₹{customer.aging.days60.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">90+ days</span>
                      <span className="font-medium text-red-600">₹{customer.aging.days90.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Credit Balance Card */}
                {customer.creditBalance > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h3 className="text-sm font-semibold text-green-900 mb-2">Credit Balance</h3>
                    <div className="text-xl font-bold text-green-700">
                      ₹{customer.creditBalance.toFixed(2)}
                    </div>
                    <div className="text-xs text-green-600 mt-1">Available for allocation</div>
                  </div>
                )}

                {/* Alerts Card */}
                {customer.onCreditHold && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-semibold text-red-900 mb-1">Credit Hold</h3>
                        <p className="text-xs text-red-700">
                          This customer is on credit hold. Contact accounts before processing.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 lg:p-8 text-center">
                <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">Select a customer to view AR details</p>
              </div>
            )}
          </div>
        </div>

        {/* Center Panel - Allocation Workspace */}
        <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden min-w-0">
          {/* Tools Bar */}
          <div className="p-4 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-y-2">
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <label className="text-xs font-medium text-gray-700">Auto-allocate:</label>
                <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 rounded-lg p-1 max-2xl:flex-wrap">
                  <button
                    onClick={() => setAutoAllocate('oldest')}
                    className={`whitespace-nowrap px-3 py-1 text-xs font-medium rounded transition-colors ${
                      autoAllocate === 'oldest'
                        ? 'bg-[#F59E0B] text-dd-navy'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Oldest First
                  </button>
                  <button
                    onClick={() => setAutoAllocate('highest')}
                    className={`whitespace-nowrap px-3 py-1 text-xs font-medium rounded transition-colors ${
                      autoAllocate === 'highest'
                        ? 'bg-[#F59E0B] text-dd-navy'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Highest First
                  </button>
                  <button
                    onClick={() => setAutoAllocate('manual')}
                    className={`whitespace-nowrap px-3 py-1 text-xs font-medium rounded transition-colors ${
                      autoAllocate === 'manual'
                        ? 'bg-[#F59E0B] text-dd-navy'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Manual
                  </button>
                </div>
                {autoAllocate !== 'manual' && (
                  <button
                    onClick={handleAutoAllocate}
                    className="px-3 py-1.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-xs font-medium rounded-lg transition-colors flex items-center gap-1 whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Apply Auto-allocate
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleAllocateRemaining}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap"
                >
                  Allocate Remaining
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-gray-700">Filter:</label>
              {['all', 'open', 'overdue'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setFilterInvoices(filter as any)}
                  className={`whitespace-nowrap px-3 py-1 text-xs rounded-full transition-colors ${
                    filterInvoices === filter
                      ? 'bg-[#F59E0B] text-dd-navy'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {filter === 'all' ? 'All Invoices' : filter === 'open' ? 'Open Only' : 'Overdue'}
                </button>
              ))}
            </div>
          </div>

          {/* Invoices Table */}
          <div className="flex-1 overflow-auto">
            {customer ? (
              <table className="w-full min-w-[690px]">
                <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
                  <tr>
                    <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">
                      Invoice No
                    </th>
                    <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                      Date
                    </th>
                    <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">
                      Due Date
                    </th>
                    <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">
                      Outstanding
                    </th>
                    <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">
                      Allocate Amount
                    </th>
                    <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-32">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceAllocations.map((inv, index) => (
                    <tr key={inv.invoiceNo} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="p-3">
                        <span className="text-xs font-medium text-black">{inv.invoiceNo}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-xs text-gray-600">{inv.date}</span>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1">
                          <span className={`text-xs ${isOverdue(inv.dueDate) ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
                            {inv.dueDate}
                          </span>
                          {isOverdue(inv.dueDate) && (
                            <AlertCircle className="w-3 h-3 text-red-600" />
                          )}
                        </div>
                      </td>
                      <td className="p-3">
                        <span className="text-xs font-medium text-black text-right block">
                          ₹{inv.outstanding.toFixed(2)}
                        </span>
                      </td>
                      <td className="p-3">
                        <input
                          type="number"
                          step="0.01"
                          value={inv.allocated || ''}
                          onChange={(e) => handleUpdateAllocation(index, parseFloat(e.target.value) || 0)}
                          placeholder="0.00"
                          className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </td>
                      <td className="p-3">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => handleAllocateFull(index)}
                            className="px-2 py-1 bg-green-50 hover:bg-green-100 text-green-700 text-[10px] font-medium rounded transition-colors whitespace-nowrap"
                          >
                            Full
                          </button>
                          <button
                            onClick={() => handleClearAllocation(index)}
                            className="px-2 py-1 bg-gray-50 hover:bg-gray-100 text-gray-700 text-[10px] font-medium rounded transition-colors whitespace-nowrap"
                          >
                            Clear
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <FileText className="w-16 h-16 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">Select a customer to allocate receipts</p>
                </div>
              </div>
            )}
          </div>

          {/* Allocation Summary Bar */}
          {customer && (
            <div className="border-t border-gray-200 bg-gray-50 px-4 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6 max-2xl:flex-wrap">
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Receipt Amount</div>
                    <div className="text-lg font-bold text-black">₹{receiptAmount.toFixed(2)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Allocated</div>
                    <div className="text-lg font-bold text-green-600">₹{totalAllocated.toFixed(2)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Remaining (Unallocated)</div>
                    <div className={`text-lg font-bold ${unallocatedAmount > 0 ? 'text-orange-600' : 'text-gray-400'}`}>
                      ₹{unallocatedAmount.toFixed(2)}
                    </div>
                  </div>
                </div>

                {unallocatedAmount > 0 && (
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-orange-500" />
                    <span className="text-xs text-orange-700">Unallocated amount will be stored as customer credit</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Totals & Posting */}
        <div className="w-full xl:w-96 border-t xl:border-t-0 xl:border-l border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Allocation Totals Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Allocation Summary</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">Receipt Amount</span>
                  <span className="text-sm font-medium text-black">₹{receiptAmount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">Allocated to Invoices</span>
                  <span className="text-sm font-medium text-green-600">₹{totalAllocated.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-t border-gray-200">
                  <span className="text-xs font-semibold text-gray-700">Unallocated</span>
                  <span className={`text-lg font-bold ${unallocatedAmount > 0 ? 'text-orange-600' : 'text-gray-400'}`}>
                    ₹{unallocatedAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Unapplied Handling Card */}
            {unallocatedAmount > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-black mb-3">Unapplied Amount Handling</h3>
                <label className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg cursor-pointer">
                  <input
                    type="checkbox"
                    checked={keepAsCredit}
                    onChange={(e) => setKeepAsCredit(e.target.checked)}
                    className="mt-0.5"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-blue-900 mb-1">
                      Keep as Customer Credit
                    </div>
                    <div className="text-xs text-blue-700">
                      Unallocated ₹{unallocatedAmount.toFixed(2)} will be stored as customer credit for future use
                    </div>
                  </div>
                </label>
              </div>
            )}

            {/* LedgerOne Posting Preview */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">LedgerOne Posting Preview</h3>
              <div className="space-y-2">
                <div className="text-xs text-gray-700 font-medium mb-2">Journal Entries:</div>
                
                <div className="space-y-1.5 text-xs">
                  {/* Debit Entry */}
                  <div className="flex items-start gap-2">
                    <TrendingDown className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-gray-900">
                        Dr: {
                          paymentMode === 'cash' ? 'Cash' :
                          paymentMode === 'card' ? 'Card Clearing' :
                          paymentMode === 'bank-transfer' ? 'Bank Account' :
                          paymentMode === 'cheque' ? 'Cheque Clearing' :
                          'Wallet Clearing'
                        }
                      </div>
                      <div className="text-gray-500">₹{receiptAmount.toFixed(2)}</div>
                    </div>
                  </div>

                  {/* Credit Entries */}
                  {totalAllocated > 0 && (
                    <div className="flex items-start gap-2">
                      <TrendingUp className="w-3 h-3 text-red-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="text-gray-900">Cr: Accounts Receivable</div>
                        <div className="text-gray-500">₹{totalAllocated.toFixed(2)}</div>
                      </div>
                    </div>
                  )}

                  {unallocatedAmount > 0 && keepAsCredit && (
                    <div className="flex items-start gap-2">
                      <TrendingUp className="w-3 h-3 text-red-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="text-gray-900">Cr: Customer Credit Liability</div>
                        <div className="text-gray-500">₹{unallocatedAmount.toFixed(2)}</div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200 space-y-1.5 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <Check className="w-3 h-3 text-green-600" />
                    Customer AR updated
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3 h-3 text-green-600" />
                    Invoice status updated
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3 h-3 text-green-600" />
                    Customer statement updated
                  </div>
                  {paymentMode === 'cheque' && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-yellow-600" />
                      Cheque pending clearance
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Attachments Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Attachments</h3>
              <button className="w-full px-3 py-2 bg-white border border-dashed border-gray-200 rounded-lg text-xs text-gray-500 hover:border-[#F59E0B]/50 hover:text-black transition-colors flex items-center justify-center gap-2">
                <Upload className="w-3.5 h-3.5" />
                Attach {paymentMode === 'cheque' ? 'Cheque Image' : paymentMode === 'bank-transfer' ? 'Bank Slip' : 'Supporting Document'}
              </button>
            </div>

            {/* Audit Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-2">Audit Trail</h3>
              <div className="text-xs text-gray-500 space-y-1">
                <div>Created by: Admin</div>
                <div>Created: {new Date().toLocaleString()}</div>
                <div>Outlet: Main Branch</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Search Modal */}
      {showCustomerSearch && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-gray-200 w-full max-w-2xl shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
              <h3 className="text-lg font-semibold text-black min-w-0">Select Customer</h3>
              <button
                onClick={() => setShowCustomerSearch(false)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  ref={customerSearchRef}
                  type="text"
                  placeholder="Search by name, phone, TRN..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {mockCustomers.map((cust) => (
                  <button
                    key={cust.id}
                    onClick={() => handleCustomerSelect(cust)}
                    className="w-full p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left border border-gray-200 hover:border-[#F59E0B]/50"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-medium text-black mb-0.5">{cust.name}</div>
                        <div className="text-xs text-gray-500">{cust.phone}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-[#F59E0B]">
                          ₹{cust.totalOutstanding.toFixed(2)}
                        </div>
                        <div className="text-xs text-gray-500">Outstanding</div>
                      </div>
                    </div>
                    {cust.onCreditHold && (
                      <div className="mt-2 px-2 py-1 bg-red-50 border border-red-200 rounded text-xs text-red-700 inline-flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        Credit Hold
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
