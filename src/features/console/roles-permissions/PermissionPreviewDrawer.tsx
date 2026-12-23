import { X, Eye, EyeOff, Lock } from 'lucide-react';

interface PermissionPreviewDrawerProps {
  onClose: () => void;
}

export default function PermissionPreviewDrawer({ onClose }: PermissionPreviewDrawerProps) {
  const posFeatures = [
    { name: 'Live Orders', visible: true, locked: false },
    { name: 'Table Map', visible: true, locked: false },
    { name: 'Discounts', visible: true, locked: true },
    { name: 'Refunds', visible: false, locked: false }
  ];

  const highRiskActions = [
    { action: 'Discount', rule: 'Allowed ≤10%, PIN above 10%' },
    { action: 'Void after KOT', rule: 'Allowed with PIN' },
    { action: 'Refund', rule: 'Not allowed' }
  ];

  const auditLogs = [
    { action: 'Discount', status: 'Logged' },
    { action: 'Cash Drop', status: 'Logged' },
    { action: 'Reprint', status: 'Logged' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right PermissionPreview */}
      <div className="relative bg-white h-full w-full max-w-xl shadow-2xl overflow-y-auto">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10">
          <div className="flex items-start justify-between mb-2 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold mb-1">Permission Preview — Cashier</h2>
              <p className="text-sm text-dd-muted">This is how the POS UI will look for this role.</p>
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
          {/* Card/POSVisibility */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">POS Visibility</h3>
            
            {/* List/VisibleFeatures */}
            <div className="space-y-3 mb-4">
              {posFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg max-sm:flex-wrap gap-y-2">
                  <div className="flex items-center gap-2">
                    {feature.visible ? (
                      <Eye className="w-4 h-4 text-dd-success" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-dd-muted" />
                    )}
                    <span className="text-sm text-dd-text">{feature.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {feature.locked && (
                      <Lock className="w-3 h-3 text-dd-warning" />
                    )}
                    <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                      feature.visible
                        ? feature.locked
                          ? 'bg-dd-warning/10 text-dd-warning'
                          : 'bg-dd-success/10 text-dd-success'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {feature.visible ? (feature.locked ? 'Locked' : 'Visible') : 'Hidden'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* MiniMock/POSButtons */}
            <div className="p-4 bg-dd-navy rounded-xl">
              <p className="text-xs text-white/60 mb-2">POS Actions Preview</p>
              <div className="flex flex-wrap gap-2">
                <button className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-lg text-sm font-medium whitespace-nowrap">
                  Pay
                </button>
                <button className="px-4 py-2 bg-white/10 text-white rounded-lg text-sm font-medium flex items-center gap-2 whitespace-nowrap">
                  <Lock className="w-3 h-3" />
                  Discount
                </button>
                <button className="px-4 py-2 bg-white/5 text-white/30 rounded-lg text-sm font-medium cursor-not-allowed whitespace-nowrap">
                  Refund
                </button>
              </div>
            </div>
          </div>

          {/* Card/ConsoleVisibility */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Console Access</h3>
            <div className="p-4 bg-dd-danger/5 border border-dd-danger/20 rounded-lg">
              <div className="flex items-center gap-2">
                <EyeOff className="w-5 h-5 text-dd-danger" />
                <span className="text-sm text-dd-danger font-medium">No access to Console</span>
              </div>
              <p className="text-xs text-dd-muted mt-1 ml-7">
                This role cannot access Console settings or management features
              </p>
            </div>
          </div>

          {/* Card/HighRiskActions */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">High-Risk Actions</h3>
            <div className="space-y-2">
              {highRiskActions.map((action, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-dd-text font-medium">{action.action}</span>
                  <span className="text-xs text-dd-muted">{action.rule}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card/AuditLogPreview */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Audit Logging</h3>
            <div className="space-y-2">
              {auditLogs.map((log, idx) => (
                <div key={idx} className="flex items-center justify-between p-2">
                  <span className="text-sm text-dd-text">{log.action}</span>
                  <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-dd-border">
              <p className="text-xs text-dd-muted">
                All high-risk actions performed by this role will be logged with timestamp and approver details for audit trail.
              </p>
            </div>
          </div>

          {/* Example scenario */}
          <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
            <h4 className="text-sm text-dd-info font-medium mb-2">Example Scenario</h4>
            <div className="space-y-2 text-xs text-dd-text">
              <p>✓ Cashier can create and process orders</p>
              <p>✓ Cashier can apply discounts up to 10% without approval</p>
              <p>⚠ Discounts above 10% require manager PIN</p>
              <p>⚠ Voiding items after KOT requires manager PIN</p>
              <p>✗ Cashier cannot process refunds</p>
              <p>✗ Cashier cannot access Console settings</p>
            </div>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Back to editor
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
