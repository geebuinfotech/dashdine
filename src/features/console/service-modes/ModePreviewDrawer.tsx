import { X, Check, Utensils } from 'lucide-react';

interface ServiceMode {
  id: string;
  name: string;
  shortLabel: string;
  icon: string;
  color: string;
}

interface ModePreviewDrawerProps {
  mode: ServiceMode | undefined;
  onClose: () => void;
}

export default function ModePreviewDrawer({ mode, onClose }: ModePreviewDrawerProps) {
  if (!mode) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right ModePreview */}
      <div className="relative bg-white h-full w-full max-w-xl shadow-2xl overflow-y-auto">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 flex items-center justify-between z-10 gap-x-4 gap-y-2">
          <h2 className="text-lg text-dd-text font-semibold min-w-0">Preview — {mode.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Drawer/Body */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Card/HowItAppearsInPOS */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-sm text-dd-muted mb-3">How it appears in POS</h3>
            <div>
              <p className="text-xs text-dd-muted mb-2">Live Orders Filter</p>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                style={{ backgroundColor: `${mode.color}20`, color: mode.color }}
              >
                <Utensils className="w-4 h-4" />
                {mode.name}
                <span className="ml-1 px-2 py-0.5 text-white rounded-full text-xs whitespace-nowrap" style={{ backgroundColor: mode.color }}>
                  5
                </span>
              </div>
            </div>
          </div>

          {/* Card/CreateFlow */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Create New Order Flow</h3>
            <div className="space-y-3">
              {[
                { step: 1, text: `Select order type → ${mode.name}` },
                { step: 2, text: 'Select table (required)' },
                { step: 3, text: 'Guest count (optional/required)' },
                { step: 4, text: 'Add items → modifiers' },
                { step: 5, text: 'Send to Kitchen (KOT rounds enabled)' }
              ].map(({ step, text }) => (
                <div key={step} className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium text-white flex-shrink-0"
                    style={{ backgroundColor: mode.color }}
                  >
                    {step}
                  </div>
                  <p className="text-sm text-dd-text pt-0.5">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Card/RequiredFieldsSummary */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Required Fields Summary</h3>
            <div className="space-y-2">
              {[
                { field: 'Table', status: 'Required', required: true },
                { field: 'Waiter', status: 'Optional', required: false },
                { field: 'Customer', status: 'Optional', required: false }
              ].map((item) => (
                <div key={item.field} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                  <span className="text-sm text-dd-text">{item.field}</span>
                  <span
                    className={`whitespace-nowrap text-xs px-2 py-1 rounded-full ${
                      item.required
                        ? 'bg-dd-danger/10 text-dd-danger'
                        : 'bg-dd-muted/10 text-dd-muted'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card/PaymentKOTSummary */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Payment & KOT Summary</h3>
            <div className="space-y-2">
              {[
                'Payment: Pay-later',
                'Split bill: Allowed',
                'Multi KOT rounds: Enabled'
              ].map((rule, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-dd-success flex-shrink-0" />
                  <span className="text-sm text-dd-text">{rule}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card/RoutingSummary */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Routing Summary</h3>
            <div className="space-y-2">
              {[
                'Routing: Auto by item',
                'Default zone: Kitchen'
              ].map((rule, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-dd-success flex-shrink-0" />
                  <span className="text-sm text-dd-text">{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Edit This Mode
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Looks Good
          </button>
        </div>
      </div>
    </div>
  );
}
