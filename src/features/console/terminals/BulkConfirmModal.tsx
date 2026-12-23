import { X, AlertTriangle } from 'lucide-react';

interface Terminal {
  id: string;
  name: string;
  code: string;
}

interface BulkConfirmModalProps {
  action: string;
  selectedCount: number;
  selectedTerminals: Terminal[];
  onClose: () => void;
  onConfirm: () => void;
}

export default function BulkConfirmModal({
  action,
  selectedCount,
  selectedTerminals,
  onClose,
  onConfirm
}: BulkConfirmModalProps) {
  const getActionTitle = () => {
    switch (action) {
      case 'assign-outlet':
        return 'Assign Outlet';
      case 'assign-printers':
        return 'Assign Printers';
      case 'reset-pairing':
        return 'Reset Pairing';
      case 'disable':
        return 'Disable Terminals';
      default:
        return 'Bulk Action';
    }
  };

  const getActionDescription = () => {
    switch (action) {
      case 'assign-outlet':
        return `You're about to Assign Outlet for ${selectedCount} terminals.`;
      case 'assign-printers':
        return `You're about to Assign Printers for ${selectedCount} terminals.`;
      case 'reset-pairing':
        return `You're about to Reset Pairing for ${selectedCount} terminals.`;
      case 'disable':
        return `You're about to Disable ${selectedCount} terminals.`;
      default:
        return `You're about to perform an action on ${selectedCount} terminals.`;
    }
  };

  const isDangerousAction = action === 'reset-pairing' || action === 'disable';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal BulkConfirm */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Confirm Bulk Action</h2>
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
          {/* Card/Summary */}
          <div className={`p-4 rounded-xl border-2 ${
            isDangerousAction
              ? 'bg-dd-danger/5 border-dd-danger/20'
              : 'bg-dd-info/5 border-dd-info/20'
          }`}>
            {isDangerousAction && (
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-dd-danger" />
                <span className="text-sm text-dd-danger font-medium">Warning</span>
              </div>
            )}
            <p className="text-dd-text font-medium">{getActionDescription()}</p>
          </div>

          {/* List/Selected */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Selected Terminals</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {selectedTerminals.map((terminal) => (
                <div
                  key={terminal.id}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                >
                  <span className="text-sm text-dd-text font-medium">{terminal.name}</span>
                  <span className="text-xs text-dd-muted font-mono">{terminal.code}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card/Options (dynamic based on action) */}
          {action === 'assign-outlet' && (
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">New Outlet</h3>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Select Outlet *</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Dubai Marina</option>
                  <option>Downtown Outlet</option>
                  <option>Mall Outlet</option>
                </select>
              </div>
            </div>
          )}

          {action === 'assign-printers' && (
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Printer Assignment</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Default Receipt Printer</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>None (Keep current)</option>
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
                    Hold Ctrl/Cmd to select multiple. Leave empty to keep current.
                  </p>
                </div>
              </div>
            </div>
          )}

          {action === 'reset-pairing' && (
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Reset Options</h3>
              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <div>
                  <span className="text-sm text-dd-text font-medium block">Force re-pair on next login</span>
                  <span className="text-xs text-dd-muted">
                    Terminals must re-pair before they can be used again
                  </span>
                </div>
              </label>
            </div>
          )}

          {/* Card/Approval */}
          {isDangerousAction && (
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Manager Approval</h3>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Manager PIN *</label>
                <input
                  type="password"
                  placeholder="Enter 4-digit PIN"
                  maxLength={4}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron font-mono text-center text-2xl tracking-widest"
                />
                <p className="text-xs text-dd-muted mt-1">
                  This action requires manager approval
                </p>
              </div>
            </div>
          )}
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
            onClick={onConfirm}
            className={`whitespace-nowrap px-6 py-2 rounded-xl font-medium transition-colors ${
              isDangerousAction
                ? 'bg-dd-danger text-white hover:bg-red-700'
                : 'bg-dd-saffron text-dd-navy hover:bg-[#e6940a]'
            }`}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
