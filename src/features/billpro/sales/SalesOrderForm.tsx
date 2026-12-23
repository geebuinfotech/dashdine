import { useState, useRef } from 'react';
import {
  ArrowLeft,
  Search,
  Plus,
  X,
  Save,
  CheckCircle,
  Printer,
  Mail,
  MessageCircle,
  User,
  Phone,
  Building2,
  Calendar,
  Clock,
  MapPin,
  Truck,
  Package as PackageIcon,
  FileText,
  Upload,
  DollarSign,
  Percent,
  Trash2,
  AlertCircle,
  Check,
  AlertTriangle,
  Lock,
  Shield,
  MoreVertical,
  Copy,
  ChevronDown,
  Hash,
  CreditCard,
  Wallet,
  TrendingUp,
  Download
} from 'lucide-react';

interface SalesOrderFormProps {
  onBack: () => void;
}

interface OrderLine {
  id: string;
  type: 'item' | 'service';
  description: string;
  qty: number;
  uom: string;
  unitPrice: number;
  discount: number;
  taxPercent: number;
  lineTotal: number;
  fulfillmentStatus: 'pending' | 'allocated' | 'delivered';
  notes: string;
}

interface Customer {
  id: string;
  name: string;
  company: string;
  trn: string;
  phone: string;
  email: string;
  billingAddress: string;
  deliveryAddress: string;
  creditLimit: number;
  creditUsed: number;
  onCreditHold: boolean;
}

export default function SalesOrderForm({ onBack }: SalesOrderFormProps) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [showCustomerSearch, setShowCustomerSearch] = useState(false);
  const [sourceQuote, setSourceQuote] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery' | 'event'>('delivery');
  const [priceList, setPriceList] = useState('standard');
  const [paymentTerms, setPaymentTerms] = useState<'cash' | 'card' | 'bank' | 'credit'>('cash');
  const [salesperson, setSalesperson] = useState('');
  const [orderLines, setOrderLines] = useState<OrderLine[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [requiresApproval, setRequiresApproval] = useState(false);
  const [requireDeposit, setRequireDeposit] = useState(false);
  const [depositType, setDepositType] = useState<'fixed' | 'percentage'>('percentage');
  const [depositAmount, setDepositAmount] = useState<number>(30);
  const [depositStatus, setDepositStatus] = useState<'not-requested' | 'requested' | 'received' | 'partial'>('not-requested');
  const [depositReceived, setDepositReceived] = useState<number>(0);
  const [status, setStatus] = useState<'draft' | 'pending-approval' | 'confirmed' | 'partial' | 'closed' | 'cancelled'>('draft');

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
      deliveryAddress: 'Dubai Festival City, Hall 2',
      creditLimit: 50000,
      creditUsed: 12500,
      onCreditHold: false
    },
    {
      id: '2',
      name: 'Sarah Ahmed',
      company: 'Marina Hotels Group',
      trn: 'TRN87654321',
      phone: '+971-50-987-6543',
      email: 'procurement@marinahotels.ae',
      billingAddress: 'Dubai Marina, Tower A',
      deliveryAddress: 'Multiple locations',
      creditLimit: 100000,
      creditUsed: 85000,
      onCreditHold: true
    }
  ];

  const handleCustomerSelect = (cust: Customer) => {
    setCustomer(cust);
    setDeliveryAddress(cust.deliveryAddress);
    setShowCustomerSearch(false);
  };

  const handleAddLine = () => {
    const newLine: OrderLine = {
      id: Date.now().toString(),
      type: 'item',
      description: '',
      qty: 1,
      uom: 'pcs',
      unitPrice: 0,
      discount: 0,
      taxPercent: 5,
      lineTotal: 0,
      fulfillmentStatus: 'pending',
      notes: ''
    };
    setOrderLines([...orderLines, newLine]);
  };

  const handleUpdateLine = (index: number, field: keyof OrderLine, value: any) => {
    const updated = [...orderLines];
    updated[index] = { ...updated[index], [field]: value };

    // Recalculate line total
    const line = updated[index];
    const subtotal = line.qty * line.unitPrice;
    const discountAmount = subtotal * (line.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    line.lineTotal = afterDiscount * (1 + line.taxPercent / 100);

    setOrderLines(updated);

    if (line.discount > 20) {
      setRequiresApproval(true);
    }
  };

  const handleRemoveLine = (index: number) => {
    setOrderLines(orderLines.filter((_, i) => i !== index));
  };

  // Calculate totals
  const subtotal = orderLines.reduce((sum, line) => sum + (line.qty * line.unitPrice), 0);
  const totalDiscount = orderLines.reduce((sum, line) => sum + ((line.qty * line.unitPrice) * (line.discount / 100)), 0);
  const taxableAmount = subtotal - totalDiscount;
  const totalTax = orderLines.reduce((sum, line) => {
    const subtotal = line.qty * line.unitPrice;
    const discountAmount = subtotal * (line.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    return sum + (afterDiscount * (line.taxPercent / 100));
  }, 0);
  const grandTotal = taxableAmount + totalTax;

  const calculatedDeposit = depositType === 'percentage' 
    ? (grandTotal * depositAmount / 100) 
    : depositAmount;
  const balanceDue = grandTotal - depositReceived;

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
      console.log('Confirm SO');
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
              <h1 className="text-xl font-bold text-black">New Sales Order</h1>
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                SO-2025-{Math.floor(Math.random() * 1000).toString().padStart(4, '0')} • {new Date().toLocaleDateString()}
                <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  status === 'draft' ? 'bg-gray-100 text-gray-700' :
                  status === 'pending-approval' ? 'bg-yellow-100 text-yellow-700' :
                  status === 'confirmed' ? 'bg-green-100 text-green-700' :
                  status === 'partial' ? 'bg-blue-100 text-blue-700' :
                  status === 'closed' ? 'bg-gray-100 text-gray-600' :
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
            <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors whitespace-nowrap">
              <span className="text-xs">F12</span> Confirm SO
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
                <div className="border-t border-gray-200 my-1" />
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Convert to Invoice
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Convert to Pro-forma
                </button>
                <div className="border-t border-gray-200 my-1" />
                <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                  <X className="w-4 h-4" />
                  Cancel Order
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
            </div>
          </div>
        </div>
      </div>

      {/* SO Meta Strip */}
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
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Source Quote</label>
            <input
              type="text"
              value={sourceQuote}
              onChange={(e) => setSourceQuote(e.target.value)}
              placeholder="QT-2025-0001"
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Delivery Date *</label>
            <input
              type="date"
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="col-span-1">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Time</label>
            <input
              type="time"
              value={deliveryTime}
              onChange={(e) => setDeliveryTime(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Delivery Method</label>
            <select
              value={deliveryMethod}
              onChange={(e) => setDeliveryMethod(e.target.value as any)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="pickup">Pickup</option>
              <option value="delivery">Delivery</option>
              <option value="event">Event Service</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Payment Terms</label>
            <select
              value={paymentTerms}
              onChange={(e) => setPaymentTerms(e.target.value as any)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="cash">Cash</option>
              <option value="card">Card</option>
              <option value="bank">Bank Transfer</option>
              <option value="credit">Credit (30 days)</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3-Panel Working Area */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel */}
        <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto max-h-[50vh] xl:max-h-none">
          <div className="p-4 space-y-4">
            {customer && (
              <>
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
                      <div className="text-gray-500 mb-0.5">Contact</div>
                      <div className="text-black">{customer.phone}</div>
                    </div>
                  </div>

                  {/* Credit Status */}
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">Credit Limit</span>
                      <span className="text-xs font-medium text-black">₹{customer.creditLimit.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">Credit Used</span>
                      <span className="text-xs font-medium text-orange-600">₹{customer.creditUsed.toFixed(2)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${customer.creditUsed / customer.creditLimit > 0.9 ? 'bg-red-600' : 'bg-[#F59E0B]'}`}
                        style={{ width: `${Math.min((customer.creditUsed / customer.creditLimit) * 100, 100)}%` }}
                      ></div>
                    </div>
                    {customer.onCreditHold && (
                      <div className="mt-2 px-2 py-1 bg-red-50 border border-red-200 rounded text-xs text-red-700 flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Credit Hold - Requires Approval
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h3 className="text-sm font-semibold text-black mb-3 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#F59E0B]" />
                    Delivery Details
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Delivery Address *</label>
                      <textarea
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Enter delivery address"
                        rows={3}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Contact Person</label>
                      <input
                        type="text"
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        placeholder="Name"
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Contact Phone</label>
                      <input
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="+971-XX-XXX-XXXX"
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Special Instructions</label>
                      <textarea
                        value={specialInstructions}
                        onChange={(e) => setSpecialInstructions(e.target.value)}
                        placeholder="Dietary restrictions, setup notes..."
                        rows={3}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Attachments</h3>
              <button className="w-full px-3 py-2 bg-white border border-dashed border-gray-200 rounded-lg text-xs text-gray-500 hover:border-[#F59E0B]/50 hover:text-black transition-colors flex items-center justify-center gap-2">
                <Upload className="w-3.5 h-3.5" />
                Attach PO / Event Brief
              </button>
            </div>
          </div>
        </div>

        {/* Center Panel */}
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
                  className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Line
                </button>
              </div>
              <div className="text-xs text-gray-500">{orderLines.length} line{orderLines.length !== 1 ? 's' : ''}</div>
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            <table className="w-full min-w-[900px]">
              <thead className="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
                <tr>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Item / Service</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">Qty</th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">UoM</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-24">Unit Price</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">Disc %</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">Tax %</th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Line Total</th>
                  <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Status</th>
                  <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-16">Action</th>
                </tr>
              </thead>
              <tbody>
                {orderLines.map((line, index) => (
                  <tr key={line.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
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
                      <select
                        value={line.uom}
                        onChange={(e) => handleUpdateLine(index, 'uom', e.target.value)}
                        className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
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
                      <span className="text-xs font-medium text-[#F59E0B] text-right block">₹{line.lineTotal.toFixed(2)}</span>
                    </td>
                    <td className="p-3">
                      <select
                        value={line.fulfillmentStatus}
                        onChange={(e) => handleUpdateLine(index, 'fulfillmentStatus', e.target.value)}
                        className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="pending">Pending</option>
                        <option value="allocated">Allocated</option>
                        <option value="delivered">Delivered</option>
                      </select>
                    </td>
                    <td className="p-3 text-center">
                      <button onClick={() => handleRemoveLine(index)} className="p-1.5 hover:bg-red-50 rounded transition-colors">
                        <Trash2 className="w-3.5 h-3.5 text-red-600" />
                      </button>
                    </td>
                  </tr>
                ))}

                {orderLines.length === 0 && (
                  <tr>
                    <td colSpan={9} className="p-4 sm:p-6 lg:p-8 text-center">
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
              <button className="px-3 py-1.5 text-gray-500 hover:text-black transition-colors whitespace-nowrap">Delivery Schedule</button>
              <button className="px-3 py-1.5 text-gray-500 hover:text-black transition-colors whitespace-nowrap">SO History</button>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-full xl:w-96 border-t xl:border-t-0 xl:border-l border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto">
          <div className="p-4 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Order Totals</h3>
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

            {/* Deposit Handling */}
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

                  <div className="pt-2 border-t border-gray-200 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Required Deposit</span>
                      <span className="font-medium text-black">₹{calculatedDeposit.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Deposit Received</span>
                      <span className="font-medium text-green-600">₹{depositReceived.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold pt-2 border-t border-gray-200">
                      <span className="text-gray-700">Balance Due</span>
                      <span className="text-[#F59E0B]">₹{balanceDue.toFixed(2)}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Deposit Status</label>
                    <select
                      value={depositStatus}
                      onChange={(e) => setDepositStatus(e.target.value as any)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="not-requested">Not Requested</option>
                      <option value="requested">Requested</option>
                      <option value="partial">Partially Received</option>
                      <option value="received">Fully Received</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <button className="w-full px-3 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-xs font-medium rounded-lg transition-colors">
                      Request Deposit (Pro-forma)
                    </button>
                    <button className="w-full px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors">
                      Link Existing Receipt
                    </button>
                  </div>
                </div>
              )}
            </div>

            {requiresApproval && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-orange-900 mb-1">Approval Required</h3>
                    <p className="text-xs text-orange-700 mb-3">This order requires manager approval due to high discount.</p>
                    <button className="w-full px-3 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-xs font-medium rounded-lg transition-colors">
                      Request Approval
                    </button>
                  </div>
                </div>
              </div>
            )}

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
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-medium text-black mb-0.5">{cust.name}</div>
                        <div className="text-xs text-gray-500">{cust.company}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500">Credit Available</div>
                        <div className="text-sm font-medium text-green-600">
                          ₹{(cust.creditLimit - cust.creditUsed).toFixed(2)}
                        </div>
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
