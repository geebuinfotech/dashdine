import { X, CheckCircle, AlertTriangle } from 'lucide-react';

interface NumberingPreviewDrawerProps {
  onClose: () => void;
}

export default function NumberingPreviewDrawer({ onClose }: NumberingPreviewDrawerProps) {
  const streamPreviews = [
    { stream: 'Takeaway Token', format: 'TA-{DD}-{SEQ3}', example: 'TA-28-001' },
    { stream: 'Delivery Token', format: 'DEL-{YYYYMMDD}-{SEQ4}', example: 'DEL-20251228-0004' },
    { stream: 'Online Token', format: 'ONL-{SEQ4}', example: 'ONL-0042' },
    { stream: 'KOT Numbering', format: 'T{TBL}-KOT-{SEQ3}', example: 'T12-KOT-002' },
    { stream: 'Invoice Numbering', format: 'INV-{YYYY}-{SEQ6}', example: 'INV-2025-000124' }
  ];

  const printerChecks = [
    { type: 'success', text: 'Invoice number length OK' },
    { type: 'warning', text: 'KOT header may wrap on 80mm printer' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right Preview */}
      <div className="relative bg-white h-full w-full max-w-xl shadow-2xl overflow-y-auto">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10">
          <div className="flex items-start justify-between mb-2 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold">Numbering Preview</h2>
              <p className="text-sm text-dd-muted">Examples generated from current draft settings.</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Drawer/Body */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Card/StreamsSummary */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Streams</h3>
            
            <div className="space-y-3">
              {streamPreviews.map((item, idx) => (
                <div key={idx} className="pb-3 border-b border-dd-border last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-dd-text font-medium">{item.stream}</span>
                    <code className="text-sm text-dd-text font-mono font-semibold">
                      {item.example}
                    </code>
                  </div>
                  <code className="text-xs text-dd-muted font-mono">
                    {item.format}
                  </code>
                </div>
              ))}
            </div>
          </div>

          {/* Card/SequencesAndReset */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Reset & Scope</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-dd-muted">Scope</span>
                <span className="text-sm text-dd-text font-medium">Per Outlet</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dd-muted">Reset</span>
                <span className="text-sm text-dd-text font-medium">Daily 05:00</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dd-muted">Offline reserve</span>
                <span className="text-sm text-dd-text font-medium">100 numbers/terminal</span>
              </div>
            </div>
          </div>

          {/* Card/PrinterFitCheck */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">80mm Printer Fit</h3>
            
            <div className="space-y-3">
              {printerChecks.map((check, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  {check.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-dd-success flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-dd-warning flex-shrink-0 mt-0.5" />
                  )}
                  <span className="text-sm text-dd-text">{check.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Example Ticket Preview */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Sample Receipt Preview</h3>
            
            <div className="bg-gray-900 text-white p-4 rounded-lg font-mono text-xs">
              <div className="text-center border-b border-gray-700 pb-2 mb-2">
                <div className="font-bold">DASHDINE RESTAURANT</div>
                <div className="text-gray-400 text-[10px]">Downtown Branch</div>
              </div>
              <div className="space-y-1 mb-2">
                <div className="flex justify-between">
                  <span>Order #:</span>
                  <span className="font-bold">TA-28-001</span>
                </div>
                <div className="flex justify-between">
                  <span>Invoice:</span>
                  <span className="font-bold">INV-2025-000124</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span>28-Dec-2025 14:35</span>
                </div>
              </div>
              <div className="border-t border-gray-700 pt-2">
                <div className="text-gray-400 text-[10px]">
                  Thank you for your order!
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Back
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
