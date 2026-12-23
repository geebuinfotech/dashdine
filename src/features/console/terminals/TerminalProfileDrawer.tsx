import { useState } from 'react';
import { X, Circle, Edit2 } from 'lucide-react';

interface TerminalProfileDrawerProps {
  terminalId: string;
  onClose: () => void;
}

export default function TerminalProfileDrawer({ terminalId, onClose }: TerminalProfileDrawerProps) {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock terminal data
  const terminal = {
    id: terminalId,
    name: 'Front POS',
    code: 'T-001',
    outlet: 'Dubai Marina',
    status: 'online',
    lastSeen: 'Now',
    currentSession: {
      cashier: 'John Doe',
      startTime: '09:30 AM'
    },
    deviceType: 'iPad Pro',
    osVersion: 'iOS 18.1',
    appVersion: '1.8.0',
    deviceId: 'ABC123DEF456',
    ip: '192.168.1.10',
    connectionType: 'LAN',
    pairedOn: 'Dec 15, 2024',
    pairedDevice: 'iPad Pro 12.9"'
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'pairing', label: 'Pairing' },
    { id: 'printing', label: 'Printing' },
    { id: 'access', label: 'Access' },
    { id: 'health', label: 'Health' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right TerminalProfile */}
      <div className="relative bg-white h-full w-full max-w-2xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          {/* Row/Top */}
          <div className="flex items-start justify-between mb-3 gap-x-4 gap-y-2">
            <div className="flex items-start gap-3 min-w-0">
              <Circle className="w-3 h-3 fill-dd-success text-dd-success mt-1.5" />
              <div>
                <h2 className="text-lg text-dd-text font-semibold">{terminal.name}</h2>
                <p className="text-sm text-dd-muted">{terminal.code} • {terminal.outlet}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>

          {/* Row/QuickActions */}
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Edit2 className="w-3 h-3" />
              Edit
            </button>
            <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Re-pair
            </button>
            <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Disable
            </button>
            <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Reset Pairing
            </button>
          </div>
        </div>

        {/* Drawer/Tabs */}
        <div className="sticky top-[112px] bg-white border-b border-dd-border px-4 sm:px-6 z-10 flex-shrink-0">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium transition-all relative ${
                  activeTab === tab.id
                    ? 'text-dd-saffron'
                    : 'text-dd-muted hover:text-dd-text'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-dd-saffron" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Drawer/Body */}
        <div className="p-4 sm:p-6 space-y-4 flex-1 overflow-y-auto">
          {/* Tab/Overview */}
          {activeTab === 'overview' && (
            <>
              {/* Card/OverviewMeta */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Overview</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Outlet</span>
                    <span className="text-sm text-dd-text font-medium">{terminal.outlet}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Status</span>
                    <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                      {terminal.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Last Seen</span>
                    <span className="text-sm text-dd-text">{terminal.lastSeen}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-dd-muted">Current Session</span>
                    <div className="text-right">
                      <div className="text-sm text-dd-text font-medium">{terminal.currentSession.cashier}</div>
                      <div className="text-xs text-dd-muted">Started {terminal.currentSession.startTime}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card/DeviceInfo */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Device Info</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Device Type</span>
                    <span className="text-sm text-dd-text font-medium">{terminal.deviceType}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">OS Version</span>
                    <span className="text-sm text-dd-text">{terminal.osVersion}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">App Version</span>
                    <span className="text-sm text-dd-text">{terminal.appVersion}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-dd-muted">Device ID</span>
                    <span className="text-sm text-dd-text font-mono">{terminal.deviceId}</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Tab/Pairing */}
          {activeTab === 'pairing' && (
            <>
              {/* Card/PairingStatus */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Pairing Status</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Paired To</span>
                    <span className="text-sm text-dd-text font-medium">{terminal.pairedDevice}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-dd-muted">Paired On</span>
                    <span className="text-sm text-dd-text">{terminal.pairedOn}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Show Pair Code
                  </button>
                  <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Unpair Device
                  </button>
                </div>
              </div>

              {/* Card/Security */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Security</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div>
                      <span className="text-sm text-dd-text block">Require re-pair on device change</span>
                      <span className="text-xs text-dd-muted">Forces new pairing if device changes</span>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div>
                      <span className="text-sm text-dd-text block">Allow offline mode</span>
                      <span className="text-xs text-dd-muted">Sync when connection restored</span>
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
            </>
          )}

          {/* Tab/Printing */}
          {activeTab === 'printing' && (
            <>
              {/* Card/ReceiptPrinter */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Receipt Printer</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Default Receipt Printer</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Receipt Front Desk</option>
                      <option>Kitchen Main</option>
                      <option>None</option>
                    </select>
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

              {/* Card/KitchenPrinters */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Kitchen Printers</h3>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Allowed Kitchen Printers</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-32"
                  >
                    <option>Kitchen Main</option>
                    <option>Kitchen Backup</option>
                    <option>Bar Printer</option>
                    <option>Dessert Station</option>
                  </select>
                </div>
              </div>

              {/* Card/TestPrint */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Test Print</h3>
                <div className="flex items-center gap-2 max-2xl:flex-wrap">
                  <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Test Receipt
                  </button>
                  <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                    Test KOT
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Tab/Access */}
          {activeTab === 'access' && (
            <>
              {/* Card/ServiceModes */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Service Modes</h3>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Allowed Service Modes</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-32"
                  >
                    <option>Dine-In</option>
                    <option>Takeaway</option>
                    <option>Delivery</option>
                    <option>Catering</option>
                  </select>
                </div>
              </div>

              {/* Card/PaymentMethods */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Payment Methods</h3>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Allowed Payment Methods</label>
                  <select
                    multiple
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-32"
                  >
                    <option>Cash</option>
                    <option>Card</option>
                    <option>Wallet</option>
                    <option>Credit Account</option>
                  </select>
                </div>
              </div>

              {/* Card/Restrictions */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Restrictions</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-dd-text">Require Manager for Refunds</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-dd-text">Require Manager for Discounts</span>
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
            </>
          )}

          {/* Tab/Health */}
          {activeTab === 'health' && (
            <>
              {/* Card/Network */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Network</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">IP Address</span>
                    <span className="text-sm text-dd-text font-mono">{terminal.ip}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Connection Type</span>
                    <span className="text-sm text-dd-text">{terminal.connectionType}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-dd-muted">Signal</span>
                    <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                      Excellent
                    </span>
                  </div>
                </div>
              </div>

              {/* Card/Logs */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Recent Logs</h3>
                <div className="space-y-2 font-mono text-xs">
                  <div className="p-2 bg-gray-50 rounded">
                    <span className="text-dd-muted">10:45</span>
                    <span className="text-dd-text ml-2">Session started - John Doe</span>
                  </div>
                  <div className="p-2 bg-gray-50 rounded">
                    <span className="text-dd-muted">09:30</span>
                    <span className="text-dd-text ml-2">Connected to network</span>
                  </div>
                  <div className="p-2 bg-gray-50 rounded">
                    <span className="text-dd-muted">09:28</span>
                    <span className="text-dd-text ml-2">Device paired successfully</span>
                  </div>
                </div>
              </div>

              {/* Card/Errors */}
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-3">Error Statistics</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Crash Count (24h)</span>
                    <span className="text-sm text-dd-success font-medium">0</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-dd-muted">Last Error</span>
                    <span className="text-sm text-dd-muted">None</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
