import { useState } from 'react';
import { X } from 'lucide-react';

interface AddStationModalProps {
  onClose: () => void;
}

export default function AddStationModal({ onClose }: AddStationModalProps) {
  const [mapToKDS, setMapToKDS] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AddStation */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Add Station</h2>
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
          {/* Card/StationBasics */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Station Basics</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Station Name *</label>
                <input
                  type="text"
                  placeholder="e.g., Kitchen, Bar, Dessert"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Station Type *</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Kitchen</option>
                  <option>Bar</option>
                  <option>Dessert</option>
                  <option>Runner</option>
                  <option>Packing</option>
                  <option>Grill</option>
                </select>
              </div>
            </div>
          </div>

          {/* Card/PrintersLink */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Linked Printers</h3>
            <div>
              <label className="block text-sm text-dd-muted mb-2">Select Printers *</label>
              <select
                multiple
                className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-32"
              >
                <option>Kitchen Main</option>
                <option>Kitchen Backup</option>
                <option>Bar Printer</option>
                <option>Receipt Front Desk</option>
              </select>
              <p className="text-xs text-dd-muted mt-2">
                Hold Ctrl/Cmd to select multiple printers. Orders will be sent to all selected printers.
              </p>
            </div>
          </div>

          {/* Card/Templates */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Templates</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Ticket Template</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Standard KOT</option>
                  <option>Bar Chit</option>
                  <option>Dessert Ticket</option>
                  <option>Runner Slip</option>
                  <option>Custom Template</option>
                </select>
                <p className="text-xs text-dd-muted mt-1">
                  Templates are managed in Receipt & Invoices section
                </p>
              </div>

              <div className="pt-4 border-t border-dd-border">
                <label className="flex items-start gap-2 cursor-pointer mb-3">
                  <input
                    type="checkbox"
                    checked={mapToKDS}
                    onChange={(e) => setMapToKDS(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <div>
                    <span className="text-sm text-dd-text font-medium block">Map to KDS Screen</span>
                    <span className="text-xs text-dd-muted">
                      Display orders for this station on a Kitchen Display System
                    </span>
                  </div>
                </label>

                {mapToKDS && (
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">KDS Screen</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>KDS 1 - Kitchen Main</option>
                      <option>KDS 2 - Bar</option>
                      <option>KDS 3 - Expo</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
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
            onClick={onClose}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Add Station
          </button>
        </div>
      </div>
    </div>
  );
}
