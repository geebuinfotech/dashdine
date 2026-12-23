import { useState } from 'react';
import { X } from 'lucide-react';

interface AddPrinterModalProps {
  onClose: () => void;
}

export default function AddPrinterModal({ onClose }: AddPrinterModalProps) {
  const [connectionType, setConnectionType] = useState('LAN');
  const [printerType, setPrinterType] = useState('Receipt');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AddPrinter */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Add Printer</h2>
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
          {/* Card/Basics */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Basics</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Printer Name *</label>
                <input
                  type="text"
                  placeholder="e.g., Receipt Front Desk"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Printer Type *</label>
                  <select
                    value={printerType}
                    onChange={(e) => setPrinterType(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  >
                    <option>Receipt</option>
                    <option>Kitchen</option>
                    <option>Bar</option>
                    <option>Report</option>
                    <option>Label</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Paper Size</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>80mm</option>
                    <option>58mm</option>
                    <option>A4 Label</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Card/Connection */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Connection</h3>
            <div className="space-y-3 mb-4">
              {['USB', 'LAN', 'WiFi', 'Bluetooth'].map((type) => (
                <label
                  key={type}
                  className={`flex items-center gap-3 p-3 border-2 rounded-xl cursor-pointer transition-all ${
                    connectionType === type
                      ? 'border-dd-saffron bg-dd-saffron/5'
                      : 'border-dd-border hover:border-dd-saffron/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="connection"
                    value={type}
                    checked={connectionType === type}
                    onChange={() => setConnectionType(type)}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">{type}</span>
                </label>
              ))}
            </div>

            {connectionType === 'LAN' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">IP Address *</label>
                    <input
                      type="text"
                      placeholder="192.168.1.25"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Port</label>
                    <input
                      type="number"
                      placeholder="9100"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                </div>
                <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                  Discover Devices on Network
                </button>
                <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-dd-muted text-center">
                    No devices discovered. Make sure the printer is connected to the same network.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Card/DriverOptions */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Driver & Options</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Driver Profile</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>ESC/POS (Generic)</option>
                  <option>Star TSP100</option>
                  <option>Epson TM-T88</option>
                  <option>Custom</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <span className="text-sm text-dd-text">Auto Cut</span>
                </label>
                {printerType === 'Receipt' && (
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                    <span className="text-sm text-dd-text">Cash Drawer Kick</span>
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* Card/Assignments */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Assignments</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Allowed Terminals</label>
                <select
                  multiple
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                >
                  <option>Terminal 1 - Front Counter</option>
                  <option>Terminal 2 - Cashier</option>
                  <option>Terminal 3 - Manager</option>
                </select>
                <p className="text-xs text-dd-muted mt-1">
                  Hold Ctrl/Cmd to select multiple terminals
                </p>
              </div>
              {printerType === 'Receipt' && (
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                    <span className="text-sm text-dd-text">Set as Default Receipt Printer</span>
                  </label>
                </div>
              )}
              {printerType === 'Report' && (
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                    <span className="text-sm text-dd-text">Set as Default Report Printer</span>
                  </label>
                </div>
              )}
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
            Add Printer
          </button>
        </div>
      </div>
    </div>
  );
}
