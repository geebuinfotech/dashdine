import { X, Copy, Search } from 'lucide-react';
import { useState } from 'react';

interface ConnectIntegrationModalProps {
  onClose: () => void;
}

export default function ConnectIntegrationModal({ onClose }: ConnectIntegrationModalProps) {
  const [scope, setScope] = useState<'all' | 'specific'>('all');

  const outlets = [
    { id: '1', name: 'Dubai Marina', selected: true },
    { id: '2', name: 'Downtown Outlet', selected: true },
    { id: '3', name: 'Mall Outlet', selected: false }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal ConnectIntegration */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-start justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-xl text-dd-text font-semibold mb-1">Connect — Talabat</h2>
              <p className="text-sm text-dd-muted">
                Enter credentials and choose scope.
              </p>
            </div>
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
          {/* Card/Credentials */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Credentials</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Client ID / API Key *</label>
                <input
                  type="text"
                  placeholder="Enter client ID or API key"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Secret *</label>
                <input
                  type="password"
                  placeholder="Enter secret key"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Webhook URL (read-only)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    defaultValue="https://api.dashdine.com/webhooks/talabat/xyz123"
                    className="flex-1 px-3 py-2 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none min-w-0"
                  />
                  <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
                    <Copy className="w-4 h-4 text-dd-muted" />
                  </button>
                </div>
              </div>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text font-medium block">Sandbox Mode</span>
                  <span className="text-xs text-dd-muted">Test with sandbox environment</span>
                </div>
                <input
                  type="checkbox"
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
            </div>
          </div>

          {/* Card/Scope */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Scope</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
                <input
                  type="radio"
                  name="scope"
                  checked={scope === 'all'}
                  onChange={() => setScope('all')}
                  className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <div>
                  <div className="text-sm text-dd-text font-medium">All Outlets</div>
                  <div className="text-xs text-dd-muted">Connect to all current and future outlets</div>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
                <input
                  type="radio"
                  name="scope"
                  checked={scope === 'specific'}
                  onChange={() => setScope('specific')}
                  className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <div>
                  <div className="text-sm text-dd-text font-medium">Specific Outlets</div>
                  <div className="text-xs text-dd-muted">Choose outlets below</div>
                </div>
              </label>

              {/* Group/Outlets (conditional) */}
              {scope === 'specific' && (
                <div className="mt-3 ml-7">
                  <div className="relative mb-3">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                    <input
                      type="text"
                      placeholder="Search outlets..."
                      className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <div className="space-y-2">
                    {outlets.map((outlet) => (
                      <label
                        key={outlet.id}
                        className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          defaultChecked={outlet.selected}
                          className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                        <span className="text-sm text-dd-text">{outlet.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Card/Permissions */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Permissions</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <div>
                  <div className="text-sm text-dd-text font-medium">Read Orders</div>
                  <div className="text-xs text-dd-muted">Import orders from Talabat</div>
                </div>
              </label>
              <label className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <div>
                  <div className="text-sm text-dd-text font-medium">Sync Menu</div>
                  <div className="text-xs text-dd-muted">Export menu items to Talabat</div>
                </div>
              </label>
              <label className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <div>
                  <div className="text-sm text-dd-text font-medium">Update Status</div>
                  <div className="text-xs text-dd-muted">Send order status updates</div>
                </div>
              </label>
            </div>
          </div>

          {/* Card/ActionsPreview */}
          <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
            <h3 className="text-dd-text font-medium mb-2">What will happen</h3>
            <p className="text-sm text-dd-muted">
              We will sync menu, then start importing new orders.
            </p>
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
          <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
            Test Credentials
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Connect
          </button>
        </div>
      </div>
    </div>
  );
}
