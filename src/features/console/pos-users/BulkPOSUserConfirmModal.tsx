import { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';

interface BulkPOSUserConfirmModalProps {
  action: 'reset-pin' | 'assign-role' | 'disable' | 'unlock' | 'assign-access';
  selectedCount: number;
  onClose: () => void;
}

export default function BulkPOSUserConfirmModal({ action, selectedCount, onClose }: BulkPOSUserConfirmModalProps) {
  const [managerPin, setManagerPin] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [forceChange, setForceChange] = useState(false);
  const [keepAuditAccess, setKeepAuditAccess] = useState(false);

  const getActionTitle = () => {
    switch (action) {
      case 'reset-pin': return 'Reset PIN';
      case 'assign-role': return 'Assign Role';
      case 'disable': return 'Disable Users';
      case 'unlock': return 'Unlock Users';
      case 'assign-access': return 'Assign Access';
      default: return 'Bulk Action';
    }
  };

  const getActionDescription = () => {
    switch (action) {
      case 'reset-pin': return `You're about to Reset PIN for ${selectedCount} users.`;
      case 'assign-role': return `You're about to assign a new role to ${selectedCount} users.`;
      case 'disable': return `You're about to Disable ${selectedCount} users.`;
      case 'unlock': return `You're about to Unlock ${selectedCount} users.`;
      case 'assign-access': return `You're about to change access for ${selectedCount} users.`;
      default: return '';
    }
  };

  const handleConfirm = () => {
    console.log('Confirming bulk action:', action);
    onClose();
  };

  const selectedUsers = [
    { id: '1', name: 'Hanan S.', role: 'Cashier' },
    { id: '2', name: 'Amal R.', role: 'Waiter' },
    { id: '3', name: 'Rizwan K.', role: 'Supervisor' },
    { id: '4', name: 'Jiya P.', role: 'Manager' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal BulkConfirm */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-y-auto max-h-[calc(100dvh-2rem)]">
        {/* Modal/Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-dd-border gap-x-4 gap-y-2">
          <h2 className="text-xl text-dd-text font-semibold min-w-0">Confirm Bulk Action</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-6 max-h-[calc(100vh-300px)] overflow-y-auto">
          {/* Card/Summary */}
          <div className="bg-dd-warning/5 border border-dd-warning/20 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-dd-warning flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-dd-text font-medium mb-1">{getActionDescription()}</p>
                <p className="text-sm text-dd-muted">This action will affect the following users:</p>
              </div>
            </div>
          </div>

          {/* List/Selected */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Selected Users</h3>
            <div className="space-y-2">
              {selectedUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-dd-info/10 text-dd-info flex items-center justify-center text-xs font-medium">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm text-dd-text font-medium">{user.name}</p>
                      <p className="text-xs text-dd-muted">{user.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card/Options - Different for each action */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Options</h3>
            
            {action === 'reset-pin' && (
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-dd-text block mb-1">Force change on next login</span>
                    <span className="text-xs text-dd-muted">Users must set new PIN on first login</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={forceChange}
                    onChange={(e) => setForceChange(e.target.checked)}
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
              </div>
            )}

            {action === 'assign-role' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">New Role</label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  >
                    <option value="">Select role</option>
                    <option>Cashier</option>
                    <option>Waiter</option>
                    <option>Supervisor</option>
                    <option>Manager</option>
                    <option>Admin</option>
                  </select>
                </div>
              </div>
            )}

            {action === 'assign-access' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Outlets</label>
                  <select multiple className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24">
                    <option>Main Branch</option>
                    <option>Downtown Outlet</option>
                    <option>Mall Outlet</option>
                    <option>Dubai Marina</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Terminals</label>
                  <select multiple className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-20">
                    <option>Terminal T1</option>
                    <option>Terminal T2</option>
                    <option>Terminal T3</option>
                    <option>All Terminals</option>
                  </select>
                </div>
              </div>
            )}

            {action === 'disable' && (
              <div className="space-y-3">
                <div className="p-3 bg-dd-danger/5 rounded-lg mb-3">
                  <p className="text-sm text-dd-danger">
                    Disabled users will lose POS access immediately. You can re-enable them later.
                  </p>
                </div>
                <label className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-dd-text block mb-1">Keep audit trail access</span>
                    <span className="text-xs text-dd-muted">User activity will remain in reports</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={keepAuditAccess}
                    onChange={(e) => setKeepAuditAccess(e.target.checked)}
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
              </div>
            )}

            {action === 'unlock' && (
              <div className="p-3 bg-dd-info/5 rounded-lg">
                <p className="text-sm text-dd-info">
                  Users will be able to login immediately after unlocking. Failed attempt counter will be reset.
                </p>
              </div>
            )}
          </div>

          {/* Card/Approval */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Manager Approval</h3>
            <div>
              <label className="block text-sm text-dd-muted mb-2">Enter Manager PIN</label>
              <input
                type="password"
                value={managerPin}
                onChange={(e) => setManagerPin(e.target.value)}
                placeholder="Enter 4-6 digit PIN"
                maxLength={6}
                className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              />
            </div>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!managerPin}
            className={`whitespace-nowrap px-6 py-2 rounded-xl font-medium transition-colors ${
              action === 'disable'
                ? 'bg-dd-danger text-white hover:bg-dd-danger/90'
                : 'bg-dd-saffron text-dd-navy hover:bg-[#e6940a]'
            } ${!managerPin ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
