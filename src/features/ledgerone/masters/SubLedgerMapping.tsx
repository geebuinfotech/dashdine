import { useState } from 'react';
import {
  Users,
  FileText,
  UserCircle,
  Save,
  RotateCcw,
  Download,
  Building2,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  ArrowRight,
  Settings
} from 'lucide-react';

interface SubLedgerMappingProps {
  onNavigate: (screen: string) => void;
}

export default function SubLedgerMapping({ onNavigate }: SubLedgerMappingProps) {
  const [selectedOutlet, setSelectedOutlet] = useState('All Outlets');
  const [showOutletPicker, setShowOutletPicker] = useState(false);

  // Mock data for mappings
  const [customerMapping, setCustomerMapping] = useState({
    arControl: '1200 - Accounts Receivable',
    creditLiability: '2105 - Customer Credits',
    badDebt: '5450 - Bad Debt Expense',
    defaultTerms: '30',
    creditLimitRequired: true
  });

  const [vendorMapping, setVendorMapping] = useState({
    apControl: '2101 - Accounts Payable',
    vendorAdvances: '1205 - Vendor Advances',
    purchaseReturns: '2106 - Purchase Returns',
    defaultTerms: '30',
    advanceTracking: true
  });

  const [staffMapping, setStaffMapping] = useState({
    payrollPayable: '2110 - Payroll Payable',
    staffAdvances: '1210 - Staff Advances',
    tipsPayable: '2115 - Tips Payable',
    expenseReimbursements: '2120 - Staff Reimbursements',
    trackTips: true
  });

  const validationIssues = [
    {
      type: 'error',
      category: 'Customers',
      message: 'AR Control Account (1200) posting not allowed',
      action: 'Enable posting on account'
    },
    {
      type: 'warning',
      category: 'Vendors',
      message: 'Vendor Advances account not set',
      action: 'Set optional account'
    },
    {
      type: 'warning',
      category: 'Staff',
      message: 'Tips tracking enabled but account not mapped',
      action: 'Map tips payable account'
    }
  ];

  const accountOptions = [
    { value: '', label: 'Select Account...' },
    { value: '1200', label: '1200 - Accounts Receivable' },
    { value: '1201', label: '1201 - AR - Corporate' },
    { value: '1205', label: '1205 - Vendor Advances' },
    { value: '1210', label: '1210 - Staff Advances' },
    { value: '2101', label: '2101 - Accounts Payable' },
    { value: '2105', label: '2105 - Customer Credits' },
    { value: '2106', label: '2106 - Purchase Returns' },
    { value: '2110', label: '2110 - Payroll Payable' },
    { value: '2115', label: '2115 - Tips Payable' },
    { value: '2120', label: '2120 - Staff Reimbursements' },
    { value: '5450', label: '5450 - Bad Debt Expense' }
  ];

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
          {/* Left */}
          <div>
            <h1 className="text-xl font-bold text-black">Sub-ledger Mapping</h1>
            <p className="text-sm text-gray-500">Control accounts for AR, AP, and Staff</p>
          </div>

          {/* Center - Outlet Selector */}
          <div className="relative">
            <button
              onClick={() => setShowOutletPicker(!showOutletPicker)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              <Building2 className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-black font-medium">{selectedOutlet}</span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>
            
            {showOutletPicker && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowOutletPicker(false)} />
                <div className="absolute top-full mt-2 right-0 w-56 bg-white rounded-lg border border-gray-200 shadow-lg z-20 py-2">
                  {['All Outlets', 'Main Branch', 'Marina Mall', 'JBR', 'City Walk'].map((outlet) => (
                    <button
                      key={outlet}
                      onClick={() => {
                        setSelectedOutlet(outlet);
                        setShowOutletPicker(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                        selectedOutlet === outlet ? 'bg-gray-50 text-black font-medium' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {outlet}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-dd-navy text-sm font-medium rounded-lg hover:bg-[#D97706] transition-colors whitespace-nowrap">
              <Save className="w-4 h-4" />
              <span>Save Mappings</span>
            </button>
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <RotateCcw className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* Row 1 - Mapping Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Customers Mapping Card */}
          <div className="lg:col-span-4 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-black">Customers Mapping</h3>
                  <p className="text-xs text-gray-500">Accounts Receivable (AR)</p>
                </div>
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Required Defaults */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-gray-700">REQUIRED DEFAULTS</span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded whitespace-nowrap">
                    Required
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      AR Control Account *
                    </label>
                    <select
                      value={customerMapping.arControl}
                      onChange={(e) => setCustomerMapping({ ...customerMapping, arControl: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {accountOptions.map((opt) => (
                        <option key={opt.value} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Default Payment Terms (Days)
                    </label>
                    <input
                      type="number"
                      value={customerMapping.defaultTerms}
                      onChange={(e) => setCustomerMapping({ ...customerMapping, defaultTerms: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>
              </div>

              {/* Optional Accounts */}
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs font-medium text-gray-700 mb-3">OPTIONAL ACCOUNTS</div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Customer Credit Liability
                    </label>
                    <select
                      value={customerMapping.creditLiability}
                      onChange={(e) => setCustomerMapping({ ...customerMapping, creditLiability: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {accountOptions.map((opt) => (
                        <option key={opt.value} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Bad Debt / Write-off
                    </label>
                    <select
                      value={customerMapping.badDebt}
                      onChange={(e) => setCustomerMapping({ ...customerMapping, badDebt: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {accountOptions.map((opt) => (
                        <option key={opt.value} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Rules */}
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs font-medium text-gray-700 mb-3">RULES</div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={customerMapping.creditLimitRequired}
                    onChange={(e) => setCustomerMapping({ ...customerMapping, creditLimitRequired: e.target.checked })}
                    className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                  />
                  <span className="text-sm text-gray-700">Credit limit required</span>
                </label>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200">
              <button
                onClick={() => onNavigate('ledgers')}
                className="w-full flex items-center justify-center gap-2 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                <span>Open Customer Ledgers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Vendors Mapping Card */}
          <div className="lg:col-span-4 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-black">Vendors Mapping</h3>
                  <p className="text-xs text-gray-500">Accounts Payable (AP)</p>
                </div>
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Required Defaults */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-gray-700">REQUIRED DEFAULTS</span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded whitespace-nowrap">
                    Required
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      AP Control Account *
                    </label>
                    <select
                      value={vendorMapping.apControl}
                      onChange={(e) => setVendorMapping({ ...vendorMapping, apControl: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {accountOptions.map((opt) => (
                        <option key={opt.value} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Default Payment Terms (Days)
                    </label>
                    <input
                      type="number"
                      value={vendorMapping.defaultTerms}
                      onChange={(e) => setVendorMapping({ ...vendorMapping, defaultTerms: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    />
                  </div>
                </div>
              </div>

              {/* Optional Accounts */}
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs font-medium text-gray-700 mb-3">OPTIONAL ACCOUNTS</div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Vendor Advances
                    </label>
                    <select
                      value={vendorMapping.vendorAdvances}
                      onChange={(e) => setVendorMapping({ ...vendorMapping, vendorAdvances: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {accountOptions.map((opt) => (
                        <option key={opt.value} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Purchase Returns / Debit Notes
                    </label>
                    <select
                      value={vendorMapping.purchaseReturns}
                      onChange={(e) => setVendorMapping({ ...vendorMapping, purchaseReturns: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {accountOptions.map((opt) => (
                        <option key={opt.value} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Rules */}
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs font-medium text-gray-700 mb-3">RULES</div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={vendorMapping.advanceTracking}
                    onChange={(e) => setVendorMapping({ ...vendorMapping, advanceTracking: e.target.checked })}
                    className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                  />
                  <span className="text-sm text-gray-700">Track vendor advances</span>
                </label>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200">
              <button
                onClick={() => onNavigate('ledgers')}
                className="w-full flex items-center justify-center gap-2 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                <span>Open Vendor Ledgers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Staff Mapping Card */}
          <div className="lg:col-span-4 bg-white border border-gray-200 rounded-lg">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <UserCircle className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-black">Staff Mapping</h3>
                  <p className="text-xs text-gray-500">Payroll & Advances</p>
                </div>
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Required Defaults */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-gray-700">CONTROL ACCOUNTS</span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded whitespace-nowrap">
                    Required
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Payroll Payable *
                    </label>
                    <select
                      value={staffMapping.payrollPayable}
                      onChange={(e) => setStaffMapping({ ...staffMapping, payrollPayable: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {accountOptions.map((opt) => (
                        <option key={opt.value} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Staff Advances *
                    </label>
                    <select
                      value={staffMapping.staffAdvances}
                      onChange={(e) => setStaffMapping({ ...staffMapping, staffAdvances: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {accountOptions.map((opt) => (
                        <option key={opt.value} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Optional Accounts */}
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs font-medium text-gray-700 mb-3">OPTIONAL ACCOUNTS</div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Tips Payable
                    </label>
                    <select
                      value={staffMapping.tipsPayable}
                      onChange={(e) => setStaffMapping({ ...staffMapping, tipsPayable: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {accountOptions.map((opt) => (
                        <option key={opt.value} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Expense Reimbursements
                    </label>
                    <select
                      value={staffMapping.expenseReimbursements}
                      onChange={(e) => setStaffMapping({ ...staffMapping, expenseReimbursements: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      {accountOptions.map((opt) => (
                        <option key={opt.value} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Rules */}
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs font-medium text-gray-700 mb-3">RULES</div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={staffMapping.trackTips}
                    onChange={(e) => setStaffMapping({ ...staffMapping, trackTips: e.target.checked })}
                    className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                  />
                  <span className="text-sm text-gray-700">Track tips separately</span>
                </label>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200">
              <button
                onClick={() => onNavigate('ledgers')}
                className="w-full flex items-center justify-center gap-2 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                <span>Open Staff Ledgers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Row 2 - Validation & Warnings */}
        <div className="col-span-12 bg-white border border-gray-200 rounded-lg">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-orange-500" />
                <h3 className="text-sm font-bold text-black">Validation & Warnings</h3>
              </div>
              <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded whitespace-nowrap">
                {validationIssues.length} Issue{validationIssues.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {validationIssues.map((issue, idx) => (
              <div key={idx} className={`p-4 ${
                issue.type === 'error' ? 'bg-red-50' : 'bg-yellow-50'
              }`}>
                <div className="flex items-start gap-3">
                  {issue.type === 'error' ? (
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-medium ${
                        issue.type === 'error' ? 'text-red-900' : 'text-yellow-900'
                      }`}>
                        {issue.category}
                      </span>
                      <span className={`whitespace-nowrap px-2 py-0.5 text-xs font-medium rounded ${
                        issue.type === 'error'
                          ? 'bg-red-200 text-red-900'
                          : 'bg-yellow-200 text-yellow-900'
                      }`}>
                        {issue.type.toUpperCase()}
                      </span>
                    </div>
                    <div className={`text-sm font-medium mb-1 ${
                      issue.type === 'error' ? 'text-red-900' : 'text-yellow-900'
                    }`}>
                      {issue.message}
                    </div>
                    <div className={`text-xs ${
                      issue.type === 'error' ? 'text-red-700' : 'text-yellow-700'
                    }`}>
                      Action: {issue.action}
                    </div>
                  </div>
                  <button className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                    issue.type === 'error'
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-yellow-600 text-white hover:bg-yellow-700'
                  }`}>
                    Fix Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-200 bg-blue-50">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-blue-900 mb-1">
                  How Sub-ledger Mapping Works
                </div>
                <div className="text-sm text-blue-700">
                  When a customer, vendor, or staff member is created, a sub-ledger record is automatically attached to the control account. All transactions post to both the GL control account and the individual sub-ledger for detailed tracking.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
