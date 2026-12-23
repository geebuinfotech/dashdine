import { useState } from 'react';
import { X } from 'lucide-react';

interface AddTerminalModalProps {
  onClose: () => void;
}

export default function AddTerminalModal({ onClose }: AddTerminalModalProps) {
  const [pairingMethod, setPairingMethod] = useState('code');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AddTerminal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Add Terminal</h2>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Terminal Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., Front POS"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Terminal Code</label>
                  <input
                    type="text"
                    value="T-006"
                    readOnly
                    className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-muted font-mono cursor-not-allowed"
                  />
                  <p className="text-xs text-dd-muted mt-1">Auto-generated</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Outlet *</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Dubai Marina</option>
                    <option>Downtown Outlet</option>
                    <option>Mall Outlet</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Device Type *</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>iPad</option>
                    <option>Android</option>
                    <option>Windows POS</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Card/Pairing */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Pairing</h3>
            <div className="space-y-4">
              <div className="space-y-3">
                <label
                  className={`flex items-start gap-3 p-3 border-2 rounded-xl cursor-pointer transition-all ${
                    pairingMethod === 'code'
                      ? 'border-dd-saffron bg-dd-saffron/5'
                      : 'border-dd-border hover:border-dd-saffron/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="pairing"
                    value="code"
                    checked={pairingMethod === 'code'}
                    onChange={() => setPairingMethod('code')}
                    className="mt-0.5 w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <div>
                    <span className="text-sm text-dd-text font-medium block">Pair by Code</span>
                    <span className="text-xs text-dd-muted">
                      Generate a 6-digit code to enter on device
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-3 border-2 rounded-xl cursor-pointer transition-all ${
                    pairingMethod === 'qr'
                      ? 'border-dd-saffron bg-dd-saffron/5'
                      : 'border-dd-border hover:border-dd-saffron/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="pairing"
                    value="qr"
                    checked={pairingMethod === 'qr'}
                    onChange={() => setPairingMethod('qr')}
                    className="mt-0.5 w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <div>
                    <span className="text-sm text-dd-text font-medium block">Pair by QR</span>
                    <span className="text-xs text-dd-muted">
                      Scan QR code from the device camera
                    </span>
                  </div>
                </label>
              </div>

              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  className="mt-1 w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <div>
                  <span className="text-sm text-dd-text block">Require re-pair on device change</span>
                  <span className="text-xs text-dd-muted">
                    Forces pairing if terminal is moved to a different device
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Card/Printing */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Printing</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Default Receipt Printer</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>None</option>
                  <option>Receipt Front Desk</option>
                  <option>Kitchen Main</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Allowed Kitchen Printers</label>
                <select
                  multiple
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                >
                  <option>Kitchen Main</option>
                  <option>Kitchen Backup</option>
                  <option>Bar Printer</option>
                  <option>Dessert Station</option>
                </select>
                <p className="text-xs text-dd-muted mt-1">
                  Hold Ctrl/Cmd to select multiple
                </p>
              </div>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-sm text-dd-text">Map Cash Drawer to Receipt Printer</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
            </div>
          </div>

          {/* Card/Access */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Access</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Allowed Service Modes</label>
                <select
                  multiple
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                >
                  <option>Dine-In</option>
                  <option>Takeaway</option>
                  <option>Delivery</option>
                  <option>Catering</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Allowed Payment Methods</label>
                <select
                  multiple
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                >
                  <option>Cash</option>
                  <option>Card</option>
                  <option>Wallet</option>
                  <option>Credit Account</option>
                </select>
              </div>
            </div>
          </div>

          {/* Card/Status */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Status</h3>
            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <span className="text-sm text-dd-text font-medium block">Enabled</span>
                <span className="text-xs text-dd-muted">Terminal can be used for transactions</span>
              </div>
              <input
                type="checkbox"
                defaultChecked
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
            onClick={onClose}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Add Terminal
          </button>
        </div>
      </div>
    </div>
  );
}
