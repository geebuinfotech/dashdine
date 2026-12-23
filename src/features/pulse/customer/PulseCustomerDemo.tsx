import { useState } from 'react';
import { QrCode, Smartphone, Globe, X } from 'lucide-react';
import PulseCustomerApp from './PulseCustomerApp';

interface PulseCustomerDemoProps {
  onBack?: () => void;
}

export default function PulseCustomerDemo({ onBack }: PulseCustomerDemoProps) {
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);
  const [showCustomerApp, setShowCustomerApp] = useState(false);

  if (showCustomerApp && selectedChannel) {
    return (
      <div className="relative">
        {/* Back Button Overlay */}
        <button
          onClick={() => {
            setShowCustomerApp(false);
            setSelectedChannel(null);
          }}
          className="fixed top-4 right-4 z-50 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors shadow-lg flex items-center gap-2"
        >
          <X className="w-4 h-4" />
          Exit Demo
        </button>

        {/* Customer App */}
        {selectedChannel === 'dinein' && (
          <PulseCustomerApp
            channelParam="r"
            outletParam="outlet-main"
            tableParam="12"
            sessionParam="session-abc123"
          />
        )}
        {selectedChannel === 'delivery' && (
          <PulseCustomerApp
            channelParam="d"
            orderIdParam="ORD-45678"
            tokenParam="token-xyz"
          />
        )}
        {selectedChannel === 'online' && (
          <PulseCustomerApp
            channelParam="o"
            orderIdParam="ORD-78901"
            embedded={true}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-dd-bg">
      {/* Header */}
      <header className="bg-white border-b border-dd-border h-16 flex-shrink-0">
        <div className="h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {onBack && (
              <button
                onClick={onBack}
                className="text-dd-muted hover:text-dd-saffron transition-colors"
              >
                ← Back
              </button>
            )}
            <div>
              <h1 className="text-xl font-bold text-dd-text">DashDine Pulse - Customer Demo</h1>
              <p className="text-sm text-dd-muted">Test the customer-facing feedback experience</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          {/* Info Banner */}
          <div className="bg-gradient-to-r from-[#FB7185] to-[#F43F5E] rounded-2xl p-6 text-white mb-8">
            <h2 className="text-2xl font-bold mb-2">Customer-Side Pulse Experience</h2>
            <p className="text-white/90 mb-4">
              A mobile-first PWA that works seamlessly across all channels with channel-aware entry and branding.
            </p>
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full" />
                <span>Dine-In QR</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full" />
                <span>OrderBridge Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full" />
                <span>Online Ordering</span>
              </div>
            </div>
          </div>

          {/* Channel Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Dine-In QR */}
            <div className="bg-white rounded-2xl border border-dd-border p-6 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#FB7185] rounded-2xl flex items-center justify-center mb-4">
                <QrCode className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-dd-text mb-2">Dine-In QR</h3>
              <p className="text-sm text-dd-muted mb-4">
                Scanned from table QR code during or after dining
              </p>
              <div className="bg-gray-50 rounded-lg p-3 mb-4 font-mono text-xs text-dd-muted">
                pulse.dashdine.app/r/outlet-main/12/session-abc123
              </div>
              <div className="space-y-2 text-xs text-dd-muted mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#FB7185] rounded-full" />
                  <span>Auto-detects outlet, table, visit time</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#FB7185] rounded-full" />
                  <span>In-dining or post-bill feedback</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#FB7185] rounded-full" />
                  <span>Asks about service, ambience, staff</span>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedChannel('dinein');
                  setShowCustomerApp(true);
                }}
                className="w-full py-3 bg-[#FB7185] text-white rounded-xl font-medium hover:bg-[#F43F5E] transition-colors"
              >
                Try Dine-In Experience
              </button>
            </div>

            {/* OrderBridge Delivery */}
            <div className="bg-white rounded-2xl border border-dd-border p-6 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#14B8A6] rounded-2xl flex items-center justify-center mb-4">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-dd-text mb-2">Delivery Feedback</h3>
              <p className="text-sm text-dd-muted mb-4">
                Link from SMS, WhatsApp, email, or aggregator app
              </p>
              <div className="bg-gray-50 rounded-lg p-3 mb-4 font-mono text-xs text-dd-muted">
                pulse.dashdine.app/d/ORD-45678/token-xyz
              </div>
              <div className="space-y-2 text-xs text-dd-muted mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#14B8A6] rounded-full" />
                  <span>Auto-detects order details, partner</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#14B8A6] rounded-full" />
                  <span>Asks about delivery time, packaging</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#14B8A6] rounded-full" />
                  <span>Photo upload for issues</span>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedChannel('delivery');
                  setShowCustomerApp(true);
                }}
                className="w-full py-3 bg-[#14B8A6] text-white rounded-xl font-medium hover:bg-[#0F9488] transition-colors"
              >
                Try Delivery Experience
              </button>
            </div>

            {/* Online Ordering */}
            <div className="bg-white rounded-2xl border border-dd-border p-6 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#3B82F6] rounded-2xl flex items-center justify-center mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-dd-text mb-2">Online Ordering</h3>
              <p className="text-sm text-dd-muted mb-4">
                Embedded "Rate your order" after delivery/pickup
              </p>
              <div className="bg-gray-50 rounded-lg p-3 mb-4 font-mono text-xs text-dd-muted">
                Embedded in app after order completion
              </div>
              <div className="space-y-2 text-xs text-dd-muted mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#3B82F6] rounded-full" />
                  <span>Single-tap rating after delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#3B82F6] rounded-full" />
                  <span>Asks about ordering experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#3B82F6] rounded-full" />
                  <span>Offers "Reorder favorite" option</span>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedChannel('online');
                  setShowCustomerApp(true);
                }}
                className="w-full py-3 bg-[#3B82F6] text-white rounded-xl font-medium hover:bg-[#2563EB] transition-colors"
              >
                Try Online Experience
              </button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mt-8 bg-white rounded-2xl border border-dd-border p-6">
            <h3 className="text-lg font-bold text-dd-text mb-4">Unified Features Across All Channels</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-[#FB7185] rounded-full mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-dd-text">Multi-step flow</p>
                  <p className="text-sm text-dd-muted">Welcome → Rating → Details → Staff → Items → Contact → Thank you</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-[#FB7185] rounded-full mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-dd-text">Flexible rating systems</p>
                  <p className="text-sm text-dd-muted">5-star or NPS (0-10) with context-aware questions</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-[#FB7185] rounded-full mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-dd-text">Service recovery workflow</p>
                  <p className="text-sm text-dd-muted">Auto-generates tickets for low ratings with manager escalation</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-[#FB7185] rounded-full mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-dd-text">Photo evidence upload</p>
                  <p className="text-sm text-dd-muted">Customers can attach photos for complaints</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-[#FB7185] rounded-full mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-dd-text">Item-level feedback</p>
                  <p className="text-sm text-dd-muted">👍/👎 for individual menu items with notes</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-[#FB7185] rounded-full mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-dd-text">Marketing consent</p>
                  <p className="text-sm text-dd-muted">GDPR-compliant opt-in for offers and updates</p>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Specs */}
          <div className="mt-8 bg-gray-50 rounded-2xl border border-dd-border p-6">
            <h3 className="text-lg font-bold text-dd-text mb-4">Technical Implementation</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-dd-text mb-2">Design System</h4>
                <ul className="space-y-1 text-sm text-dd-muted">
                  <li>• Pink #FB7185 (primary CTA)</li>
                  <li>• White background, black text</li>
                  <li>• Gray borders (200/300)</li>
                  <li>• Max width: 420px (mobile-first)</li>
                  <li>• 16px padding, 16px radius</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-dd-text mb-2">Data Captured</h4>
                <ul className="space-y-1 text-sm text-dd-muted">
                  <li>• Channel, outlet, table/order ID</li>
                  <li>• Rating (stars/NPS) + reasons</li>
                  <li>• Staff ratings (dine-in)</li>
                  <li>• Item-level feedback</li>
                  <li>• Contact consent + preferences</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-dd-text mb-2">Integration Points</h4>
                <ul className="space-y-1 text-sm text-dd-muted">
                  <li>• Pulse Insights dashboard</li>
                  <li>• DineConnect CRM enrichment</li>
                  <li>• Service recovery SLA tracking</li>
                  <li>• InsightX correlations</li>
                  <li>• StaffSuite performance</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
