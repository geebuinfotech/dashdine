import { X, Search } from 'lucide-react';
import { useState } from 'react';

interface AssignApproversModalProps {
  onClose: () => void;
}

export default function AssignApproversModal({ onClose }: AssignApproversModalProps) {
  const [scope, setScope] = useState<'global' | 'specific'>('global');

  const users = [
    { id: '1', name: 'John Manager', role: 'Manager', avatar: 'JM', selected: true },
    { id: '2', name: 'Sarah Supervisor', role: 'Supervisor', avatar: 'SS', selected: true },
    { id: '3', name: 'Mike Admin', role: 'Admin', avatar: 'MA', selected: false },
    { id: '4', name: 'Lisa Manager', role: 'Manager', avatar: 'LM', selected: false },
    { id: '5', name: 'Tom Supervisor', role: 'Supervisor', avatar: 'TS', selected: false },
    { id: '6', name: 'Emma Admin', role: 'Admin', avatar: 'EA', selected: true }
  ];

  const outlets = [
    { id: '1', name: 'Dubai Marina', selected: true },
    { id: '2', name: 'Downtown Outlet', selected: true },
    { id: '3', name: 'Mall Outlet', selected: false }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal AssignApprovers */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-start justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-xl text-dd-text font-semibold mb-1">Assign Approvers</h2>
              <p className="text-sm text-dd-muted">
                Choose who can approve and for which outlets.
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
        <div className="flex-1 overflow-y-auto xl:overflow-hidden flex flex-col xl:flex-row">
          {/* Panel/Left RolesUsers */}
          <div className="flex-none xl:flex-1 p-4 sm:p-6 xl:overflow-y-auto border-r border-dd-border min-w-0">
            {/* Card/RoleFilter */}
            <div className="bg-white rounded-xl border border-dd-border p-4 mb-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Filter by Role</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>All Roles</option>
                    <option>Supervisor</option>
                    <option>Manager</option>
                    <option>Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Search Users</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                    <input
                      type="text"
                      placeholder="Search..."
                      className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Card/UsersList */}
            <div className="bg-white rounded-xl border border-dd-border overflow-hidden">
              <div className="p-4 border-b border-dd-border">
                <h3 className="text-dd-text font-medium">Users ({users.length})</h3>
              </div>
              <div className="divide-y divide-dd-border">
                {users.map((user) => (
                  <label
                    key={user.id}
                    className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      defaultChecked={user.selected}
                      className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                    />
                    <div className="w-10 h-10 rounded-full bg-dd-info/10 flex items-center justify-center text-dd-info font-semibold text-sm">
                      {user.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-dd-text font-medium">{user.name}</div>
                      <div className="text-xs text-dd-muted">{user.role}</div>
                    </div>
                    <span className={`whitespace-nowrap px-2 py-1 rounded-full text-xs font-medium ${
                      user.role === 'Manager'
                        ? 'bg-dd-saffron/10 text-dd-saffron'
                        : user.role === 'Supervisor'
                        ? 'bg-dd-info/10 text-dd-info'
                        : 'bg-dd-success/10 text-dd-success'
                    }`}>
                      {user.role}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Panel/Right OutletScope */}
          <div className="w-full xl:w-96 p-4 sm:p-6 overflow-y-auto bg-gray-50 flex-shrink-0">
            {/* Card/Scope */}
            <div className="bg-white rounded-xl border border-dd-border p-4 mb-4">
              <h3 className="text-dd-text font-medium mb-3">Scope</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
                  <input
                    type="radio"
                    name="scope"
                    checked={scope === 'global'}
                    onChange={() => setScope('global')}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">Global (All Outlets)</div>
                    <div className="text-xs text-dd-muted">Can approve at any outlet</div>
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
                    <div className="text-xs text-dd-muted">Select outlets below</div>
                  </div>
                </label>
              </div>

              {/* Group/Outlets (conditional) */}
              {scope === 'specific' && (
                <div className="mt-4">
                  <h4 className="text-sm text-dd-muted mb-2">Select Outlets</h4>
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

            {/* Card/Rules */}
            <div className="bg-white rounded-xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Rules</h3>
              <div className="space-y-2">
                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <span className="text-sm text-dd-text font-medium block">Can approve remote</span>
                    <span className="text-xs text-dd-muted">Via mobile app (future)</span>
                  </div>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <span className="text-sm text-dd-text font-medium block">Require PIN on approval</span>
                    <span className="text-xs text-dd-muted">Extra security layer</span>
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
                    <span className="text-sm text-dd-text font-medium block">Allow offline approval</span>
                    <span className="text-xs text-dd-muted">When device is offline</span>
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
          <button
            onClick={onClose}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Save Assignments
          </button>
        </div>
      </div>
    </div>
  );
}
