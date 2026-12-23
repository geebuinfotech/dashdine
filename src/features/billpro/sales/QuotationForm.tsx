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
  Clock,
  MapPin,
  Users,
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
  FileEdit,
  TrendingUp,
  Download,
  Package,
  Utensils,
  ChevronDown,
  Hash
} from 'lucide-react';

interface QuotationFormProps {
  onBack: () => void;
}

interface QuoteLine {
  id: string;
  type: 'item' | 'service' | 'package';
  description: string;
  qty: number;
  uom: string;
  unitPrice: number;
  discount: number;
  taxPercent: number;
  lineTotal: number;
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
}

export default function QuotationForm({ onBack }: QuotationFormProps) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [showCustomerSearch, setShowCustomerSearch] = useState(false);
  const [quoteType, setQuoteType] = useState<'standard' | 'catering' | 'package'>('standard');
  const [validUntil, setValidUntil] = useState('');
  const [salesperson, setSalesperson] = useState('');
  const [reference, setReference] = useState('');
  const [priceList, setPriceList] = useState('standard');
  const [quoteLines, setQuoteLines] = useState<QuoteLine[]>([]);
  const [requiresApproval, setRequiresApproval] = useState(false);
  const [requestDeposit, setRequestDeposit] = useState(false);
  const [depositAmount, setDepositAmount] = useState<number>(0);
  const [depositType, setDepositType] = useState<'fixed' | 'percentage'>('percentage');
  const [version, setVersion] = useState(1);
  const [status, setStatus] = useState<'draft' | 'sent' | 'accepted' | 'rejected' | 'expired'>('draft');

  // Catering specific fields
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [venue, setVenue] = useState('');
  const [headcount, setHeadcount] = useState<number>(0);
  const [serviceType, setServiceType] = useState<'delivery' | 'buffet' | 'live-counter'>('delivery');
  const [eventNotes, setEventNotes] = useState('');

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
      deliveryAddress: 'Same as billing'
    },
    {
      id: '2',
      name: 'Sarah Ahmed',
      company: 'Marina Hotels Group',
      trn: 'TRN87654321',
      phone: '+971-50-987-6543',
      email: 'procurement@marinahotels.ae',
      billingAddress: 'Dubai Marina, Tower A',
      deliveryAddress: 'Multiple locations'
    }
  ];

  const handleCustomerSelect = (cust: Customer) => {
    setCustomer(cust);
    setShowCustomerSearch(false);
  };

  const handleAddLine = () => {
    const newLine: QuoteLine = {
      id: Date.now().toString(),
      type: 'item',
      description: '',
      qty: 1,
      uom: 'pcs',
      unitPrice: 0,
      discount: 0,
      taxPercent: 5,
      lineTotal: 0,
      notes: ''
    };
    setQuoteLines([...quoteLines, newLine]);
  };

  const handleUpdateLine = (index: number, field: keyof QuoteLine, value: any) => {
    const updated = [...quoteLines];
    updated[index] = { ...updated[index], [field]: value };

    // Recalculate line total
    const line = updated[index];
    const subtotal = line.qty * line.unitPrice;
    const discountAmount = subtotal * (line.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    line.lineTotal = afterDiscount * (1 + line.taxPercent / 100);

    setQuoteLines(updated);

    // Check if approval needed
    if (line.discount > 20) {
      setRequiresApproval(true);
    }
  };

  const handleRemoveLine = (index: number) => {
    setQuoteLines(quoteLines.filter((_, i) => i !== index));
  };

  // Calculate totals
  const subtotal = quoteLines.reduce((sum, line) => {
    return sum + (line.qty * line.unitPrice);
  }, 0);

  const totalDiscount = quoteLines.reduce((sum, line) => {
    return sum + ((line.qty * line.unitPrice) * (line.discount / 100));
  }, 0);

  const taxableAmount = subtotal - totalDiscount;

  const totalTax = quoteLines.reduce((sum, line) => {
    const subtotal = line.qty * line.unitPrice;
    const discountAmount = subtotal * (line.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    return sum + (afterDiscount * (line.taxPercent / 100));
  }, 0);

  const grandTotal = taxableAmount + totalTax;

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
      console.log('Send Quote');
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
              <h1 className="text-xl font-bold text-black">New Quotation</h1>
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                QT-2025-{Math.floor(Math.random() * 1000).toString().padStart(4, '0')} v{version} • {new Date().toLocaleDateString()}
                <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  status === 'draft' ? 'bg-gray-100 text-gray-700' :
                  status === 'sent' ? 'bg-blue-100 text-blue-700' :
                  status === 'accepted' ? 'bg-green-100 text-green-700' :
                  status === 'rejected' ? 'bg-red-100 text-red-700' :
                  'bg-orange-100 text-orange-700'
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
              <span className="text-xs">F12</span> Send Quote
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
                  <FileEdit className="w-4 h-4" />
                  Create Revision
                </button>
                <div className="border-t border-gray-200 my-1" />
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Convert to Sales Order
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Convert to Pro-forma
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Convert to Invoice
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

      {/* Quote Meta Strip */}
      <div className="border-b border-gray-200 bg-gray-50 px-4 sm:px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Customer */}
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
                  <button
                    onClick={() => setShowCustomerSearch(true)}
                    className="text-xs text-[#F59E0B] hover:text-[#D97706]"
                  >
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

          {/* Quote Type */}
          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Quote Type *</label>
            <select
              value={quoteType}
              onChange={(e) => setQuoteType(e.target.value as any)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="standard">Standard</option>
              <option value="catering">Catering</option>
              <option value="package">Package</option>
            </select>
          </div>

          {/* Price List */}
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
              <option value="vip">VIP Pricing</option>
            </select>
          </div>

          {/* Valid Until */}
          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Valid Until *</label>
            <input
              type="date"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          {/* Salesperson */}
          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Salesperson</label>
            <select
              value={salesperson}
              onChange={(e) => setSalesperson(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="">Select...</option>
              <option value="admin">Admin</option>
              <option value="sales1">Sales Rep 1</option>
              <option value="sales2">Sales Rep 2</option>
            </select>
          </div>

          {/* Reference */}
          <div className="col-span-1">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Reference</label>
            <input
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="PO/Event ref"
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>
        </div>
      </div>

      {/* 3-Panel Working Area */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel - Customer & Event Details */}
        <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto max-h-[50vh] xl:max-h-none">
          <div className="p-4 space-y-4">
            {/* Customer Info Card */}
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

            {/* Catering/Event Block */}
            {quoteType === 'catering' && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-black mb-3 flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-[#F59E0B]" />
                  Event Details
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Event Name *</label>
                    <input
                      type="text"
                      value={eventName}
                      onChange={(e) => setEventName(e.target.value)}
                      placeholder="e.g., Annual Gala Dinner"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Date *</label>
                      <input
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Time</label>
                      <input
                        type="time"
                        value={eventTime}
                        onChange={(e) => setEventTime(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Venue / Delivery Location</label>
                    <input
                      type="text"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      placeholder="Enter venue address"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Headcount</label>
                    <input
                      type="number"
                      value={headcount || ''}
                      onChange={(e) => setHeadcount(parseInt(e.target.value) || 0)}
                      placeholder="Number of guests"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Service Type</label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value as any)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="delivery">Delivery Only</option>
                      <option value="buffet">Buffet Setup</option>
                      <option value="live-counter">Live Counter Service</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Special Requirements</label>
                    <textarea
                      value={eventNotes}
                      onChange={(e) => setEventNotes(e.target.value)}
                      placeholder="Dietary restrictions, setup notes..."
                      rows={3}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Terms & Conditions Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Terms & Conditions</h3>
              <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                <option value="standard">Standard Terms</option>
                <option value="catering">Catering Terms</option>
                <option value="custom">Custom Terms</option>
              </select>
              <div className="mt-2 text-xs text-gray-500">
                Payment due within 30 days. Prices valid for 14 days.
              </div>
            </div>

            {/* Attachments Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Attachments</h3>
              <button className="w-full px-3 py-2 bg-white border border-dashed border-gray-200 rounded-lg text-xs text-gray-500 hover:border-[#F59E0B]/50 hover:text-black transition-colors flex items-center justify-center gap-2">
                <Upload className="w-3.5 h-3.5" />
                Attach Menu / Proposal
              </button>
            </div>
          </div>
        </div>

        {/* Center Panel - Items & Services Grid */}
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
                <button
                  onClick={handleAddLine}
                  className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Line
                </button>
                <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
                  <Package className="w-3.5 h-3.5" />
                  Add Package
                </button>
              </div>

              <div className="text-xs text-gray-500">
                {quoteLines.length} line{quoteLines.length !== 1 ? 's' : ''}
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
                    Item / Service
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">
                    Qty
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">
                    UoM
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
                    Line Total
                  </th>
                  <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-16">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {quoteLines.map((line, index) => (
                  <tr key={line.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-3">
                      <select
                        value={line.type}
                        onChange={(e) => handleUpdateLine(index, 'type', e.target.value)}
                        className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="item">Item</option>
                        <option value="service">Service</option>
                        <option value="package">Package</option>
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

                {quoteLines.length === 0 && (
                  <tr>
                    <td colSpan={9} className="p-4 sm:p-6 lg:p-8 text-center">
                      <div className="text-gray-400 mb-2">No items added</div>
                      <button
                        onClick={handleAddLine}
                        className="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors"
                      >
                        + Add first item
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
                Revisions
              </button>
              <button className="px-3 py-1.5 text-gray-500 hover:text-black transition-colors whitespace-nowrap">
                Internal Notes
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel - Totals + Approval + Deposit */}
        <div className="w-full xl:w-96 border-t xl:border-t-0 xl:border-l border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Totals Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Quote Totals</h3>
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

            {/* Approval Card */}
            {requiresApproval && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-orange-900 mb-1">Approval Required</h3>
                    <p className="text-xs text-orange-700 mb-3">
                      This quotation requires manager approval due to high discount.
                    </p>
                    <button className="w-full px-3 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-xs font-medium rounded-lg transition-colors">
                      Request Approval
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Deposit Request Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-sm font-semibold text-black">Deposit Request</h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={requestDeposit}
                    onChange={(e) => setRequestDeposit(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#F59E0B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                </label>
              </div>

              {requestDeposit && (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">Deposit Type</label>
                    <div className="flex gap-2 max-sm:flex-wrap">
                      <button
                        onClick={() => setDepositType('percentage')}
                        className={`whitespace-nowrap flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          depositType === 'percentage'
                            ? 'bg-[#F59E0B] text-dd-navy'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Percentage
                      </button>
                      <button
                        onClick={() => setDepositType('fixed')}
                        className={`whitespace-nowrap flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          depositType === 'fixed'
                            ? 'bg-[#F59E0B] text-dd-navy'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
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

                  <div className="pt-2 border-t border-gray-200">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-600">Deposit Amount</span>
                      <span className="font-medium text-black">
                        ₹{(depositType === 'percentage' ? (grandTotal * depositAmount / 100) : depositAmount).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Remaining</span>
                      <span className="font-medium text-black">
                        ₹{(grandTotal - (depositType === 'percentage' ? (grandTotal * depositAmount / 100) : depositAmount)).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button className="w-full px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors">
                    Generate Payment Link
                  </button>
                </div>
              )}
            </div>

            {/* Send Options Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Send Options</h3>
              <div className="space-y-2">
                <button className="w-full px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5" />
                  Send via Email
                </button>
                <button className="w-full px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center gap-2">
                  <MessageCircle className="w-3.5 h-3.5" />
                  Send via WhatsApp
                </button>
                <button className="w-full px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors flex items-center gap-2">
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </button>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500">
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3" />
                  Track: Sent / Opened / Accepted
                </div>
              </div>
            </div>

            {/* Audit Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-2">Audit Trail</h3>
              <div className="text-xs text-gray-500 space-y-1">
                <div>Created by: Admin</div>
                <div>Created: {new Date().toLocaleString()}</div>
                <div>Version: {version}</div>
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
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500 max-sm:flex-wrap">
                      <span>{cust.phone}</span>
                      <span>•</span>
                      <span>{cust.email}</span>
                    </div>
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
