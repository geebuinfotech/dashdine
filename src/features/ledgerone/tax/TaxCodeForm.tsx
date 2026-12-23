import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Tag
} from 'lucide-react';

interface TaxCodeFormProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
  editCode?: any;
}

export default function TaxCodeForm({ onBack, onNavigate, editCode }: TaxCodeFormProps) {
  const [formData, setFormData] = useState({
    code: editCode?.code || '',
    name: editCode?.name || '',
    salesRate: editCode?.salesRate || '',
    purchaseRate: editCode?.purchaseRate || '',
    reportingTag: editCode?.reportingTag || '',
    appliesTo: editCode?.appliesTo || 'Both',
    defaultFor: editCode?.defaultFor || '',
    outletScope: editCode?.outletScope || 'All',
    status: editCode?.status || 'Active'
  });

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      {/* Header */}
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
                <h1 className="text-xl font-bold text-black">Tax Code</h1>
                <p className="text-sm text-gray-500">Configure tax code for sales and purchases</p>
              </div>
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
      </div>

      {/* Form */}
      <div className="p-4 sm:p-6 max-w-4xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-black mb-4">Basic Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tax Code *
                </label>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="VAT5"
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Standard VAT 5%"
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-bold text-black mb-4">Rate Configuration</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sales VAT Rate *
                </label>
                <select
                  value={formData.salesRate}
                  onChange={(e) => setFormData({ ...formData, salesRate: e.target.value })}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option value="">Select rate...</option>
                  <option>Standard VAT (5%)</option>
                  <option>Zero-Rated (0%)</option>
                  <option>Exempt (0%)</option>
                  <option>Out of Scope (0%)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purchase VAT Rate *
                </label>
                <select
                  value={formData.purchaseRate}
                  onChange={(e) => setFormData({ ...formData, purchaseRate: e.target.value })}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option value="">Select rate...</option>
                  <option>Standard VAT (5%)</option>
                  <option>Zero-Rated (0%)</option>
                  <option>Exempt (0%)</option>
                  <option>Out of Scope (0%)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-bold text-black mb-4">Reporting & Classification</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reporting Tag (VAT Return)
                </label>
                <select
                  value={formData.reportingTag}
                  onChange={(e) => setFormData({ ...formData, reportingTag: e.target.value })}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option value="">Select tag...</option>
                  <option>Box 1 - Standard Rated Sales</option>
                  <option>Box 2 - Zero Rated Sales</option>
                  <option>Box 5 - Exempt Sales</option>
                  <option>Not in Return</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Applies To
                  </label>
                  <select
                    value={formData.appliesTo}
                    onChange={(e) => setFormData({ ...formData, appliesTo: e.target.value })}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option>Sales</option>
                    <option>Purchase</option>
                    <option>Both</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default For (Optional)
                  </label>
                  <select
                    value={formData.defaultFor}
                    onChange={(e) => setFormData({ ...formData, defaultFor: e.target.value })}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <option value="">None</option>
                    <option>Food</option>
                    <option>Non-food</option>
                    <option>Services</option>
                    <option>Fees/Charges</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-bold text-black mb-4">Scope & Status</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Outlet Scope
                </label>
                <select
                  value={formData.outletScope}
                  onChange={(e) => setFormData({ ...formData, outletScope: e.target.value })}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option>All Outlets</option>
                  <option>Main Branch</option>
                  <option>Marina Mall</option>
                  <option>JBR</option>
                  <option>City Walk</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
