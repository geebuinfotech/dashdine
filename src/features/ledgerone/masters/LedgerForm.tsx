import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  ChevronDown,
  Building2,
  User,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  FileText,
  DollarSign,
  Clock,
  Tag,
  AlertCircle,
  CheckCircle2,
  Plus,
  X,
  Calendar
} from 'lucide-react';

interface LedgerFormProps {
  type: 'customers' | 'vendors' | 'staff';
  onBack: () => void;
  onSave: () => void;
  editLedger?: any;
}

export default function LedgerForm({ type, onBack, onSave, editLedger }: LedgerFormProps) {
  const [activeTab, setActiveTab] = useState<'contacts' | 'mapping' | 'opening' | 'activity' | 'notes'>('contacts');
  const [formData, setFormData] = useState({
    code: editLedger?.code || '',
    name: editLedger?.name || '',
    company: editLedger?.company || '',
    displayName: editLedger?.displayName || '',
    phone: editLedger?.phone || '',
    email: editLedger?.email || '',
    trn: editLedger?.trn || '',
    address: editLedger?.address || '',
    city: editLedger?.city || '',
    country: editLedger?.country || 'UAE',
    creditEnabled: editLedger?.creditEnabled ?? false,
    creditLimit: editLedger?.creditLimit || '',
    paymentTerms: editLedger?.paymentTerms || '30',
    creditHold: editLedger?.creditHold ?? false,
    group: editLedger?.group || '',
    department: editLedger?.department || '',
    staffId: editLedger?.staffId || '',
    status: editLedger?.status || 'Active',
    tags: editLedger?.tags || []
  });

  const [controlMapping, setControlMapping] = useState({
    controlAccount: editLedger?.controlAccount || '',
    creditLiability: '',
    badDebtExpense: '',
    advancesAccount: '',
    returnsAccount: ''
  });

  const [openingBalances, setOpeningBalances] = useState<any[]>([
    { id: '1', type: 'Dr', reference: '', date: '2025-01-01', dueDate: '2025-01-31', amount: 0, notes: '' }
  ]);

  const [openingType, setOpeningType] = useState<'Dr' | 'Cr'>('Dr');

  const getTypeLabel = () => {
    switch (type) {
      case 'customers': return 'Customer';
      case 'vendors': return 'Vendor';
      case 'staff': return 'Staff';
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 0
    }).format(value);
  };

  const addOpeningLine = () => {
    setOpeningBalances([
      ...openingBalances,
      {
        id: Date.now().toString(),
        type: openingType,
        reference: '',
        date: '2025-01-01',
        dueDate: '2025-01-31',
        amount: 0,
        notes: ''
      }
    ]);
  };

  const removeOpeningLine = (id: string) => {
    setOpeningBalances(openingBalances.filter(line => line.id !== id));
  };

  const updateOpeningLine = (id: string, field: string, value: any) => {
    setOpeningBalances(openingBalances.map(line =>
      line.id === id ? { ...line, [field]: value } : line
    ));
  };

  const totalOpeningDr = openingBalances
    .filter(line => line.type === 'Dr')
    .reduce((sum, line) => sum + (parseFloat(line.amount) || 0), 0);

  const totalOpeningCr = openingBalances
    .filter(line => line.type === 'Cr')
    .reduce((sum, line) => sum + (parseFloat(line.amount) || 0), 0);

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      {/* Sticky Header */}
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
                <h1 className="text-xl font-bold text-black">New {getTypeLabel()} Ledger</h1>
                <p className="text-sm text-gray-500">Create a new ledger entry</p>
              </div>
            </div>

            {/* Center */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Code:</span>
                <span className="text-sm font-mono font-medium text-black">
                  {formData.code || 'Auto-generated'}
                </span>
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full whitespace-nowrap">
                {getTypeLabel()}
              </span>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button
                onClick={onSave}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Save className="w-4 h-4" />
                Save & New
              </button>
              <button
                onClick={onSave}
                className="flex items-center gap-2 px-6 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
              >
                <Save className="w-4 h-4" />
                Save
              </button>
            </div>
          </div>
        </div>

        {/* Meta Strip */}
        <div className="px-4 sm:px-6 py-3 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center gap-4 max-2xl:flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">Group:</span>
              <select
                value={formData.group}
                onChange={(e) => setFormData({ ...formData, group: e.target.value })}
                className="px-3 py-1 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option value="">Select...</option>
                {type === 'customers' && (
                  <>
                    <option>Corporate</option>
                    <option>Catering</option>
                    <option>Events</option>
                    <option>Hotel</option>
                  </>
                )}
                {type === 'vendors' && (
                  <>
                    <option>Food Supplier</option>
                    <option>Dairy</option>
                    <option>Packaging</option>
                    <option>Services</option>
                  </>
                )}
                {type === 'staff' && (
                  <>
                    <option>Kitchen</option>
                    <option>Service</option>
                    <option>Management</option>
                    <option>Admin</option>
                  </>
                )}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">Status:</span>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="px-3 py-1 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Tag className="w-3 h-3 text-gray-400" />
              <span className="text-xs text-gray-500">Tags:</span>
              <button className="px-3 py-1 bg-white border border-gray-200 rounded text-xs text-gray-700 hover:bg-gray-50 transition-colors whitespace-nowrap">
                + Add Tag
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Panel Layout */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Left Panel - Identity & Compliance */}
          <div className="xl:col-span-3 space-y-4">
            {/* Basic Info */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Basic Info</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    {type === 'staff' ? 'Full Name' : 'Name'} *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter name"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                {type !== 'staff' && (
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Enter company"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={formData.displayName}
                    onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                    placeholder="Display name"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+971 50 123 4567"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@example.com"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                {type === 'staff' && (
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Staff ID
                    </label>
                    <input
                      type="text"
                      value={formData.staffId}
                      onChange={(e) => setFormData({ ...formData, staffId: e.target.value })}
                      placeholder="Staff ID"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Tax / Compliance */}
            {type !== 'staff' && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-bold text-black mb-4">Tax & Compliance</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      TRN / VAT Number
                    </label>
                    <input
                      type="text"
                      value={formData.trn}
                      onChange={(e) => setFormData({ ...formData, trn: e.target.value })}
                      placeholder="100123456700003"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Billing Address
                    </label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Enter address"
                      rows={3}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">
                        City
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="Dubai"
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">
                        Country
                      </label>
                      <input
                        type="text"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Credit Settings */}
            {type !== 'staff' && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-bold text-black mb-4">Credit Settings</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.creditEnabled}
                      onChange={(e) => setFormData({ ...formData, creditEnabled: e.target.checked })}
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <span className="text-sm text-gray-700">Credit Enabled</span>
                  </label>

                  {formData.creditEnabled && (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">
                          Credit Limit (AED)
                        </label>
                        <input
                          type="number"
                          value={formData.creditLimit}
                          onChange={(e) => setFormData({ ...formData, creditLimit: e.target.value })}
                          placeholder="50000"
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">
                          Payment Terms
                        </label>
                        <select
                          value={formData.paymentTerms}
                          onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="7">Net 7 Days</option>
                          <option value="15">Net 15 Days</option>
                          <option value="30">Net 30 Days</option>
                          <option value="45">Net 45 Days</option>
                          <option value="60">Net 60 Days</option>
                        </select>
                      </div>

                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.creditHold}
                          onChange={(e) => setFormData({ ...formData, creditHold: e.target.checked })}
                          className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                        />
                        <span className="text-sm text-red-600 font-medium">Credit Hold</span>
                      </label>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Staff Info */}
            {type === 'staff' && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-bold text-black mb-4">Staff Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Department
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="">Select...</option>
                      <option>Kitchen</option>
                      <option>Service</option>
                      <option>Management</option>
                      <option>Admin</option>
                    </select>
                  </div>

                  <div className="text-xs text-gray-500">
                    Payroll mode: Link to StaffSuite (optional)
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Center Panel - Tabs */}
          <div className="xl:col-span-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              {/* Tabs Header */}
              <div className="border-b border-gray-200">
                <div className="flex items-center overflow-x-auto">
                  {[
                    { id: 'contacts', label: 'Contacts & Addresses' },
                    { id: 'mapping', label: 'Control Account Mapping' },
                    { id: 'opening', label: 'Opening Balances' },
                    { id: 'activity', label: 'Documents / Activity' },
                    { id: 'notes', label: 'Notes & Attachments' }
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
              <div className="p-4 sm:p-6">
                {activeTab === 'contacts' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600">
                        Add multiple contact persons and addresses for this {type.slice(0, -1)}.
                      </div>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
                      <Plus className="w-4 h-4" />
                      Add Contact / Address
                    </button>
                  </div>
                )}

                {activeTab === 'mapping' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm font-medium text-blue-900 mb-1">
                            Control Account Mapping
                          </div>
                          <div className="text-sm text-blue-700">
                            All transactions for this ledger will post to the selected control account in the GL.
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {type === 'customers' ? 'AR Control Account' : type === 'vendors' ? 'AP Control Account' : 'Payroll Payable'} *
                      </label>
                      <select
                        value={controlMapping.controlAccount}
                        onChange={(e) => setControlMapping({ ...controlMapping, controlAccount: e.target.value })}
                        className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select control account...</option>
                        {type === 'customers' && (
                          <>
                            <option value="1200">1200 - Accounts Receivable</option>
                            <option value="1201">1201 - AR - Corporate</option>
                          </>
                        )}
                        {type === 'vendors' && (
                          <>
                            <option value="2101">2101 - Accounts Payable</option>
                            <option value="2102">2102 - AP - Food Suppliers</option>
                          </>
                        )}
                        {type === 'staff' && (
                          <>
                            <option value="2110">2110 - Payroll Payable</option>
                            <option value="1210">1210 - Staff Advances</option>
                          </>
                        )}
                      </select>
                    </div>

                    {type === 'customers' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Customer Credit Liability (Optional)
                          </label>
                          <select
                            value={controlMapping.creditLiability}
                            onChange={(e) => setControlMapping({ ...controlMapping, creditLiability: e.target.value })}
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select account...</option>
                            <option value="2105">2105 - Customer Credits</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Bad Debt / Write-off (Optional)
                          </label>
                          <select
                            value={controlMapping.badDebtExpense}
                            onChange={(e) => setControlMapping({ ...controlMapping, badDebtExpense: e.target.value })}
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select account...</option>
                            <option value="5450">5450 - Bad Debt Expense</option>
                          </select>
                        </div>
                      </>
                    )}

                    {type === 'vendors' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Vendor Advances (Optional)
                          </label>
                          <select
                            value={controlMapping.advancesAccount}
                            onChange={(e) => setControlMapping({ ...controlMapping, advancesAccount: e.target.value })}
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select account...</option>
                            <option value="1205">1205 - Vendor Advances</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Purchase Returns / Debit Notes (Optional)
                          </label>
                          <select
                            value={controlMapping.returnsAccount}
                            onChange={(e) => setControlMapping({ ...controlMapping, returnsAccount: e.target.value })}
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select account...</option>
                            <option value="2106">2106 - Purchase Returns</option>
                          </select>
                        </div>
                      </>
                    )}

                    {type === 'staff' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Staff Advances Account
                          </label>
                          <select
                            value={controlMapping.advancesAccount}
                            onChange={(e) => setControlMapping({ ...controlMapping, advancesAccount: e.target.value })}
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select account...</option>
                            <option value="1210">1210 - Staff Advances</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tips Payable (Optional)
                          </label>
                          <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                            <option value="">Select account...</option>
                            <option value="2115">2115 - Tips Payable</option>
                          </select>
                        </div>
                      </>
                    )}

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-green-700">
                          Selected control accounts must be active and have posting enabled.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'opening' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm font-medium text-yellow-900 mb-1">
                            Opening Balances
                          </div>
                          <div className="text-sm text-yellow-700">
                            Add opening balance entries for this ledger. Multiple lines can be added for proper aging.
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-700">Opening Type:</span>
                        <div className="flex items-center gap-2 max-2xl:flex-wrap">
                          <button
                            onClick={() => setOpeningType('Dr')}
                            className={`whitespace-nowrap px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                              openingType === 'Dr'
                                ? 'bg-orange-100 text-orange-700'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            Debit (Dr)
                          </button>
                          <button
                            onClick={() => setOpeningType('Cr')}
                            className={`whitespace-nowrap px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                              openingType === 'Cr'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            Credit (Cr)
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={addOpeningLine}
                        className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap"
                      >
                        <Plus className="w-4 h-4" />
                        Add Opening Line
                      </button>
                    </div>

                    {/* Opening Lines Table */}
                    <div className="border border-gray-200 rounded-lg overflow-x-auto">
                      <table className="w-full min-w-[805px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-600">Type</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-600">Reference</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-600">Date</th>
                            {type !== 'staff' && (
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-600">Due Date</th>
                            )}
                            <th className="px-3 py-2 text-right text-xs font-medium text-gray-600">Amount (AED)</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-600">Notes</th>
                            <th className="px-3 py-2 text-center text-xs font-medium text-gray-600">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {openingBalances.map((line) => (
                            <tr key={line.id}>
                              <td className="px-3 py-2">
                                <span className={`whitespace-nowrap px-2 py-1 text-xs font-medium rounded ${
                                  line.type === 'Dr'
                                    ? 'bg-orange-100 text-orange-700'
                                    : 'bg-green-100 text-green-700'
                                }`}>
                                  {line.type}
                                </span>
                              </td>
                              <td className="px-3 py-2">
                                <input
                                  type="text"
                                  value={line.reference}
                                  onChange={(e) => updateOpeningLine(line.id, 'reference', e.target.value)}
                                  placeholder="INV-001"
                                  className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-1 focus:ring-[#F59E0B]"
                                />
                              </td>
                              <td className="px-3 py-2">
                                <input
                                  type="date"
                                  value={line.date}
                                  onChange={(e) => updateOpeningLine(line.id, 'date', e.target.value)}
                                  className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-1 focus:ring-[#F59E0B]"
                                />
                              </td>
                              {type !== 'staff' && (
                                <td className="px-3 py-2">
                                  <input
                                    type="date"
                                    value={line.dueDate}
                                    onChange={(e) => updateOpeningLine(line.id, 'dueDate', e.target.value)}
                                    className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-1 focus:ring-[#F59E0B]"
                                  />
                                </td>
                              )}
                              <td className="px-3 py-2">
                                <input
                                  type="number"
                                  value={line.amount}
                                  onChange={(e) => updateOpeningLine(line.id, 'amount', e.target.value)}
                                  placeholder="0.00"
                                  className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-xs text-black text-right focus:outline-none focus:ring-1 focus:ring-[#F59E0B]"
                                />
                              </td>
                              <td className="px-3 py-2">
                                <input
                                  type="text"
                                  value={line.notes}
                                  onChange={(e) => updateOpeningLine(line.id, 'notes', e.target.value)}
                                  placeholder="Notes"
                                  className="w-full px-2 py-1 bg-white border border-gray-200 rounded text-xs text-black focus:outline-none focus:ring-1 focus:ring-[#F59E0B]"
                                />
                              </td>
                              <td className="px-3 py-2 text-center">
                                <button
                                  onClick={() => removeOpeningLine(line.id)}
                                  className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot className="bg-gray-50 border-t border-gray-200">
                          <tr>
                            <td colSpan={type !== 'staff' ? 4 : 3} className="px-3 py-2 text-right text-sm font-medium text-gray-700">
                              Total Dr:
                            </td>
                            <td className="px-3 py-2 text-right text-sm font-bold text-orange-600">
                              {formatCurrency(totalOpeningDr)}
                            </td>
                            <td colSpan={2}></td>
                          </tr>
                          <tr>
                            <td colSpan={type !== 'staff' ? 4 : 3} className="px-3 py-2 text-right text-sm font-medium text-gray-700">
                              Total Cr:
                            </td>
                            <td className="px-3 py-2 text-right text-sm font-bold text-green-600">
                              {formatCurrency(totalOpeningCr)}
                            </td>
                            <td colSpan={2}></td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                        />
                        <span className="text-sm text-gray-700">Post opening entries now</span>
                      </label>
                      <button className="px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
                        Post Opening Entries
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'activity' && (
                  <div className="text-center py-8 text-gray-500">
                    <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <div className="text-sm">No documents or activity yet</div>
                  </div>
                )}

                {activeTab === 'notes' && (
                  <div className="space-y-4">
                    <textarea
                      placeholder="Add notes about this ledger..."
                      rows={6}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                    />
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                      <Plus className="w-4 h-4" />
                      Add Attachment
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel - Financial Snapshot */}
          <div className="xl:col-span-3 space-y-4">
            {/* Balance Snapshot */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Balance Snapshot</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Current Balance Dr:</span>
                  <span className="text-sm font-bold text-orange-600">{formatCurrency(totalOpeningDr)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Current Balance Cr:</span>
                  <span className="text-sm font-bold text-green-600">{formatCurrency(totalOpeningCr)}</span>
                </div>
                {type === 'customers' && formData.creditLimit && (
                  <>
                    <div className="pt-3 border-t border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-500">Credit Used:</span>
                        <span className="text-xs font-medium text-gray-700">
                          {((totalOpeningDr / parseFloat(formData.creditLimit || '1')) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#F59E0B]"
                          style={{ width: `${Math.min(((totalOpeningDr / parseFloat(formData.creditLimit || '1')) * 100), 100)}%` }}
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Quick Actions</h3>
              <div className="space-y-2">
                {type === 'customers' && (
                  <>
                    <button className="w-full px-4 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                      New Invoice
                    </button>
                    <button className="w-full px-4 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                      Receipt Payment
                    </button>
                    <button className="w-full px-4 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                      View Statement
                    </button>
                  </>
                )}
                {type === 'vendors' && (
                  <>
                    <button className="w-full px-4 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                      New Payment
                    </button>
                    <button className="w-full px-4 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                      Purchase Bill
                    </button>
                    <button className="w-full px-4 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                      View Statement
                    </button>
                  </>
                )}
                {type === 'staff' && (
                  <>
                    <button className="w-full px-4 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                      Advance Payment
                    </button>
                    <button className="w-full px-4 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                      Payroll JV
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Audit */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Audit</h3>
              <div className="space-y-2 text-xs text-gray-600">
                <div>Created by: Current User</div>
                <div>Created: {new Date().toLocaleDateString()}</div>
                <div>Last edited: -</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
