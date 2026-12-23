import { useState, useRef } from 'react';
import {
  ArrowLeft,
  Search,
  Plus,
  X,
  Save,
  Send,
  Printer,
  Mail,
  MessageCircle,
  User,
  Phone,
  Building2,
  Calendar,
  FileText,
  Upload,
  DollarSign,
  Percent,
  Trash2,
  AlertCircle,
  Check,
  CheckCircle,
  AlertTriangle,
  Lock,
  Shield,
  MoreVertical,
  Copy,
  Download,
  TrendingUp,
  CreditCard,
  Wallet,
  Hash,
  Link as LinkIcon,
  Clock,
  Eye
} from 'lucide-react';

interface ProformaFormProps {
  onBack: () => void;
}

interface ProformaLine {
  id: string;
  type: 'item' | 'service';
  description: string;
  qty: number;
  uom: string;
  unitPrice: number;
  discount: number;
  taxPercent: number;
  lineTotal: number;
  notes: string;
  locked: boolean;
}

interface Customer {
  id: string;
  name: string;
  company: string;
  trn: string;
  phone: string;
  email: string;
  billingAddress: string;
  contactPerson: string;
}

interface Receipt {
  id: string;
  receiptNo: string;
  date: string;
  amount: number;
  allocated: number;
  remaining: number;
  paymentMode: string;
}

export default function ProformaForm({ onBack }: ProformaFormProps) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [showCustomerSearch, setShowCustomerSearch] = useState(false);
  const [sourceType, setSourceType] = useState<'SO' | 'Quote' | 'Standalone'>('Standalone');
  const [sourceRef, setSourceRef] = useState('');
  const [validUntil, setValidUntil] = useState('');
  const [priceList, setPriceList] = useState('standard');
  const [paymentTerms, setPaymentTerms] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [reference, setReference] = useState('');
  const [proformaLines, setProformaLines] = useState<ProformaLine[]>([]);
  const [requireDeposit, setRequireDeposit] = useState(false);
  const [depositType, setDepositType] = useState<'fixed' | 'percentage'>('percentage');
  const [depositAmount, setDepositAmount] = useState<number>(30);
  const [depositDueDate, setDepositDueDate] = useState('');
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [showAllocationDrawer, setShowAllocationDrawer] = useState(false);
  const [autoApplyReceipts, setAutoApplyReceipts] = useState(true);
  const [status, setStatus] = useState<'draft' | 'sent' | 'partial' | 'paid' | 'converted' | 'expired' | 'cancelled'>('draft');
  const [depositStatus, setDepositStatus] = useState<'not-requested' | 'requested' | 'partial' | 'completed'>('not-requested');

  const customerSearchRef = useRef<HTMLInputElement>(null);

  // Mock customers
  const mockCustomers: Customer[] = [
    {
      id: '1',
      name: 'Mohammed Al-Rahman',
      company: 'Al Reef Corporate Events',
      trn: 'TRN12345678',
      phone: '+971-50-123-4567',
      email: 'events@alreef.ae',
      billingAddress: 'Dubai Silicon Oasis, Building 4',
      contactPerson: 'Mohammed Al-Rahman'
    }
  ];

  // Mock available receipts
  const availableReceipts: Receipt[] = [
    {
      id: 'R1',
      receiptNo: 'RCP-2025-0125',
      date: '2025-01-07',
      amount: 5000.00,
      allocated: 1000.00,
      remaining: 4000.00,
      paymentMode: 'Bank Transfer'
    },
    {
      id: 'R2',
      receiptNo: 'RCP-2025-0120',
      date: '2025-01-05',
      amount: 3000.00,
      allocated: 0,
      remaining: 3000.00,
      paymentMode: 'Card'
    }
  ];

  const handleCustomerSelect = (cust: Customer) => {
    setCustomer(cust);
    setShowCustomerSearch(false);
  };

  const handleAddLine = () => {
    const newLine: ProformaLine = {
      id: Date.now().toString(),
      type: 'item',
      description: '',
      qty: 1,
      uom: 'pcs',
      unitPrice: 0,
      discount: 0,
      taxPercent: 5,
      lineTotal: 0,
      notes: '',
      locked: sourceType === 'SO'
    };
    setProformaLines([...proformaLines, newLine]);
  };

  const handleUpdateLine = (index: number, field: keyof ProformaLine, value: any) => {
    const updated = [...proformaLines];
    updated[index] = { ...updated[index], [field]: value };

    const line = updated[index];
    const subtotal = line.qty * line.unitPrice;
    const discountAmount = subtotal * (line.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    line.lineTotal = afterDiscount * (1 + line.taxPercent / 100);

    setProformaLines(updated);
  };

  const handleRemoveLine = (index: number) => {
    setProformaLines(proformaLines.filter((_, i) => i !== index));
  };

  // Calculate totals
  const subtotal = proformaLines.reduce((sum, line) => sum + (line.qty * line.unitPrice), 0);
  const totalDiscount = proformaLines.reduce((sum, line) => sum + ((line.qty * line.unitPrice) * (line.discount / 100)), 0);
  const taxableAmount = subtotal - totalDiscount;
  const totalTax = proformaLines.reduce((sum, line) => {
    const subtotal = line.qty * line.unitPrice;
    const discountAmount = subtotal * (line.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    return sum + (afterDiscount * (line.taxPercent / 100));
  }, 0);
  const grandTotal = taxableAmount + totalTax;

  const calculatedDeposit = depositType === 'percentage' ? (grandTotal * depositAmount / 100) : depositAmount;
  const totalPaid = receipts.reduce((sum, r) => sum + r.allocated, 0);
  const balanceAmount = grandTotal - totalPaid;
  const depositReceived = totalPaid;

  // Conversion readiness checks
  const approvalDone = true; // Mock
  const depositMet = !requireDeposit || depositReceived >= calculatedDeposit;
  const validityOk = !validUntil || new Date(validUntil) > new Date();
  const canConvert = approvalDone && depositMet && validityOk && status !== 'converted';

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'F2') {
      e.preventDefault();
      setShowCustomerSearch(true);
      setTimeout(() => customerSearchRef.current?.focus(), 100);
    }
    if (e.key === 'F9') {
      e.preventDefault();
      console.log('Save Draft');
    }
    if (e.key === 'F12') {
      e.preventDefault();
      console.log('Send Pro-forma');
    }
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto" onKeyDown={handleKeyDown} tabIndex={0}>
      {/* Header Bar */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">Pro-forma Invoice</h1>
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                PF-2025-{Math.floor(Math.random() * 1000).toString().padStart(4, '0')} • {new Date().toLocaleDateString()}
                <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  status === 'draft' ? 'bg-gray-100 text-gray-700' :
                  status === 'sent' ? 'bg-blue-100 text-blue-700' :
                  status === 'partial' ? 'bg-yellow-100 text-yellow-700' :
                  status === 'paid' ? 'bg-green-100 text-green-700' :
                  status === 'converted' ? 'bg-purple-100 text-purple-700' :
                  status === 'expired' ? 'bg-orange-100 text-orange-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {status.toUpperCase()}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap">
              <span className="text-xs">F9</span> Save Draft
            </button>
            <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors whitespace-nowrap">
              <span className="text-xs">F12</span> Send
            </button>
            <button
              onClick={() => setShowReceiptModal(true)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <CreditCard className="w-4 h-4" />
              Add Receipt
            </button>
            <button
              onClick={() => console.log('Convert to Invoice')}
              disabled={!canConvert}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                canConvert
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              Convert → Tax Invoice
            </button>
            <div className="relative group">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreVertical className="w-4 h-4 text-gray-600" />
              </button>
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <Copy className="w-4 h-4" />
                  Duplicate
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  History
                </button>
                <div className="border-t border-gray-200 my-1" />
                <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                  <X className="w-4 h-4" />
                  Cancel Pro-forma
                </button>
              </div>
            </div>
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

      {/* Meta Strip */}
      <div className="border-b border-gray-200 bg-gray-50 px-4 sm:px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-3">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Customer *</label>
            {customer ? (
              <div className="px-3 py-2 bg-white border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <div>
                      <div className="text-sm font-medium text-black">{customer.name}</div>
                      <div className="text-xs text-gray-500">{customer.company}</div>
                    </div>
                  </div>
                  <button onClick={() => setShowCustomerSearch(true)} className="text-xs text-[#F59E0B] hover:text-[#D97706]">
                    Change
                  </button>
                </div>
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

          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Source</label>
            <div className="flex gap-2">
              <select
                value={sourceType}
                onChange={(e) => setSourceType(e.target.value as any)}
                className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] min-w-0"
              >
                <option value="Standalone">Standalone</option>
                <option value="SO">From SO</option>
                <option value="Quote">From Quote</option>
              </select>
            </div>
          </div>

          {sourceType !== 'Standalone' && (
            <div className="lg:col-span-2">
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Source Ref</label>
              <input
                type="text"
                value={sourceRef}
                onChange={(e) => setSourceRef(e.target.value)}
                placeholder={sourceType === 'SO' ? 'SO-2025-0001' : 'QT-2025-0001'}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
          )}

          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Valid Until *</label>
            <input
              type="date"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Price List</label>
            <select
              value={priceList}
              onChange={(e) => setPriceList(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="standard">Standard Price</option>
              <option value="corporate">Corporate Rate</option>
              <option value="wholesale">Wholesale</option>
            </select>
          </div>

          <div className="col-span-1">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Reference</label>
            <input
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="PO/Event"
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>
        </div>
      </div>

      {/* 3-Panel Working Area */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel - Customer & Deposit Setup */}
        <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto max-h-[50vh] xl:max-h-none">
          <div className="p-4 space-y-4">
            {customer && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-black mb-3">Customer Details</h3>
                <div className="space-y-2 text-xs">
                  <div>
                    <div className="text-gray-500 mb-0.5">Company</div>
                    <div className="text-black font-medium">{customer.company}</div>
                  </div>
                  {customer.trn && (
                    <div>
                      <div className="text-gray-500 mb-0.5">TRN</div>
                      <div className="text-black font-medium">{customer.trn}</div>
                    </div>
                  )}
                  <div>
                    <div className="text-gray-500 mb-0.5">Contact Person</div>
                    <div className="text-black">{customer.contactPerson}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 mb-0.5">Contact</div>
                    <div className="text-black">{customer.phone}</div>
                    <div className="text-black">{customer.email}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 mb-0.5">Billing Address</div>
                    <div className="text-black">{customer.billingAddress}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Deposit Settings */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-sm font-semibold text-black">Deposit / Advance</h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={requireDeposit}
                    onChange={(e) => setRequireDeposit(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#F59E0B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                </label>
              </div>

              {requireDeposit && (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Deposit Type</label>
                    <div className="flex gap-2 max-sm:flex-wrap">
                      <button
                        onClick={() => setDepositType('percentage')}
                        className={`whitespace-nowrap flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          depositType === 'percentage' ? 'bg-[#F59E0B] text-dd-navy' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Percentage
                      </button>
                      <button
                        onClick={() => setDepositType('fixed')}
                        className={`whitespace-nowrap flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          depositType === 'fixed' ? 'bg-[#F59E0B] text-dd-navy' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Fixed Amount
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">
                      {depositType === 'percentage' ? 'Deposit %' : 'Deposit Amount'}
                    </label>
                    <input
                      type="number"
                      step={depositType === 'percentage' ? '1' : '0.01'}
                      value={depositAmount || ''}
                      onChange={(e) => setDepositAmount(parseFloat(e.target.value) || 0)}
                      placeholder={depositType === 'percentage' ? 'e.g., 30' : 'e.g., 1000.00'}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Deposit Due Date</label>
                    <input
                      type="date"
                      value={depositDueDate}
                      onChange={(e) => setDepositDueDate(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <div className="pt-2 border-t border-gray-200">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-600">Required Deposit</span>
                      <span className="font-medium text-black">₹{calculatedDeposit.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="p-2 bg-blue-50 border border-blue-200 rounded text-xs text-blue-700">
                    <div className="font-medium mb-1">Deposit Policy</div>
                    <div>Payment required within 3 days. Reference: PF-2025-XXXX</div>
                  </div>
                </div>
              )}
            </div>

            {/* Payment Instructions */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Payment Instructions</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Bank Account</label>
                  <select
                    value={bankAccount}
                    onChange={(e) => setBankAccount(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="">Select account...</option>
                    <option value="acc1">Emirates NBD - AE07 0331 234567890</option>
                    <option value="acc2">ADCB - AE12 0331 987654321</option>
                  </select>
                </div>
                <div className="text-xs text-gray-600">
                  <div className="font-medium mb-1">Reference Format:</div>
                  <div className="p-2 bg-gray-50 border border-gray-200 rounded font-mono">
                    Use PF-2025-XXXX
                  </div>
                </div>
              </div>
            </div>

            {/* Notes & Attachments */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Notes & Attachments</h3>
              <button className="w-full px-3 py-2 bg-white border border-dashed border-gray-200 rounded-lg text-xs text-gray-500 hover:border-[#F59E0B]/50 hover:text-black transition-colors flex items-center justify-center gap-2">
                <Upload className="w-3.5 h-3.5" />
                Attach Proposal / Menu
              </button>
            </div>
          </div>
        </div>

        {/* Center Panel - Items & Charges */}
        <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden min-w-0">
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
                <button
                  onClick={handleAddLine}
                  disabled={sourceType === 'SO'}
                  className={`whitespace-nowrap px-3 py-2 rounded-lg text-xs transition-colors flex items-center gap-2 ${
                    sourceType === 'SO'
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-white border border-gray-200 text-gray-600 hover:text-black hover:border-gray-300'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Line {sourceType === 'SO' && '(Locked)'}
                </button>
              </div>
              <div className="text-xs text-gray-500">{proformaLines.length} line{proformaLines.length !== 1 ? 's' : ''}</div>
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            <table className="w-full min-w-[920px]">
              <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
                <tr>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Item / Service</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">Qty</th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">UoM</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Unit Price</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">Disc %</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">Tax %</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Line Total</th>
                  <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-16">Action</th>
                </tr>
              </thead>
              <tbody>
                {proformaLines.map((line, index) => (
                  <tr key={line.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-3">
                      <input
                        type="text"
                        value={line.description}
                        onChange={(e) => handleUpdateLine(index, 'description', e.target.value)}
                        disabled={line.locked}
                        placeholder="Enter description..."
                        className={`w-full px-2 py-1 border border-gray-200 text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded ${
                          line.locked ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'
                        }`}
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        value={line.qty}
                        onChange={(e) => handleUpdateLine(index, 'qty', parseFloat(e.target.value) || 0)}
                        disabled={line.locked}
                        className={`w-full px-2 py-1 border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded ${
                          line.locked ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'
                        }`}
                      />
                    </td>
                    <td className="p-3">
                      <select
                        value={line.uom}
                        onChange={(e) => handleUpdateLine(index, 'uom', e.target.value)}
                        disabled={line.locked}
                        className={`w-full px-2 py-1 border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] ${
                          line.locked ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'
                        }`}
                      >
                        <option value="pcs">pcs</option>
                        <option value="kg">kg</option>
                        <option value="ltr">ltr</option>
                        <option value="box">box</option>
                        <option value="pax">pax</option>
                      </select>
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        step="0.01"
                        value={line.unitPrice}
                        onChange={(e) => handleUpdateLine(index, 'unitPrice', parseFloat(e.target.value) || 0)}
                        disabled={line.locked}
                        className={`w-full px-2 py-1 border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded ${
                          line.locked ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'
                        }`}
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        value={line.discount}
                        onChange={(e) => handleUpdateLine(index, 'discount', parseFloat(e.target.value) || 0)}
                        disabled={line.locked}
                        className={`w-full px-2 py-1 border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded ${
                          line.locked ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'
                        }`}
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        value={line.taxPercent}
                        onChange={(e) => handleUpdateLine(index, 'taxPercent', parseFloat(e.target.value) || 0)}
                        disabled={line.locked}
                        className={`w-full px-2 py-1 border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded ${
                          line.locked ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'
                        }`}
                      />
                    </td>
                    <td className="p-3">
                      <span className="text-xs font-medium text-[#F59E0B] text-right block">₹{line.lineTotal.toFixed(2)}</span>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => handleRemoveLine(index)}
                        disabled={line.locked}
                        className={`p-1.5 rounded transition-colors ${
                          line.locked ? 'opacity-30 cursor-not-allowed' : 'hover:bg-red-50'
                        }`}
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-600" />
                      </button>
                    </td>
                  </tr>
                ))}

                {proformaLines.length === 0 && (
                  <tr>
                    <td colSpan={8} className="p-4 sm:p-6 lg:p-8 text-center">
                      <div className="text-gray-400 mb-2">No items added</div>
                      <button onClick={handleAddLine} className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors">
                        + Add first item
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-200 bg-gray-50 px-4 py-2">
            <div className="flex items-center gap-4 text-xs max-2xl:flex-wrap">
              <button className="px-3 py-1.5 bg-white border border-gray-200 rounded text-gray-700 font-medium whitespace-nowrap">Tax Breakdown</button>
              <button className="px-3 py-1.5 text-gray-500 hover:text-black transition-colors whitespace-nowrap">Terms & Conditions</button>
              <button className="px-3 py-1.5 text-gray-500 hover:text-black transition-colors whitespace-nowrap">Revision History</button>
            </div>
          </div>
        </div>

        {/* Right Panel - Totals + Receipts + Conversion */}
        <div className="w-full xl:w-96 border-t xl:border-t-0 xl:border-l border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Totals */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Pro-forma Totals</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">Subtotal</span>
                  <span className="text-sm text-black">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">Discount</span>
                  <span className="text-sm text-orange-600">-₹{totalDiscount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-t border-gray-200 pt-2">
                  <span className="text-xs text-gray-600">Taxable Amount</span>
                  <span className="text-sm text-black">₹{taxableAmount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">VAT (5%)</span>
                  <span className="text-sm text-black">₹{totalTax.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-t border-gray-200 mt-2">
                  <span className="text-sm font-semibold text-black">Grand Total</span>
                  <span className="text-xl font-bold text-[#F59E0B]">₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Receipts & Allocation */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Receipts & Allocation</h3>
              
              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">Paid Amount</span>
                  <span className="text-sm font-medium text-green-600">₹{totalPaid.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-t border-gray-200 pt-2">
                  <span className="text-xs font-semibold text-gray-700">Balance Amount</span>
                  <span className="text-lg font-bold text-[#F59E0B]">₹{balanceAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => setShowReceiptModal(true)}
                  className="w-full px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Receipt
                </button>
                <button
                  onClick={() => setShowAllocationDrawer(true)}
                  className="w-full px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors"
                >
                  Allocate Existing Receipt
                </button>
              </div>

              {receipts.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="text-xs font-medium text-gray-700 mb-2">Allocated Receipts:</div>
                  <div className="space-y-1.5">
                    {receipts.map((receipt) => (
                      <div key={receipt.id} className="flex items-center justify-between text-xs">
                        <span className="text-gray-600">{receipt.receiptNo}</span>
                        <span className="font-medium text-green-600">₹{receipt.allocated.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-3 pt-3 border-t border-gray-200">
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <div className="text-xs font-medium text-gray-700">Auto-apply on Conversion</div>
                    <div className="text-[10px] text-gray-500 mt-0.5">
                      Apply receipts when converting to invoice
                    </div>
                  </div>
                  <div className="relative inline-flex items-center">
                    <input
                      type="checkbox"
                      checked={autoApplyReceipts}
                      onChange={(e) => setAutoApplyReceipts(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#F59E0B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                  </div>
                </label>
              </div>
            </div>

            {/* Deposit Status */}
            {requireDeposit && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-black mb-3">Deposit Status</h3>
                <div className="space-y-2 mb-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Required Deposit</span>
                    <span className="font-medium text-black">₹{calculatedDeposit.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Deposit Received</span>
                    <span className={`font-medium ${depositReceived >= calculatedDeposit ? 'text-green-600' : 'text-orange-600'}`}>
                      ₹{depositReceived.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div>
                  <span className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1 ${
                    depositStatus === 'not-requested' ? 'bg-gray-100 text-gray-700' :
                    depositStatus === 'requested' ? 'bg-yellow-100 text-yellow-700' :
                    depositStatus === 'partial' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {depositStatus === 'not-requested' ? <Clock className="w-3 h-3" /> :
                     depositStatus === 'completed' ? <Check className="w-3 h-3" /> :
                     <AlertCircle className="w-3 h-3" />}
                    {depositStatus === 'not-requested' ? 'Not Requested' :
                     depositStatus === 'requested' ? 'Requested' :
                     depositStatus === 'partial' ? 'Partially Received' :
                     'Deposit Completed'}
                  </span>
                </div>
              </div>
            )}

            {/* Conversion Readiness */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Convert to Tax Invoice</h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs">
                  {approvalDone ? (
                    <Check className="w-3.5 h-3.5 text-green-600" />
                  ) : (
                    <X className="w-3.5 h-3.5 text-red-600" />
                  )}
                  <span className={approvalDone ? 'text-green-700' : 'text-red-700'}>
                    Approval completed
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  {depositMet ? (
                    <Check className="w-3.5 h-3.5 text-green-600" />
                  ) : (
                    <X className="w-3.5 h-3.5 text-red-600" />
                  )}
                  <span className={depositMet ? 'text-green-700' : 'text-red-700'}>
                    Deposit condition met
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  {validityOk ? (
                    <Check className="w-3.5 h-3.5 text-green-600" />
                  ) : (
                    <X className="w-3.5 h-3.5 text-red-600" />
                  )}
                  <span className={validityOk ? 'text-green-700' : 'text-red-700'}>
                    Validity not expired
                  </span>
                </div>
              </div>

              {!canConvert && (
                <div className="mb-3 p-2 bg-orange-50 border border-orange-200 rounded text-xs text-orange-700">
                  <Lock className="w-3 h-3 inline mr-1" />
                  Conversion locked until all conditions are met
                </div>
              )}

              <button
                onClick={() => console.log('Convert to Invoice')}
                disabled={!canConvert}
                className={`w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  canConvert
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Convert → Tax Invoice
              </button>
            </div>

            {/* Audit & Links */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-2">Audit & Links</h3>
              <div className="text-xs text-gray-500 space-y-1">
                {sourceRef && (
                  <div className="flex items-center gap-1">
                    <LinkIcon className="w-3 h-3" />
                    Source: {sourceRef}
                  </div>
                )}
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
                  placeholder="Search by name, company, phone..."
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
                    <div className="text-sm font-medium text-black mb-0.5">{cust.name}</div>
                    <div className="text-xs text-gray-500">{cust.company}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Receipt Modal */}
      {showReceiptModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-gray-200 w-full max-w-md shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
              <h3 className="text-lg font-semibold text-black min-w-0">Add Receipt</h3>
              <button onClick={() => setShowReceiptModal(false)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Payment Mode</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                  <option value="bank">Bank Transfer</option>
                  <option value="card">Card</option>
                  <option value="cash">Cash</option>
                  <option value="cheque">Cheque</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Amount</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Reference</label>
                <input
                  type="text"
                  placeholder="Bank ref / Cheque no"
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div className="flex gap-2 pt-2 max-sm:flex-wrap">
                <button
                  onClick={() => setShowReceiptModal(false)}
                  className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-300 transition-colors whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Add receipt logic
                    setShowReceiptModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                >
                  Post Receipt
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Allocation Drawer */}
      {showAllocationDrawer && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col max-w-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-x-4 gap-y-2">
            <h3 className="text-lg font-semibold text-black min-w-0">Allocate Existing Receipts</h3>
            <button onClick={() => setShowAllocationDrawer(false)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-3">
              {availableReceipts.map((receipt) => (
                <div key={receipt.id} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="text-sm font-medium text-black">{receipt.receiptNo}</div>
                      <div className="text-xs text-gray-500">{receipt.date} • {receipt.paymentMode}</div>
                    </div>
                  </div>
                  <div className="space-y-1 text-xs mb-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Total Amount</span>
                      <span className="text-black">₹{receipt.amount.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Already Allocated</span>
                      <span className="text-orange-600">₹{receipt.allocated.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Remaining</span>
                      <span className="font-medium text-green-600">₹{receipt.remaining.toFixed(2)}</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">Allocate to this Pro-forma</label>
                    <input
                      type="number"
                      step="0.01"
                      max={Math.min(receipt.remaining, balanceAmount)}
                      placeholder="0.00"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => {
                // Apply allocations
                setShowAllocationDrawer(false);
              }}
              className="w-full px-4 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors"
            >
              Apply Allocations
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
