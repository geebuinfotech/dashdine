import { useState } from 'react';
import { X } from 'lucide-react';

interface AddChargeModalProps {
  onClose: () => void;
}

export default function AddChargeModal({ onClose }: AddChargeModalProps) {
  const [chargeName, setChargeName] = useState('');
  const [chargeType, setChargeType] = useState('Service');
  const [method, setMethod] = useState('%');
  const [value, setValue] = useState('10');
  const [taxable, setTaxable] = useState(true);
  const [treatAsTips, setTreatAsTips] = useState(false);
  const [active, setActive] = useState(true);

  const handleAdd = () => {
    console.log('Adding charge:', { chargeName, chargeType, method, value, taxable, treatAsTips, active });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AddCharge */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Add Charge</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
          {/* Card/ChargeBasics */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Charge Details</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Charge Name</label>
                <input
                  type="text"
                  value={chargeName}
                  onChange={(e) => setChargeName(e.target.value)}
                  placeholder="e.g., Service Charge, Municipality Fee"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Charge Type</label>
                <select
                  value={chargeType}
                  onChange={(e) => setChargeType(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="Service">Service Charge</option>
                  <option value="Municipality">Municipality Fee</option>
                  <option value="Delivery">Delivery Fee</option>
                  <option value="Packing">Packing Fee</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Method</label>
                  <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  >
                    <option value="%">Percentage (%)</option>
                    <option value="Fixed">Fixed Amount</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Value Amount</label>
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="10"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card/AppliesTo */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Applies To</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Service Modes</label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Dine-In</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Takeaway</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Delivery</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 border border-dd-border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Online</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Minimum Order Amount (Optional)</label>
                <input
                  type="number"
                  placeholder="e.g., 50"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>
          </div>

          {/* Card/TaxTipsFlags */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Tax & Tips</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text block mb-1">Taxable</span>
                  <span className="text-xs text-dd-muted">Apply tax on this charge</span>
                </div>
                <input
                  type="checkbox"
                  checked={taxable}
                  onChange={(e) => setTaxable(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              {taxable && (
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Tax Applied</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>VAT 5%</option>
                    <option>Municipality Tax 7%</option>
                    <option>No tax</option>
                  </select>
                </div>
              )}
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text block mb-1">Treat as Tips</span>
                  <span className="text-xs text-dd-muted">Link to Tips module for distribution</span>
                </div>
                <input
                  type="checkbox"
                  checked={treatAsTips}
                  onChange={(e) => setTreatAsTips(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
            </div>
          </div>

          {/* Card/Status */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <label className="flex items-center justify-between">
              <div>
                <span className="text-sm text-dd-text block mb-1">Active</span>
                <span className="text-xs text-dd-muted">Enable this charge immediately</span>
              </div>
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                  before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                  checked:before:translate-x-4"
              />
            </label>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleAdd}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Add Charge
          </button>
        </div>
      </div>
    </div>
  );
}
