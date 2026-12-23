import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Globe,
  Copy,
  Trash2,
  Edit,
  Plus
} from 'lucide-react';
import AddTaxModal from './AddTaxModal';
import AddChargeModal from './AddChargeModal';
import PublishTaxesChargesModal from './PublishTaxesChargesModal';
import TaxesChargesReceiptDrawer from './TaxesChargesReceiptDrawer';

interface TaxesChargesBuilderProps {
  onBack: () => void;
}

export default function TaxesChargesBuilder({ onBack }: TaxesChargesBuilderProps) {
  const [selectedProfile, setSelectedProfile] = useState('uae-standard');
  const [showAddTaxModal, setShowAddTaxModal] = useState(false);
  const [showAddChargeModal, setShowAddChargeModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showReceiptDrawer, setShowReceiptDrawer] = useState(false);

  const profiles = [
    {
      id: 'uae-standard',
      name: 'UAE Standard',
      taxes: ['VAT 5%'],
      charges: ['Service 10%'],
      usedBy: '3 outlets',
      active: true
    },
    {
      id: 'ksa-standard',
      name: 'KSA Standard',
      taxes: ['VAT 15%'],
      charges: ['Service 12%'],
      usedBy: '1 outlet',
      active: true
    },
    {
      id: 'india-gst',
      name: 'India GST',
      taxes: ['CGST 9%', 'SGST 9%'],
      charges: ['Service 10%'],
      usedBy: '0 outlets',
      active: false
    }
  ];

  const taxes = [
    {
      id: 'vat',
      name: 'VAT',
      type: 'VAT',
      rate: '5%',
      applyOn: 'Item subtotal',
      inclusive: false,
      compound: false,
      active: true
    },
    {
      id: 'municipality',
      name: 'Municipality Tax',
      type: 'Other',
      rate: '7%',
      applyOn: 'Item subtotal',
      inclusive: false,
      compound: false,
      active: false
    }
  ];

  const charges = [
    {
      id: 'service',
      name: 'Service Charge',
      type: 'Service',
      method: '%',
      value: '10',
      serviceModes: ['Dine-In'],
      taxable: true,
      tipsLinked: true,
      active: true
    },
    {
      id: 'delivery',
      name: 'Delivery Fee',
      type: 'Delivery',
      method: 'Fixed',
      value: '10 AED',
      serviceModes: ['Delivery'],
      taxable: false,
      tipsLinked: false,
      active: true
    },
    {
      id: 'municipality-fee',
      name: 'Municipality Fee',
      type: 'Municipality',
      method: '%',
      value: '5',
      serviceModes: ['Dine-In', 'Takeaway'],
      taxable: false,
      tipsLinked: false,
      active: false
    }
  ];

  const outlets = [
    { id: 'dubai-marina', name: 'Dubai Marina', useProfile: true, overrideCharge: null },
    { id: 'downtown', name: 'Downtown Outlet', useProfile: true, overrideCharge: '12%' },
    { id: 'mall', name: 'Mall Outlet', useProfile: false, overrideCharge: null }
  ];

  const currentProfile = profiles.find(p => p.id === selectedProfile);

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Header/TopBar - Sticky */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Breadcrumbs/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                ServePOS
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                Console
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                Outlet Configuration
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Taxes & Charges</span>
            </div>
          </div>

          {/* Selector/OutletQuickAssign + Status/Chip + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Outlet */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>All Outlets</option>
              <option>Main Branch</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
            </select>

            {/* Status/Chip */}
            <div className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium">
              Draft
            </div>

            {/* Actions/ */}
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              + New Profile
            </button>
            <button
              onClick={() => setShowAddTaxModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              + New Tax
            </button>
            <button
              onClick={() => setShowAddChargeModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              + New Charge
            </button>
            <button
              onClick={() => setShowPublishModal(true)}
              className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
            >
              Publish Changes
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/ProfilesList */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4">
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Profiles</h3>
              
              {/* List/ProfileItems */}
              <div className="space-y-3">
                {profiles.map((profile) => (
                  <div
                    key={profile.id}
                    onClick={() => setSelectedProfile(profile.id)}
                    className={`p-3 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedProfile === profile.id
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:border-dd-saffron/50'
                    }`}
                  >
                    {/* Row/Top */}
                    <div className="flex items-start justify-between mb-2 max-sm:flex-wrap gap-y-2">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-dd-muted" />
                        <h4 className="text-sm text-dd-text font-medium">{profile.name}</h4>
                      </div>
                      <input
                        type="checkbox"
                        checked={profile.active}
                        onChange={() => {}}
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </div>

                    {/* Row/Meta */}
                    <div className="flex items-center gap-2 mb-2">
                      {profile.taxes.map((tax, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                          {tax}
                        </span>
                      ))}
                      {profile.charges.map((charge, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                          {charge}
                        </span>
                      ))}
                    </div>

                    {/* Row/Usage */}
                    <div className="flex items-center justify-between text-xs text-dd-muted mb-2">
                      <span>Used by {profile.usedBy}</span>
                    </div>

                    {/* Row/Actions */}
                    <div className="flex items-center gap-2 pt-2 border-t border-dd-border max-2xl:flex-wrap">
                      <button className="p-1.5 hover:bg-gray-50 rounded transition-colors">
                        <Copy className="w-3.5 h-3.5 text-dd-muted" />
                      </button>
                      <button className="p-1.5 hover:bg-dd-danger/10 rounded transition-colors">
                        <Trash2 className="w-3.5 h-3.5 text-dd-danger" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer/Actions */}
              <div className="mt-4 pt-4 border-t border-dd-border">
                <button className="text-sm text-dd-info hover:underline">
                  Set as default for new outlets
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Center/ProfileEditor */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Card/ProfileBasics */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Profile Basics</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Profile Name</label>
                <input
                  type="text"
                  defaultValue={currentProfile?.name}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Country</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>United Arab Emirates</option>
                    <option>Saudi Arabia</option>
                    <option>India</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Currency</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>AED (د.إ)</option>
                    <option>SAR (﷼)</option>
                    <option>INR (₹)</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Prices include tax</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Rounding Rule</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Nearest 0.05</option>
                    <option>Nearest 0.25</option>
                    <option>No rounding</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Tax Reg Label (e.g., TRN/VAT No)</label>
                  <input
                    type="text"
                    defaultValue="TRN"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Tax Reg Number (Optional)</label>
                  <input
                    type="text"
                    placeholder="100123456700003"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card/Taxes */}
          <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-dd-border max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h3 className="text-dd-text font-medium">Taxes</h3>
              <button
                onClick={() => setShowAddTaxModal(true)}
                className="px-3 py-1.5 bg-dd-saffron/10 text-dd-saffron rounded-lg text-sm hover:bg-dd-saffron/20 transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Add Tax Line
              </button>
            </div>

            {/* Table/TaxesTable */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-dd-border">
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Tax Name</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Type</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Rate</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Apply On</th>
                    <th className="px-4 py-3 text-center text-xs text-dd-muted font-medium">Inclusive</th>
                    <th className="px-4 py-3 text-center text-xs text-dd-muted font-medium">Compound</th>
                    <th className="px-4 py-3 text-center text-xs text-dd-muted font-medium">Status</th>
                    <th className="px-4 py-3 text-center text-xs text-dd-muted font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {taxes.map((tax) => (
                    <tr key={tax.id} className="border-b border-dd-border hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-dd-text">{tax.name}</td>
                      <td className="px-4 py-3 text-sm text-dd-muted">{tax.type}</td>
                      <td className="px-4 py-3 text-sm text-dd-text font-medium">{tax.rate}</td>
                      <td className="px-4 py-3 text-sm text-dd-muted">{tax.applyOn}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                          tax.inclusive
                            ? 'bg-dd-success/10 text-dd-success'
                            : 'bg-gray-100 text-dd-muted'
                        }`}>
                          {tax.inclusive ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                          tax.compound
                            ? 'bg-dd-warning/10 text-dd-warning'
                            : 'bg-gray-100 text-dd-muted'
                        }`}>
                          {tax.compound ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <input
                          type="checkbox"
                          checked={tax.active}
                          onChange={() => {}}
                          className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                            before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                            checked:before:translate-x-4"
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                            <Edit className="w-4 h-4 text-dd-muted" />
                          </button>
                          <button className="p-1.5 hover:bg-dd-danger/10 rounded transition-colors">
                            <Trash2 className="w-4 h-4 text-dd-danger" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Card/Charges */}
          <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-dd-border max-2xl:flex-wrap gap-x-4 gap-y-2">
              <h3 className="text-dd-text font-medium">Charges</h3>
              <button
                onClick={() => setShowAddChargeModal(true)}
                className="px-3 py-1.5 bg-dd-saffron/10 text-dd-saffron rounded-lg text-sm hover:bg-dd-saffron/20 transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Add Charge Line
              </button>
            </div>

            {/* Table/ChargesTable */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-dd-border">
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Charge Name</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Type</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Method</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Value</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Service Modes</th>
                    <th className="px-4 py-3 text-center text-xs text-dd-muted font-medium">Taxable</th>
                    <th className="px-4 py-3 text-center text-xs text-dd-muted font-medium">Tips Linked</th>
                    <th className="px-4 py-3 text-center text-xs text-dd-muted font-medium">Status</th>
                    <th className="px-4 py-3 text-center text-xs text-dd-muted font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {charges.map((charge) => (
                    <tr key={charge.id} className="border-b border-dd-border hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-dd-text">{charge.name}</td>
                      <td className="px-4 py-3 text-sm text-dd-muted">{charge.type}</td>
                      <td className="px-4 py-3 text-sm text-dd-muted">{charge.method}</td>
                      <td className="px-4 py-3 text-sm text-dd-text font-medium">{charge.value}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {charge.serviceModes.map((mode, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs whitespace-nowrap">
                              {mode}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                          charge.taxable
                            ? 'bg-dd-warning/10 text-dd-warning'
                            : 'bg-gray-100 text-dd-muted'
                        }`}>
                          {charge.taxable ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                          charge.tipsLinked
                            ? 'bg-dd-success/10 text-dd-success'
                            : 'bg-gray-100 text-dd-muted'
                        }`}>
                          {charge.tipsLinked ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <input
                          type="checkbox"
                          checked={charge.active}
                          onChange={() => {}}
                          className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                            before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                            checked:before:translate-x-4"
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                            <Edit className="w-4 h-4 text-dd-muted" />
                          </button>
                          <button className="p-1.5 hover:bg-dd-danger/10 rounded transition-colors">
                            <Trash2 className="w-4 h-4 text-dd-danger" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Card/MappingRules */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Mapping Rules</h3>
            <div className="space-y-4">
              {/* Group/ByServiceMode */}
              <div>
                <h4 className="text-sm text-dd-text font-medium mb-3">By Service Mode</h4>
                <div className="space-y-2 pl-3 border-l-2 border-dd-border">
                  <div className="flex items-center gap-3">
                    <span className="w-24 text-sm text-dd-muted">Dine-In</span>
                    <select className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron min-w-0">
                      <option>Use profile default</option>
                      <option>Override: Zero rated</option>
                      <option>Override: Exempt</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-24 text-sm text-dd-muted">Delivery</span>
                    <select className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron min-w-0">
                      <option>Use profile default</option>
                      <option>Override: Zero rated</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Group/ByCategory */}
              <div>
                <h4 className="text-sm text-dd-text font-medium mb-3">By Item Category</h4>
                <div className="space-y-2 pl-3 border-l-2 border-dd-border">
                  <div className="flex items-center gap-3">
                    <span className="w-24 text-sm text-dd-muted">Food</span>
                    <select className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron min-w-0">
                      <option>Use profile default</option>
                      <option>Override: 5%</option>
                      <option>Override: Exempt</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-24 text-sm text-dd-muted">Beverage</span>
                    <select className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron min-w-0">
                      <option>Use profile default</option>
                      <option>Override: 0%</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Group/Exemptions */}
              <div className="pt-3 border-t border-dd-border space-y-2">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Enable tax exempt tag</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Exempt Tag</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>tax-exempt</option>
                    <option>zero-rated</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Card/OutletAssignment */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Outlet Assignment</h3>
            <div className="space-y-3">
              {outlets.map((outlet) => (
                <div key={outlet.id} className="flex items-center gap-3 p-3 border border-dd-border rounded-xl">
                  <input
                    type="checkbox"
                    checked={outlet.useProfile}
                    onChange={() => {}}
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="flex-1 text-sm text-dd-text min-w-0">{outlet.name}</span>
                  {outlet.overrideCharge && (
                    <span className="px-2 py-0.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium whitespace-nowrap">
                      Override: {outlet.overrideCharge}
                    </span>
                  )}
                  <select className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-xs text-dd-muted focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>No override</option>
                    <option>Override Service: 12%</option>
                    <option>Override Service: 15%</option>
                  </select>
                </div>
              ))}
              <div className="pt-3 border-t border-dd-border">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Set as default for selected outlets</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* RightPanel/PreviewUsageCompliance */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/ReceiptPreviewMini */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-2">Receipt Preview</h3>
              <p className="text-xs text-dd-muted mb-4">Sample order • VAT + Charges</p>
              
              <div className="bg-gray-50 rounded-lg p-3 space-y-2 mb-3 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-dd-muted">Subtotal:</span>
                  <span className="text-dd-text">89.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dd-muted">Service (10%):</span>
                  <span className="text-dd-text">8.90</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dd-muted">VAT (5%):</span>
                  <span className="text-dd-text">4.90</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-dd-border font-bold">
                  <span className="text-dd-text">TOTAL:</span>
                  <span className="text-dd-text">AED 102.80</span>
                </div>
              </div>

              <button
                onClick={() => setShowReceiptDrawer(true)}
                className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
              >
                Open Receipt Preview
              </button>
            </div>

            {/* Card/WhereUsed */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Where Used</h3>
              <p className="text-sm text-dd-muted mb-3">Used by 3 outlets</p>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-dd-success" />
                  <span className="text-dd-text">Dubai Marina</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-dd-success" />
                  <span className="text-dd-text">Downtown Outlet</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-dd-success" />
                  <span className="text-dd-text">Mall Outlet</span>
                </div>
              </div>

              <p className="text-xs text-dd-muted mt-3 pt-3 border-t border-dd-border">
                Last updated: Today
              </p>
            </div>

            {/* Card/ComplianceNotes */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Compliance Notes</h3>
              
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-dd-info mt-1.5 flex-shrink-0" />
                  <span className="text-dd-text">Show TRN on VAT invoice</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-dd-info mt-1.5 flex-shrink-0" />
                  <span className="text-dd-text">Cash rounding: 0.05 (if enabled)</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-dd-info mt-1.5 flex-shrink-0" />
                  <span className="text-dd-text">Service charge is taxable</span>
                </div>
              </div>
            </div>

            {/* Card/ValidationStatus */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Validation</h3>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">Profile configured</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-warning/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-dd-warning" />
                  </div>
                  <span className="text-dd-text">TRN not set for 1 outlet</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showAddTaxModal && (
        <AddTaxModal onClose={() => setShowAddTaxModal(false)} />
      )}
      {showAddChargeModal && (
        <AddChargeModal onClose={() => setShowAddChargeModal(false)} />
      )}
      {showPublishModal && (
        <PublishTaxesChargesModal onClose={() => setShowPublishModal(false)} />
      )}
      {showReceiptDrawer && (
        <TaxesChargesReceiptDrawer onClose={() => setShowReceiptDrawer(false)} />
      )}
    </div>
  );
}
