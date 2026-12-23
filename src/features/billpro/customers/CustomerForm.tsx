import { useState, useRef } from 'react';
import {
  ArrowLeft,
  Save,
  ChevronDown,
  MoreVertical,
  Plus,
  X,
  Building2,
  Phone,
  Mail,
  Hash,
  MapPin,
  CreditCard,
  FileText,
  Upload,
  DollarSign,
  AlertCircle,
  Check,
  Lock,
  TrendingUp,
  Calendar,
  Trash2,
  Download
} from 'lucide-react';

interface CustomerFormProps {
  onBack: () => void;
}

interface OpeningLine {
  id: string;
  type: 'dr' | 'cr';
  docRefNo: string;
  docDate: string;
  dueDate: string;
  amountExclVat: number;
  vatPercent: number;
  vatAmount: number;
  totalAmount: number;
  notes: string;
}

interface Address {
  id: string;
  label: string;
  addressLine: string;
  city: string;
  state: string;
  isDefault: boolean;
  isBilling: boolean;
}

export default function CustomerForm({ onBack }: CustomerFormProps) {
  const [customerType, setCustomerType] = useState<'individual' | 'company'>('company');
  const [group, setGroup] = useState('corporate');
  const [status, setStatus] = useState<'active' | 'inactive'>('active');
  const [customerName, setCustomerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [trn, setTrn] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [creditEnabled, setCreditEnabled] = useState(false);
  const [creditLimit, setCreditLimit] = useState<number>(0);
  const [paymentTerms, setPaymentTerms] = useState('net-30');
  const [creditHold, setCreditHold] = useState(false);
  const [creditHoldReason, setCreditHoldReason] = useState('');
  const [activeTab, setActiveTab] = useState<'contacts' | 'preferences' | 'opening' | 'documents' | 'notes'>('contacts');
  const [openingType, setOpeningType] = useState<'dr' | 'cr'>('dr');
  const [openingLines, setOpeningLines] = useState<OpeningLine[]>([]);
  const [postToLedger, setPostToLedger] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [priceList, setPriceList] = useState('standard');
  const [tags, setTags] = useState<string[]>([]);

  const handleAddOpeningLine = () => {
    const newLine: OpeningLine = {
      id: Date.now().toString(),
      type: openingType,
      docRefNo: '',
      docDate: '',
      dueDate: '',
      amountExclVat: 0,
      vatPercent: 5,
      vatAmount: 0,
      totalAmount: 0,
      notes: ''
    };
    setOpeningLines([...openingLines, newLine]);
  };

  const handleUpdateOpeningLine = (index: number, field: keyof OpeningLine, value: any) => {
    const updated = [...openingLines];
    updated[index] = { ...updated[index], [field]: value };

    // Recalculate totals
    const line = updated[index];
    line.vatAmount = line.amountExclVat * (line.vatPercent / 100);
    line.totalAmount = line.amountExclVat + line.vatAmount;

    setOpeningLines(updated);
  };

  const handleRemoveOpeningLine = (index: number) => {
    setOpeningLines(openingLines.filter((_, i) => i !== index));
  };

  const handleAddAddress = () => {
    const newAddress: Address = {
      id: Date.now().toString(),
      label: 'New Address',
      addressLine: '',
      city: '',
      state: '',
      isDefault: addresses.length === 0,
      isBilling: false
    };
    setAddresses([...addresses, newAddress]);
  };

  const handleRemoveAddress = (index: number) => {
    setAddresses(addresses.filter((_, i) => i !== index));
  };

  const handleToggleTag = (tag: string) => {
    setTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Calculate totals
  const totalDr = openingLines.filter(l => l.type === 'dr').reduce((sum, l) => sum + l.totalAmount, 0);
  const totalCr = openingLines.filter(l => l.type === 'cr').reduce((sum, l) => sum + l.totalAmount, 0);
  const netOpening = totalDr - totalCr;

  // Mock outstanding data
  const outstanding = 12500.50;
  const creditBalance = 0;
  const overdueAmount = 3200.00;
  const aging = {
    current: 8500.50,
    days30: 2800.00,
    days60: 1200.00,
    days90: 0
  };

  return (
    <div className="h-full flex flex-col bg-white max-lg:block max-lg:overflow-y-auto">
      {/* Header Bar */}
      <div className="border-b border-gray-200 bg-white px-4 sm:px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-black">New Customer</h1>
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                CUST-{Math.floor(Math.random() * 10000).toString().padStart(5, '0')}
                <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {status.toUpperCase()}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-black hover:border-gray-300 transition-colors whitespace-nowrap">
              <Save className="w-4 h-4 inline mr-2" />
              Save
            </button>
            <div className="relative group">
              <button className="px-4 py-2 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-sm font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap">
                Save & Create
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Save & Create Quote
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Save & Create SO
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Save & Create Pro-forma
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Save & Create Invoice
                </button>
              </div>
            </div>
            <div className="relative group">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreVertical className="w-4 h-4 text-gray-600" />
              </button>
              <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Deactivate
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Merge Customer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meta Strip */}
      <div className="border-b border-gray-200 bg-gray-50 px-4 sm:px-6 py-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Type</label>
            <select
              value={customerType}
              onChange={(e) => setCustomerType(e.target.value as any)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="individual">Individual</option>
              <option value="company">Company</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Group</label>
            <select
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="retail">Retail</option>
              <option value="corporate">Corporate</option>
              <option value="catering">Catering</option>
              <option value="hotel">Hotel</option>
              <option value="franchise">Franchise</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Outlet Scope</label>
            <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
              <option value="all">All Outlets</option>
              <option value="main">Main Branch Only</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Salesperson</label>
            <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
              <option value="">None</option>
              <option value="sales1">Sales Rep 1</option>
              <option value="sales2">Sales Rep 2</option>
            </select>
          </div>

          <div className="lg:col-span-4">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Tags</label>
            <div className="flex gap-2 max-2xl:flex-wrap">
              {['VIP', 'Credit', 'Catering'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleToggleTag(tag)}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    tags.includes(tag)
                      ? 'bg-[#F59E0B] text-dd-navy'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3-Panel Working Area */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Left Panel - Identity & Compliance */}
        <div className="w-full xl:w-80 border-b xl:border-b-0 xl:border-r border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto max-h-[50vh] xl:max-h-none">
          <div className="p-4 space-y-4">
            {/* Basic Info */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Basic Info</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">
                    {customerType === 'company' ? 'Company Name *' : 'Customer Name *'}
                  </label>
                  <input
                    type="text"
                    value={customerType === 'company' ? companyName : customerName}
                    onChange={(e) => customerType === 'company' ? setCompanyName(e.target.value) : setCustomerName(e.target.value)}
                    placeholder={customerType === 'company' ? 'Enter company name' : 'Enter customer name'}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Phone *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971-XX-XXX-XXXX"
                      className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@company.com"
                      className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Customer Code</label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      defaultValue={`CUST-${Math.floor(Math.random() * 10000).toString().padStart(5, '0')}`}
                      className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Tax / Compliance */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Tax / Compliance</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">TRN / VAT Number</label>
                  <input
                    type="text"
                    value={trn}
                    onChange={(e) => setTrn(e.target.value)}
                    placeholder="TRN123456789"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Billing Address</label>
                  <textarea
                    value={billingAddress}
                    onChange={(e) => setBillingAddress(e.target.value)}
                    placeholder="Enter billing address"
                    rows={3}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">City</label>
                    <input
                      type="text"
                      placeholder="Dubai"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1.5 block">State</label>
                    <input
                      type="text"
                      placeholder="UAE"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Credit Settings */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Credit Settings</h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <div className="text-xs font-medium text-gray-700">Enable Credit</div>
                    <div className="text-[10px] text-gray-500 mt-0.5">Allow invoices on credit terms</div>
                  </div>
                  <div className="relative inline-flex items-center">
                    <input
                      type="checkbox"
                      checked={creditEnabled}
                      onChange={(e) => setCreditEnabled(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#F59E0B] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                  </div>
                </label>

                {creditEnabled && (
                  <>
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Credit Limit</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="number"
                          step="0.01"
                          value={creditLimit || ''}
                          onChange={(e) => setCreditLimit(parseFloat(e.target.value) || 0)}
                          placeholder="0.00"
                          className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Payment Terms</label>
                      <select
                        value={paymentTerms}
                        onChange={(e) => setPaymentTerms(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="net-7">Net 7 days</option>
                        <option value="net-15">Net 15 days</option>
                        <option value="net-30">Net 30 days</option>
                        <option value="net-60">Net 60 days</option>
                      </select>
                    </div>

                    <div className="pt-2 border-t border-gray-200">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <div className="text-xs font-medium text-gray-700 flex items-center gap-1">
                            <Lock className="w-3 h-3 text-red-600" />
                            Credit Hold
                          </div>
                          <div className="text-[10px] text-gray-500 mt-0.5">Block new transactions</div>
                        </div>
                        <div className="relative inline-flex items-center">
                          <input
                            type="checkbox"
                            checked={creditHold}
                            onChange={(e) => setCreditHold(e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-red-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-600"></div>
                        </div>
                      </label>

                      {creditHold && (
                        <div className="mt-2">
                          <input
                            type="text"
                            value={creditHoldReason}
                            onChange={(e) => setCreditHoldReason(e.target.value)}
                            placeholder="Reason for credit hold..."
                            className="w-full px-3 py-2 bg-white border border-red-200 rounded-lg text-xs text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                          />
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Center Panel - Tabs */}
        <div className="flex-none xl:flex-1 flex flex-col xl:overflow-hidden min-w-0">
          {/* Tab Headers */}
          <div className="border-b border-gray-200 bg-white px-4">
            <div className="flex items-center gap-1 overflow-x-auto">
              {[
                { id: 'contacts', label: 'Contacts & Addresses' },
                { id: 'preferences', label: 'Preferences' },
                { id: 'opening', label: 'Opening Invoices (Dr/Cr)' },
                { id: 'documents', label: 'Documents' },
                { id: 'notes', label: 'Notes & Attachments' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-shrink-0 whitespace-nowrap px-4 py-2.5 text-sm font-medium transition-colors relative ${
                    activeTab === tab.id ? 'text-[#F59E0B]' : 'text-gray-600 hover:text-black'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F59E0B]" />}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-auto p-4">
            {/* Contacts & Addresses Tab */}
            {activeTab === 'contacts' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <h3 className="text-sm font-semibold text-black">Delivery Addresses</h3>
                  <button
                    onClick={handleAddAddress}
                    className="px-3 py-1.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-xs font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Address
                  </button>
                </div>

                <div className="space-y-3">
                  {addresses.map((address, index) => (
                    <div key={address.id} className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <input
                          type="text"
                          value={address.label}
                          onChange={(e) => {
                            const updated = [...addresses];
                            updated[index].label = e.target.value;
                            setAddresses(updated);
                          }}
                          className="px-2 py-1 bg-gray-50 border border-gray-200 rounded text-sm font-medium text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                        <button
                          onClick={() => handleRemoveAddress(index)}
                          className="p-1 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>

                      <div className="space-y-2">
                        <textarea
                          value={address.addressLine}
                          onChange={(e) => {
                            const updated = [...addresses];
                            updated[index].addressLine = e.target.value;
                            setAddresses(updated);
                          }}
                          placeholder="Street address"
                          rows={2}
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={address.city}
                            onChange={(e) => {
                              const updated = [...addresses];
                              updated[index].city = e.target.value;
                              setAddresses(updated);
                            }}
                            placeholder="City"
                            className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          />
                          <input
                            type="text"
                            value={address.state}
                            onChange={(e) => {
                              const updated = [...addresses];
                              updated[index].state = e.target.value;
                              setAddresses(updated);
                            }}
                            placeholder="State"
                            className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          />
                        </div>

                        <div className="flex gap-3 text-xs max-2xl:flex-wrap">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={address.isDefault}
                              onChange={(e) => {
                                const updated = addresses.map((a, i) => ({
                                  ...a,
                                  isDefault: i === index ? e.target.checked : false
                                }));
                                setAddresses(updated);
                              }}
                              className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                            />
                            <span className="text-gray-600">Default</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={address.isBilling}
                              onChange={(e) => {
                                const updated = [...addresses];
                                updated[index].isBilling = e.target.checked;
                                setAddresses(updated);
                              }}
                              className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                            />
                            <span className="text-gray-600">Billing Address</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  ))}

                  {addresses.length === 0 && (
                    <div className="text-center py-8 text-gray-400 text-sm">
                      No addresses added yet
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <div className="space-y-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h3 className="text-sm font-semibold text-black mb-3">Pricing & Tax</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Default Price List</label>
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

                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Tax Profile</label>
                      <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                        <option value="standard">Standard VAT (5%)</option>
                        <option value="exempt">Tax Exempt</option>
                        <option value="zero">Zero Rated</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-gray-600 mb-1.5 block">Invoice Language</label>
                      <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                        <option value="en">English</option>
                        <option value="ar">Arabic</option>
                        <option value="both">Bilingual</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Opening Invoices Tab */}
            {activeTab === 'opening' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-semibold text-black">Opening Balances</h3>
                    <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 rounded-lg p-1 max-2xl:flex-wrap">
                      <button
                        onClick={() => setOpeningType('dr')}
                        className={`whitespace-nowrap px-3 py-1 text-xs font-medium rounded transition-colors ${
                          openingType === 'dr' ? 'bg-[#F59E0B] text-dd-navy' : 'text-gray-600 hover:text-black'
                        }`}
                      >
                        Dr (Customer Owes)
                      </button>
                      <button
                        onClick={() => setOpeningType('cr')}
                        className={`whitespace-nowrap px-3 py-1 text-xs font-medium rounded transition-colors ${
                          openingType === 'cr' ? 'bg-[#F59E0B] text-dd-navy' : 'text-gray-600 hover:text-black'
                        }`}
                      >
                        Cr (Advance Credit)
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:text-black hover:border-gray-300 transition-colors flex items-center gap-2 whitespace-nowrap">
                      <Download className="w-3.5 h-3.5" />
                      Import Excel
                    </button>
                    <button
                      onClick={handleAddOpeningLine}
                      className="px-3 py-1.5 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy text-xs font-medium rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Opening Line
                    </button>
                  </div>
                </div>

                {/* Opening Lines Table */}
                <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
                  <table className="w-full min-w-[920px]">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Doc Ref No</th>
                        <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Doc Date</th>
                        <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Due Date</th>
                        <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Amount Excl VAT</th>
                        <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-20">VAT %</th>
                        <th className="text-right text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-28">Total</th>
                        <th className="text-left text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3">Notes</th>
                        <th className="text-center text-[10px] font-semibold text-gray-600 uppercase tracking-wider p-3 w-16">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {openingLines.filter(l => l.type === openingType).map((line, index) => (
                        <tr key={line.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                          <td className="p-3">
                            <input
                              type="text"
                              value={line.docRefNo}
                              onChange={(e) => handleUpdateOpeningLine(openingLines.indexOf(line), 'docRefNo', e.target.value)}
                              placeholder="INV-001"
                              className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                            />
                          </td>
                          <td className="p-3">
                            <input
                              type="date"
                              value={line.docDate}
                              onChange={(e) => handleUpdateOpeningLine(openingLines.indexOf(line), 'docDate', e.target.value)}
                              className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                            />
                          </td>
                          <td className="p-3">
                            <input
                              type="date"
                              value={line.dueDate}
                              onChange={(e) => handleUpdateOpeningLine(openingLines.indexOf(line), 'dueDate', e.target.value)}
                              className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                            />
                          </td>
                          <td className="p-3">
                            <input
                              type="number"
                              step="0.01"
                              value={line.amountExclVat || ''}
                              onChange={(e) => handleUpdateOpeningLine(openingLines.indexOf(line), 'amountExclVat', parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                            />
                          </td>
                          <td className="p-3">
                            <input
                              type="number"
                              value={line.vatPercent}
                              onChange={(e) => handleUpdateOpeningLine(openingLines.indexOf(line), 'vatPercent', parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black text-right focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                            />
                          </td>
                          <td className="p-3">
                            <span className="text-xs font-medium text-[#F59E0B] text-right block">
                              ₹{line.totalAmount.toFixed(2)}
                            </span>
                          </td>
                          <td className="p-3">
                            <input
                              type="text"
                              value={line.notes}
                              onChange={(e) => handleUpdateOpeningLine(openingLines.indexOf(line), 'notes', e.target.value)}
                              placeholder="Optional notes"
                              className="w-full px-2 py-1 bg-white border border-gray-200 text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded"
                            />
                          </td>
                          <td className="p-3 text-center">
                            <button
                              onClick={() => handleRemoveOpeningLine(openingLines.indexOf(line))}
                              className="p-1.5 hover:bg-red-50 rounded transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-red-600" />
                            </button>
                          </td>
                        </tr>
                      ))}

                      {openingLines.filter(l => l.type === openingType).length === 0 && (
                        <tr>
                          <td colSpan={8} className="p-4 sm:p-6 lg:p-8 text-center">
                            <div className="text-gray-400 mb-2">No opening {openingType === 'dr' ? 'invoices' : 'credits'} added</div>
                            <button
                              onClick={handleAddOpeningLine}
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

                {/* Summary & Posting */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-y-2">
                    <div className="flex items-center gap-6 max-2xl:flex-wrap">
                      <div>
                        <div className="text-xs text-gray-500 mb-0.5">Total Dr (Receivables)</div>
                        <div className="text-lg font-bold text-black">₹{totalDr.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-0.5">Total Cr (Credits)</div>
                        <div className="text-lg font-bold text-green-600">₹{totalCr.toFixed(2)}</div>
                      </div>
                      <div className="pl-6 border-l border-gray-200">
                        <div className="text-xs text-gray-500 mb-0.5">Net Opening Balance</div>
                        <div className={`text-lg font-bold ${netOpening >= 0 ? 'text-[#F59E0B]' : 'text-green-600'}`}>
                          ₹{Math.abs(netOpening).toFixed(2)} {netOpening >= 0 ? 'Dr' : 'Cr'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 max-2xl:flex-wrap">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={postToLedger}
                          onChange={(e) => setPostToLedger(e.target.checked)}
                          className="w-4 h-4 text-[#F59E0B] focus:ring-[#F59E0B] rounded"
                        />
                        <span className="text-xs text-gray-600">Post to LedgerOne</span>
                      </label>
                      <button
                        disabled={openingLines.length === 0 || !postToLedger}
                        className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          openingLines.length > 0 && postToLedger
                            ? 'bg-green-600 hover:bg-green-700 text-white'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        Post Opening Entries
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-blue-700">
                        <div className="font-medium mb-1">LedgerOne Posting Pattern:</div>
                        <div className="space-y-1 text-[11px]">
                          <div>• Dr entries: Dr Accounts Receivable → Cr Opening Balance Offset</div>
                          <div>• Cr entries: Dr Opening Balance Offset → Cr Accounts Receivable</div>
                          <div>• Opening balances will appear in customer statements and aging reports</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Documents Tab */}
            {activeTab === 'documents' && (
              <div className="text-center py-8 text-gray-400 text-sm">
                Recent documents will appear here after customer is created
              </div>
            )}

            {/* Notes & Attachments Tab */}
            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-black mb-2 block">Internal Notes</label>
                  <textarea
                    placeholder="Add internal notes about this customer..."
                    rows={6}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-black mb-2 block">Attachments</label>
                  <button className="w-full px-4 py-8 bg-white border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-[#F59E0B]/50 hover:text-black transition-colors flex flex-col items-center justify-center gap-2">
                    <Upload className="w-8 h-8 text-gray-400" />
                    <div>Click to upload or drag and drop</div>
                    <div className="text-xs text-gray-400">Trade license, agreements, ID copies</div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Financial Snapshot */}
        <div className="w-full xl:w-80 border-t xl:border-t-0 xl:border-l border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* AR Snapshot */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">AR Snapshot</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Outstanding (Dr)</div>
                  <div className="text-xl sm:text-2xl font-bold text-[#F59E0B]">₹{outstanding.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Credit Balance</div>
                  <div className="text-lg font-medium text-green-600">₹{creditBalance.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Overdue Amount</div>
                  <div className="text-lg font-medium text-red-600">₹{overdueAmount.toFixed(2)}</div>
                </div>

                {creditEnabled && (
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">Credit Limit Used</span>
                      <span className="text-xs font-medium text-black">
                        {((outstanding / creditLimit) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          (outstanding / creditLimit) > 0.9 ? 'bg-red-600' : 'bg-[#F59E0B]'
                        }`}
                        style={{ width: `${Math.min((outstanding / creditLimit) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Aging */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Aging</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">Current (0-30 days)</span>
                  <span className="text-xs font-medium text-black">₹{aging.current.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">31-60 days</span>
                  <span className="text-xs font-medium text-orange-600">₹{aging.days30.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">61-90 days</span>
                  <span className="text-xs font-medium text-orange-700">₹{aging.days60.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-600">90+ days</span>
                  <span className="text-xs font-medium text-red-600">₹{aging.days90.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-black mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors">
                  Create Pro-forma
                </button>
                <button className="w-full px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors">
                  Receive Payment
                </button>
                <button className="w-full px-3 py-2 bg-white border border-gray-200 text-black text-xs font-medium rounded-lg hover:border-gray-300 transition-colors">
                  View Statement
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
