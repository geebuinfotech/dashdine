import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  MapPin,
  Building2,
  CheckCircle2,
  AlertTriangle,
  Eye,
  TrendingUp,
  Settings,
  History
} from 'lucide-react';

interface OutletFormProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
  editOutlet?: any;
}

export default function OutletForm({ onBack, onNavigate, editOutlet }: OutletFormProps) {
  const [formData, setFormData] = useState({
    code: editOutlet?.code || '',
    name: editOutlet?.name || '',
    address: editOutlet?.address || '',
    city: editOutlet?.city || '',
    region: editOutlet?.region || 'Dubai',
    phone: editOutlet?.phone || '',
    email: editOutlet?.email || '',
    trn: editOutlet?.trn || '',
    timezone: editOutlet?.timezone || 'Asia/Dubai',
    currency: editOutlet?.currency || 'AED',
    fiscalStart: editOutlet?.fiscalStart || '2024-01-01',
    manager: editOutlet?.manager || '',
    kitchenType: editOutlet?.kitchenType || 'Restaurant',
    status: editOutlet?.status || 'Active'
  });

  const [financeMapping, setFinanceMapping] = useState({
    cashAccount: editOutlet?.cashAccount || '',
    bankAccount: editOutlet?.bankAccount || '',
    cardClearingAccount: editOutlet?.cardClearingAccount || '',
    salesRevenueAccount: editOutlet?.salesRevenueAccount || '',
    vatOutputAccount: editOutlet?.vatOutputAccount || '',
    salesReturnsAccount: editOutlet?.salesReturnsAccount || '',
    discountsAccount: editOutlet?.discountsAccount || '',
    roundingAccount: editOutlet?.roundingAccount || '',
    pettyCashExpenseAccount: editOutlet?.pettyCashExpenseAccount || ''
  });

  const [activeTab, setActiveTab] = useState<'mapping' | 'defaults' | 'centers' | 'numbering' | 'audit'>('mapping');

  const mappingHealth = () => {
    const required = ['cashAccount', 'salesRevenueAccount', 'vatOutputAccount'];
    const missing = required.filter(key => !financeMapping[key as keyof typeof financeMapping]);
    
    if (missing.length === 0) return { status: 'OK', color: 'green', message: 'All required mappings complete' };
    if (missing.length <= 1) return { status: 'Partial', color: 'yellow', message: `${missing.length} mapping missing` };
    return { status: 'Missing', color: 'red', message: `${missing.length} mappings missing` };
  };

  const health = mappingHealth();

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
                <h1 className="text-xl font-bold text-black">Outlet</h1>
                <p className="text-sm text-gray-500">Configure outlet details and finance mappings</p>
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
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full whitespace-nowrap">
                {formData.status}
              </span>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <Save className="w-4 h-4" />
                Save & Configure Mapping
              </button>
              <button
                onClick={onBack}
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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
            <div>
              <div className="text-xs text-gray-500 mb-1">Outlet Name</div>
              <div className="font-medium text-black">{formData.name || '-'}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">City / Region</div>
              <div className="font-medium text-black">{formData.city || '-'} / {formData.region}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">TRN</div>
              <div className="font-mono text-xs text-black">{formData.trn || '-'}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Timezone</div>
              <div className="font-medium text-black">{formData.timezone}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Currency</div>
              <div className="font-medium text-black">{formData.currency}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Fiscal Start</div>
              <div className="font-medium text-black">{formData.fiscalStart}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Panel Layout */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel - Identity */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Outlet Identity</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Outlet Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Main Branch - Downtown"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Address *
                  </label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Building address..."
                    rows={3}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      City *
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
                      Region
                    </label>
                    <select
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option>Dubai</option>
                      <option>Abu Dhabi</option>
                      <option>Sharjah</option>
                      <option>Ajman</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+971 4 123 4567"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="branch@dashdine.com"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Additional Info</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Manager Name
                  </label>
                  <input
                    type="text"
                    value={formData.manager}
                    onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Kitchen Type
                  </label>
                  <select
                    value={formData.kitchenType}
                    onChange={(e) => setFormData({ ...formData, kitchenType: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option>Restaurant</option>
                    <option>Cloud Kitchen</option>
                    <option>Cafe</option>
                    <option>Catering</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-3">Notes</h3>
              <textarea
                rows={4}
                placeholder="Additional notes about this outlet..."
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B] resize-none"
              />
            </div>
          </div>

          {/* Center Panel - Tabs */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              {/* Tabs Header */}
              <div className="border-b border-gray-200">
                <div className="flex items-center px-4 overflow-x-auto">
                  {[
                    { id: 'mapping', label: 'Finance Mapping' },
                    { id: 'defaults', label: 'Defaults & Rules' },
                    { id: 'centers', label: 'Cost Centers' },
                    { id: 'numbering', label: 'Numbering Series' },
                    { id: 'audit', label: 'Audit' }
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
                {activeTab === 'mapping' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm font-medium text-blue-900 mb-1">
                            Finance Mapping Required
                          </div>
                          <div className="text-sm text-blue-700">
                            Map this outlet to GL accounts for automatic posting from POS, BillPro, and StockIQ.
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="text-sm font-bold text-black">Required Mappings</div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Cash Account *
                        </label>
                        <select
                          value={financeMapping.cashAccount}
                          onChange={(e) => setFinanceMapping({ ...financeMapping, cashAccount: e.target.value })}
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">Select cash account...</option>
                          <option value="CSH-001">CSH-001 - Main Branch Cash Drawer 1</option>
                          <option value="CSH-002">CSH-002 - Marina Mall Cash Drawer</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Bank Account
                        </label>
                        <select
                          value={financeMapping.bankAccount}
                          onChange={(e) => setFinanceMapping({ ...financeMapping, bankAccount: e.target.value })}
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">Select bank account...</option>
                          <option value="BNK-001">BNK-001 - Emirates NBD</option>
                          <option value="BNK-002">BNK-002 - ADCB</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Clearing Account
                        </label>
                        <select
                          value={financeMapping.cardClearingAccount}
                          onChange={(e) => setFinanceMapping({ ...financeMapping, cardClearingAccount: e.target.value })}
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">Select clearing account...</option>
                          <option value="CLR-001">CLR-001 - Card Clearing - Network</option>
                          <option value="CLR-002">CLR-002 - Gateway Clearing - Stripe</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Default Sales Revenue Account *
                        </label>
                        <select
                          value={financeMapping.salesRevenueAccount}
                          onChange={(e) => setFinanceMapping({ ...financeMapping, salesRevenueAccount: e.target.value })}
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">Select revenue account...</option>
                          <option value="4100">4100 - Sales Revenue</option>
                          <option value="4110">4110 - Food Sales</option>
                          <option value="4120">4120 - Beverage Sales</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Default VAT Output Account *
                        </label>
                        <select
                          value={financeMapping.vatOutputAccount}
                          onChange={(e) => setFinanceMapping({ ...financeMapping, vatOutputAccount: e.target.value })}
                          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                        >
                          <option value="">Select VAT account...</option>
                          <option value="2200">2200 - VAT Output</option>
                          <option value="2201">2201 - VAT Payable</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200 space-y-3">
                      <div className="text-sm font-bold text-black">Optional Mappings</div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1.5">
                            Sales Returns Account
                          </label>
                          <select
                            value={financeMapping.salesReturnsAccount}
                            onChange={(e) => setFinanceMapping({ ...financeMapping, salesReturnsAccount: e.target.value })}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select...</option>
                            <option value="4900">4900 - Sales Returns</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1.5">
                            Discounts Account
                          </label>
                          <select
                            value={financeMapping.discountsAccount}
                            onChange={(e) => setFinanceMapping({ ...financeMapping, discountsAccount: e.target.value })}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select...</option>
                            <option value="4950">4950 - Discounts</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1.5">
                            Rounding Account
                          </label>
                          <select
                            value={financeMapping.roundingAccount}
                            onChange={(e) => setFinanceMapping({ ...financeMapping, roundingAccount: e.target.value })}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select...</option>
                            <option value="4990">4990 - Rounding</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1.5">
                            Petty Cash Expense
                          </label>
                          <select
                            value={financeMapping.pettyCashExpenseAccount}
                            onChange={(e) => setFinanceMapping({ ...financeMapping, pettyCashExpenseAccount: e.target.value })}
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                          >
                            <option value="">Select...</option>
                            <option value="5400">5400 - Petty Cash Expenses</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-green-700">
                          Cannot activate outlet until minimum mapping is complete: Cash Account, Sales Revenue, and VAT Output.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'defaults' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Default Cost Center
                      </label>
                      <select className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]">
                        <option value="">None</option>
                        <option>CC-KIT - Kitchen Operations</option>
                        <option>CC-BAR - Bar & Beverages</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Auto-tag Rules
                      </label>
                      <div className="text-sm text-gray-600 mb-2">
                        Automatically assign cost centers based on document type or category
                      </div>
                      <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                        + Add Rule
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'centers' && (
                  <div className="space-y-4">
                    <div className="text-sm text-gray-600">
                      Select which cost centers are allowed for this outlet
                    </div>
                    <div className="space-y-2">
                      {['CC-KIT - Kitchen Operations', 'CC-BAR - Bar & Beverages', 'CC-DEL - Delivery', 'CC-CAT - Catering'].map((center) => (
                        <label key={center} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                          />
                          <span className="text-sm text-gray-700">{center}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'numbering' && (
                  <div className="space-y-4">
                    <div className="text-sm text-gray-600">
                      Configure document numbering series for this outlet
                    </div>
                    <div className="space-y-3">
                      {['Sales Invoice', 'Receipt', 'Payment', 'Journal Voucher'].map((doc) => (
                        <div key={doc} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm font-medium text-black">{doc}</div>
                          <div className="text-xs font-mono text-gray-600">OUT-001-{doc.substring(0, 2).toUpperCase()}-####</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'audit' && (
                  <div className="space-y-3">
                    {[
                      { action: 'Outlet Created', user: 'Admin', date: '2025-01-01', details: 'Initial setup' },
                      { action: 'Finance Mapping Added', user: 'Finance Manager', date: '2025-01-02', details: 'Cash and bank accounts mapped' },
                      { action: 'VAT Enabled', user: 'Sarah K.', date: '2025-01-03', details: 'VAT output account configured' }
                    ].map((log, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <History className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-black">{log.action}</div>
                          <div className="text-xs text-gray-500 mt-1">
                            {log.user} • {log.date} • {log.details}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel - Health & Quick Actions */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4 sticky top-24">
              <h3 className="text-sm font-bold text-black mb-4">Mapping Health</h3>
              
              <div className={`p-4 rounded-lg mb-4 ${
                health.color === 'green' ? 'bg-green-50 border border-green-200' :
                health.color === 'yellow' ? 'bg-yellow-50 border border-yellow-200' :
                'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-start gap-3 max-2xl:flex-wrap">
                  {health.color === 'green' ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className={`w-5 h-5 ${health.color === 'yellow' ? 'text-yellow-600' : 'text-red-600'} flex-shrink-0 mt-0.5`} />
                  )}
                  <div>
                    <div className={`text-sm font-medium mb-1 ${
                      health.color === 'green' ? 'text-green-900' :
                      health.color === 'yellow' ? 'text-yellow-900' :
                      'text-red-900'
                    }`}>
                      {health.status}
                    </div>
                    <div className={`text-sm ${
                      health.color === 'green' ? 'text-green-700' :
                      health.color === 'yellow' ? 'text-yellow-700' :
                      'text-red-700'
                    }`}>
                      {health.message}
                    </div>
                  </div>
                </div>
              </div>

              {health.status !== 'OK' && (
                <div className="mb-4">
                  <div className="text-xs font-bold text-black mb-2">Missing Accounts:</div>
                  <div className="space-y-1 text-xs text-red-600">
                    {!financeMapping.cashAccount && <div>• Cash Account</div>}
                    {!financeMapping.salesRevenueAccount && <div>• Sales Revenue Account</div>}
                    {!financeMapping.vatOutputAccount && <div>• VAT Output Account</div>}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-gray-200 space-y-2">
                <h4 className="text-xs font-bold text-black mb-2">Quick Links</h4>
                <button
                  onClick={() => onNavigate('bank-accounts')}
                  className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left"
                >
                  <Building2 className="w-4 h-4" />
                  Bank & Cash Accounts
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                  <Settings className="w-4 h-4" />
                  Posting Console
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                  <TrendingUp className="w-4 h-4" />
                  Outlet P&L
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
