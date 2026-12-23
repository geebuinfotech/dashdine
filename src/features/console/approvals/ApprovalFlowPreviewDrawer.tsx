import { X, Play, CheckCircle, AlertTriangle } from 'lucide-react';

interface ApprovalFlowPreviewDrawerProps {
  onClose: () => void;
}

export default function ApprovalFlowPreviewDrawer({ onClose }: ApprovalFlowPreviewDrawerProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right FlowPreview */}
      <div className="relative bg-white h-full w-full max-w-3xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start justify-between mb-2 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold">Approval Flow Preview</h2>
              <p className="text-sm text-dd-muted">
                Simulate POS actions and see required approvals.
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

        {/* Drawer/Body */}
        <div className="p-4 sm:p-6 space-y-4 flex-1">
          {/* Card/Simulator */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Simulator</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Action Type</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Discount</option>
                    <option>Void Bill</option>
                    <option>Refund/Return</option>
                    <option>Price Override</option>
                    <option>Complimentary Item</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Amount / Percent</label>
                  <input
                    type="number"
                    defaultValue="15"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Service Mode (optional)</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Dine-In</option>
                    <option>Takeaway</option>
                    <option>Delivery</option>
                    <option>Online</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Cashier Role (optional)</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Cashier</option>
                    <option>Waiter</option>
                    <option>Supervisor</option>
                  </select>
                </div>
              </div>

              <button className="w-full px-6 py-3 bg-dd-saffron/10 text-dd-saffron rounded-xl hover:bg-dd-saffron/20 transition-colors font-medium flex items-center justify-center gap-2">
                <Play className="w-4 h-4" />
                Run Simulation
              </button>
            </div>
          </div>

          {/* Card/Result */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Result</h3>
            
            {/* Row/Outcome */}
            <div className="p-4 bg-dd-warning/5 border border-dd-warning/20 rounded-xl mb-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-dd-warning/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4 text-dd-warning" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium whitespace-nowrap">
                      Approval Required
                    </span>
                  </div>
                  <p className="text-sm text-dd-text">
                    <span className="font-medium">Requires:</span> Manager (1) •{' '}
                    <span className="font-medium">Method:</span> PIN •{' '}
                    <span className="font-medium">Timeout:</span> 60s
                  </p>
                </div>
              </div>
            </div>

            {/* List/Steps */}
            <div className="space-y-3">
              <h4 className="text-sm text-dd-muted font-medium mb-2">Flow Steps</h4>
              
              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-dd-info/10 rounded-full flex items-center justify-center text-dd-info font-bold text-sm">
                    1
                  </div>
                  <div className="w-0.5 h-8 bg-dd-border" />
                </div>
                <div className="flex-1 pt-1 min-w-0">
                  <p className="text-sm text-dd-text">Cashier initiates refund</p>
                  <p className="text-xs text-dd-muted mt-1">User clicks "Refund" button on POS</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-dd-info/10 rounded-full flex items-center justify-center text-dd-info font-bold text-sm">
                    2
                  </div>
                  <div className="w-0.5 h-8 bg-dd-border" />
                </div>
                <div className="flex-1 pt-1 min-w-0">
                  <p className="text-sm text-dd-text">POS prompts for reason note</p>
                  <p className="text-xs text-dd-muted mt-1">Cashier must enter reason for refund</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-dd-info/10 rounded-full flex items-center justify-center text-dd-info font-bold text-sm">
                    3
                  </div>
                  <div className="w-0.5 h-8 bg-dd-border" />
                </div>
                <div className="flex-1 pt-1 min-w-0">
                  <p className="text-sm text-dd-text">Manager enters PIN</p>
                  <p className="text-xs text-dd-muted mt-1">Manager must approve with their PIN code</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-dd-success/10 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-dd-success" />
                </div>
                <div className="flex-1 pt-1 min-w-0">
                  <p className="text-sm text-dd-text">Approval logged & refund proceeds</p>
                  <p className="text-xs text-dd-muted mt-1">Transaction completes successfully</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card/AuditLogFields */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Will be logged</h3>
            <div className="space-y-2">
              {[
                { field: 'Order ID', value: 'ORD-2025-001234' },
                { field: 'Cashier', value: 'John Doe (Cashier)' },
                { field: 'Approver', value: 'Sarah Manager (Manager)' },
                { field: 'Reason', value: 'Customer complaint - wrong item' },
                { field: 'Terminal', value: 'Terminal 1 - Dubai Marina' },
                { field: 'Timestamp', value: '2025-01-02 14:32:15' }
              ].map((item) => (
                <div key={item.field} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-dd-muted">{item.field}:</span>
                  <span className="text-sm text-dd-text font-medium text-right">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Scenario Examples */}
          <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
            <h4 className="text-sm text-dd-text font-medium mb-3">Try these scenarios:</h4>
            <div className="space-y-2 text-sm text-dd-muted">
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                <span>Discount 5% → No approval needed (below threshold)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                <span>Void Bill → Manager approval required</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                <span>Refund AED 500 → Admin approval required</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-dd-info rounded-full mt-1.5 flex-shrink-0" />
                <span>Late night void (after 11 PM) → Supervisor approval</span>
              </div>
            </div>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}