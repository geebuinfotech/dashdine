import { useState } from 'react';
import { X } from 'lucide-react';

interface AddRoleModalProps {
  onClose: () => void;
}

export default function AddRoleModal({ onClose }: AddRoleModalProps) {
  const [roleName, setRoleName] = useState('');
  const [description, setDescription] = useState('');
  const [baseTemplate, setBaseTemplate] = useState('');
  const [roleScope, setRoleScope] = useState('all-outlets');
  const [canAccessPOS, setCanAccessPOS] = useState(true);
  const [canAccessConsole, setCanAccessConsole] = useState(false);
  const [requiresPIN, setRequiresPIN] = useState(true);

  const handleCreate = () => {
    console.log('Creating role:', {
      roleName,
      description,
      baseTemplate,
      roleScope,
      canAccessPOS,
      canAccessConsole,
      requiresPIN
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AddRole */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-y-auto max-h-[calc(100dvh-2rem)]">
        {/* Modal/Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-dd-border gap-x-4 gap-y-2">
          <h2 className="text-xl text-dd-text font-semibold min-w-0">Add New Role</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Modal/Body */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[calc(100vh-300px)] overflow-y-auto">
          <div>
            <label className="block text-sm text-dd-muted mb-2">Role Name</label>
            <input
              type="text"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              placeholder="e.g., Senior Waiter"
              className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            />
          </div>

          <div>
            <label className="block text-sm text-dd-muted mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the role's responsibilities..."
              rows={3}
              className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
            />
          </div>

          <div>
            <label className="block text-sm text-dd-muted mb-2">Base Template</label>
            <select
              value={baseTemplate}
              onChange={(e) => setBaseTemplate(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
            >
              <option value="">Start from blank</option>
              <option value="waiter">Waiter Template</option>
              <option value="cashier">Cashier Template</option>
              <option value="manager">Manager Template</option>
              <option value="admin">Admin Template</option>
            </select>
            <p className="text-xs text-dd-muted mt-1">
              Templates provide pre-configured permissions you can customize
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-dd-muted mb-2">Role Scope</label>
              <select
                value={roleScope}
                onChange={(e) => setRoleScope(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
              >
                <option value="all-outlets">All outlets</option>
                <option value="selected-outlets">Selected outlets</option>
              </select>
            </div>
            {roleScope === 'selected-outlets' && (
              <div>
                <label className="block text-sm text-dd-muted mb-2">Select Outlets</label>
                <select multiple className="w-full px-4 py-3 bg-white border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24">
                  <option>Main Branch</option>
                  <option>Downtown Outlet</option>
                  <option>Mall Outlet</option>
                  <option>Dubai Marina</option>
                </select>
              </div>
            )}
          </div>

          <div className="bg-gray-50 rounded-xl p-4 border border-dd-border">
            <h3 className="text-dd-text font-medium mb-3">Quick Access</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-dd-text font-medium block mb-1">Can access POS</span>
                  <span className="text-xs text-dd-muted">Allow this role to use POS terminals</span>
                </div>
                <input
                  type="checkbox"
                  checked={canAccessPOS}
                  onChange={(e) => setCanAccessPOS(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-dd-text font-medium block mb-1">Can access Console</span>
                  <span className="text-xs text-dd-muted">Allow this role to access Console settings</span>
                </div>
                <input
                  type="checkbox"
                  checked={canAccessConsole}
                  onChange={(e) => setCanAccessConsole(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-dd-text font-medium block mb-1">Requires PIN login</span>
                  <span className="text-xs text-dd-muted">User must enter PIN to access system</span>
                </div>
                <input
                  type="checkbox"
                  checked={requiresPIN}
                  onChange={(e) => setRequiresPIN(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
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
            onClick={handleCreate}
            disabled={!roleName}
            className={`whitespace-nowrap px-6 py-2 rounded-xl font-medium transition-colors ${
              roleName
                ? 'bg-dd-saffron text-dd-navy hover:bg-[#e6940a]'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Create Role
          </button>
        </div>
      </div>
    </div>
  );
}
