import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Target,
  TrendingUp,
  DollarSign
} from 'lucide-react';

interface CostCenterFormProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
  editCenter?: any;
}

export default function CostCenterForm({ onBack, onNavigate, editCenter }: CostCenterFormProps) {
  const [formData, setFormData] = useState({
    code: editCenter?.code || '',
    name: editCenter?.name || '',
    type: editCenter?.type || 'Department',
    outletScope: editCenter?.outletScope || 'All',
    selectedOutlets: editCenter?.selectedOutlets || [],
    defaultExpenseAccount: editCenter?.defaultExpenseAccount || '',
    monthlyBudget: editCenter?.monthlyBudget || '',
    status: editCenter?.status || 'Active'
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
                <h1 className="text-xl font-bold text-black">Cost Center</h1>
                <p className="text-sm text-gray-500">Configure cost center for expense tracking</p>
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
            <div className="flex items-center gap-3">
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
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-xs text-gray-500 mb-1">Center Name</div>
              <div className="font-medium text-black">{formData.name || '-'}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Type</div>
              <div className="font-medium text-black">{formData.type}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Outlet Scope</div>
              <div className="font-medium text-black">
                {formData.outletScope === 'All' ? 'All Outlets' : 'Selected Outlets'}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Monthly Budget</div>
              <div className="font-medium text-black">
                {formData.monthlyBudget ? formatCurrency(parseFloat(formData.monthlyBudget)) : '-'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Panel Layout */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Center Settings */}
          <div className="xl:col-span-8 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Basic Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cost Center Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Kitchen Operations"
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type *
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                    >
                      <option>Department</option>
                      <option>Kitchen</option>
                      <option>Bar</option>
                      <option>Delivery</option>
                      <option>Catering</option>
                      <option>Admin</option>
                      <option>Project</option>
                      <option>Event</option>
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
                      <option value="All">All Outlets</option>
                      <option value="Selected">Specific Outlets</option>
                    </select>
                  </div>
                </div>

                {formData.outletScope === 'Selected' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Outlets
                    </label>
                    <div className="space-y-2 max-h-48 overflow-y-auto p-3 bg-gray-50 rounded-lg">
                      {['Main Branch - Downtown', 'Marina Mall', 'JBR Beach Walk', 'City Walk', 'Mall of Emirates'].map((outlet) => (
                        <label key={outlet} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                          />
                          <span className="text-sm text-gray-700">{outlet}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Financial Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default GL Expense Account
                  </label>
                  <select
                    value={formData.defaultExpenseAccount}
                    onChange={(e) => setFormData({ ...formData, defaultExpenseAccount: e.target.value })}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="">None (optional)</option>
                    <option value="5100">5100 - Kitchen Expenses</option>
                    <option value="5110">5110 - Bar Expenses</option>
                    <option value="5200">5200 - Delivery Expenses</option>
                    <option value="5210">5210 - Catering Expenses</option>
                    <option value="5300">5300 - Admin Expenses</option>
                  </select>
                  <div className="text-xs text-gray-500 mt-1">
                    Expenses will post to this account by default when this cost center is selected
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Budget (AED)
                  </label>
                  <input
                    type="number"
                    value={formData.monthlyBudget}
                    onChange={(e) => setFormData({ ...formData, monthlyBudget: e.target.value })}
                    placeholder="0.00"
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    Optional: Set a monthly budget for tracking and alerts
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-bold text-black mb-4">Auto-Tag Rules</h3>
              <div className="space-y-3">
                <div className="text-sm text-gray-600 mb-3">
                  Automatically assign this cost center based on document type or category
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <span className="text-sm text-gray-700">Auto-tag for Purchase Orders (StockIQ)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <span className="text-sm text-gray-700">Auto-tag for Expense Bills (BillPro)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-[#F59E0B] border-gray-300 rounded focus:ring-[#F59E0B]"
                    />
                    <span className="text-sm text-gray-700">Auto-tag for Journal Vouchers (specific GL accounts)</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Usage Snapshot */}
          <div className="xl:col-span-4 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4 sticky top-24">
              <h3 className="text-sm font-bold text-black mb-4">Usage Snapshot</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Transactions MTD</div>
                  <div className="text-xl sm:text-2xl font-bold text-black">0</div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="text-xs text-gray-500 mb-1">Total Expense MTD</div>
                  <div className="text-xl sm:text-2xl font-bold text-purple-600">{formatCurrency(0)}</div>
                </div>

                {formData.monthlyBudget && parseFloat(formData.monthlyBudget) > 0 && (
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">Budget Utilization</span>
                      <span className="text-xs font-medium text-black">0%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#F59E0B]" style={{ width: '0%' }} />
                    </div>
                    <div className="flex items-center justify-between mt-2 text-xs">
                      <span className="text-gray-500">AED 0</span>
                      <span className="font-medium text-black">{formatCurrency(parseFloat(formData.monthlyBudget))}</span>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-gray-200">
                  <div className="text-xs text-gray-500 mb-1">Last Used</div>
                  <div className="text-sm text-gray-700">Never</div>
                </div>

                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <h4 className="text-xs font-bold text-black mb-2">Quick Links</h4>
                  <button className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                    <TrendingUp className="w-4 h-4" />
                    Center Ledger Report
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors text-left">
                    <DollarSign className="w-4 h-4" />
                    Budget vs Actual
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
