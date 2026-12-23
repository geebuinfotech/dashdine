import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Wallet,
  PiggyBank,
  Building2,
  AlertCircle,
  CheckCircle2,
  Link2
} from 'lucide-react';

interface CashAccountFormProps {
  onBack: () => void;
  editAccount?: any;
}

export default function CashAccountForm({ onBack, editAccount }: CashAccountFormProps) {
  const [formData, setFormData] = useState({
    ledgerCode: editAccount?.ledgerCode || '',
    accountName: editAccount?.accountName || '',
    cashType: editAccount?.cashType || 'Drawer',
    outletScope: editAccount?.outletScope || 'Main Branch',
    currency: editAccount?.currency || 'AED',
    openingCash: editAccount?.openingCash || '',
    coaAccount: editAccount?.coaAccount || '',
    status: editAccount?.status || 'Active'
  });

  const [cashSettings, setCashSettings] = useState({
    controlMode: 'Shift-based',
    allowCashDrops: true,
    allowPayouts: true,
    payoutAccount: '5400',
    varianceThreshold: 50,
    requireApproval: true
  });

  const [posLinkage, setPosLinkage] = useState({
    enabled: false,
    terminal: '',
    drawer: '',
    shiftProfile: '',
    expectedCashFeed: true
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 0
    }).format(value);
  };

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
                <h1 className="text-xl font-bold text-black">Cash Account</h1>
                <p className="text-sm text-gray-500">Configure cash drawer, petty cash, or safe</p>
              </div>
            </div>

            {/* Center */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Code:</span>
                <span className="text-sm font-mono font-medium text-black">
                  {formData.ledgerCode || 'Auto-generated'}
                </span>
              </div>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full whitespace-nowrap">
                {formData.outletScope}
              </span>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                <Link2 className="w-4 h-4" />
                Link POS Drawer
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
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4 text-sm">
            <div>
              <div className="text-xs text-gray-500 mb-1">Account Name</div>
              <div className="font-medium text-black">{formData.accountName || '-'}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Type</div>
              <div className="font-medium text-black">{formData.cashType}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Outlet</div>
              <div className="font-medium text-black">{formData.outletScope}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Currency</div>
              <div className="font-medium text-black">{formData.currency}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Opening Cash</div>
              <div className="font-medium text-black">
                {formData.openingCash ? formatCurrency(parseFloat(formData.openingCash)) : '-'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Split Workspace */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Cash Settings */}
          <div className="xl:col-span-8 space-y-4">
            {/* Basic Settings */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Basic Settings</h3>
              
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg mb-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-purple-900 mb-1">
                      Cash Account Configuration
                    </div>
                    <div className="text-sm text-purple-700">
                      Configure cash drawer settings, POS linkage, and variance controls for daily cash operations.
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cash Account Name *
                  </label>
                  <input
                    type="text"
                    value={formData.accountName}
                    onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                    placeholder="Main Branch - Cash Drawer 1"
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cash Type *
                    </label>
                    <select
                      value={formData.cashType}
                      onChange={(e) => setFormData({ ...formData, cashType: e.target.value })}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option>Drawer</option>
                      <option>Petty Cash</option>
                      <option>Safe</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Outlet Scope *
                    </label>
                    <select
                      value={formData.outletScope}
                      onChange={(e) => setFormData({ ...formData, outletScope: e.target.value })}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option>Main Branch</option>
                      <option>Marina Mall</option>
                      <option>JBR</option>
                      <option>City Walk</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Currency
                    </label>
                    <select
                      value={formData.currency}
                      onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option>AED</option>
                      <option>USD</option>
                      <option>EUR</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Linked COA Cash Account *
                  </label>
                  <select
                    value={formData.coaAccount}
                    onChange={(e) => setFormData({ ...formData, coaAccount: e.target.value })}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="">Select GL account...</option>
                    <option value="1110">1110 - Cash in Hand</option>
                    <option value="1111">1111 - Petty Cash</option>
                    <option value="1112">1112 - Safe</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Opening Cash
                  </label>
                  <input
                    type="number"
                    value={formData.openingCash}
                    onChange={(e) => setFormData({ ...formData, openingCash: e.target.value })}
                    placeholder="0.00"
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>
              </div>
            </div>

            {/* Cash Control Mode */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Cash Control Mode</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Control Mode
                  </label>
                  <select
                    value={cashSettings.controlMode}
                    onChange={(e) => setCashSettings({ ...cashSettings, controlMode: e.target.value })}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option>Simple (no shift)</option>
                    <option>Shift-based (recommended)</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="text-sm font-medium text-gray-700 mb-3">Operations</div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cashSettings.allowCashDrops}
                        onChange={(e) => setCashSettings({ ...cashSettings, allowCashDrops: e.target.checked })}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm text-gray-700">Allow cash drops</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cashSettings.allowPayouts}
                        onChange={(e) => setCashSettings({ ...cashSettings, allowPayouts: e.target.checked })}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm text-gray-700">Allow payouts</span>
                    </label>
                  </div>
                </div>

                {cashSettings.allowPayouts && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Default Expense/Payout Account
                    </label>
                    <select
                      value={cashSettings.payoutAccount}
                      onChange={(e) => setCashSettings({ ...cashSettings, payoutAccount: e.target.value })}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option value="5400">5400 - Petty Cash Expenses</option>
                      <option value="5401">5401 - Cash Payouts</option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            {/* Variance Rules */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Variance Rules</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Variance Threshold (AED)
                  </label>
                  <input
                    type="number"
                    value={cashSettings.varianceThreshold}
                    onChange={(e) => setCashSettings({ ...cashSettings, varianceThreshold: parseFloat(e.target.value) })}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    Variances above this amount will trigger approval workflow
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cashSettings.requireApproval}
                    onChange={(e) => setCashSettings({ ...cashSettings, requireApproval: e.target.checked })}
                    className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                  />
                  <span className="text-sm text-gray-700">Require approval for variances</span>
                </label>
              </div>
            </div>
          </div>

          {/* POS Linkage */}
          <div className="xl:col-span-4 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">POS Linkage</h3>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
                <div className="flex items-start gap-3">
                  <Link2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-blue-900 mb-1">
                      Connect to ServePOS
                    </div>
                    <div className="text-sm text-blue-700">
                      Link this cash account to a POS terminal or drawer for automatic cash tracking.
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={posLinkage.enabled}
                    onChange={(e) => setPosLinkage({ ...posLinkage, enabled: e.target.checked })}
                    className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                  />
                  <span className="text-sm text-gray-700 font-medium">Enable POS linkage</span>
                </label>

                {posLinkage.enabled && (
                  <div className="space-y-3 pl-6 border-l border-gray-200">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">
                        Link to Terminal
                      </label>
                      <select
                        value={posLinkage.terminal}
                        onChange={(e) => setPosLinkage({ ...posLinkage, terminal: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select terminal...</option>
                        <option>Terminal 1 - Main Counter</option>
                        <option>Terminal 2 - Drive Thru</option>
                        <option>Terminal 3 - Takeaway</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">
                        Drawer
                      </label>
                      <select
                        value={posLinkage.drawer}
                        onChange={(e) => setPosLinkage({ ...posLinkage, drawer: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select drawer...</option>
                        <option>Drawer A</option>
                        <option>Drawer B</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">
                        Shift Profile
                      </label>
                      <select
                        value={posLinkage.shiftProfile}
                        onChange={(e) => setPosLinkage({ ...posLinkage, shiftProfile: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                      >
                        <option value="">Select shift profile...</option>
                        <option>Morning Shift (6AM-2PM)</option>
                        <option>Evening Shift (2PM-10PM)</option>
                        <option>Night Shift (10PM-6AM)</option>
                      </select>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer pt-3 border-t border-gray-200">
                      <input
                        type="checkbox"
                        checked={posLinkage.expectedCashFeed}
                        onChange={(e) => setPosLinkage({ ...posLinkage, expectedCashFeed: e.target.checked })}
                        className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                      />
                      <span className="text-sm text-gray-700">Expected cash feed from ServePOS</span>
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Summary */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-medium text-black">{formData.cashType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Outlet:</span>
                  <span className="font-medium text-black">{formData.outletScope}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Control Mode:</span>
                  <span className="font-medium text-black">{cashSettings.controlMode}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">POS Linked:</span>
                  <span className={`font-medium ${posLinkage.enabled ? 'text-green-600' : 'text-gray-400'}`}>
                    {posLinkage.enabled ? 'Yes' : 'No'}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <span className="text-gray-600">Opening Cash:</span>
                  <span className="font-bold text-green-600">
                    {formData.openingCash ? formatCurrency(parseFloat(formData.openingCash)) : formatCurrency(0)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
