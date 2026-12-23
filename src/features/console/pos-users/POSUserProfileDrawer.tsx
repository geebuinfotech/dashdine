import { useState } from 'react';
import { X, ExternalLink } from 'lucide-react';

interface POSUser {
  id: string;
  name: string;
  username: string;
  linkedEmployee?: string;
  role: string;
  outlets: string[];
  terminals: string[];
  loginMethod: string;
  status: 'active' | 'disabled' | 'locked';
  mobile?: string;
}

interface POSUserProfileDrawerProps {
  user: POSUser;
  onClose: () => void;
}

export default function POSUserProfileDrawer({ user, onClose }: POSUserProfileDrawerProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'access' | 'permissions' | 'security' | 'activity'>('profile');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-dd-success/10 text-dd-success';
      case 'disabled': return 'bg-gray-100 text-gray-600';
      case 'locked': return 'bg-dd-danger/10 text-dd-danger';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const loginHistory = [
    { date: '28-Dec-2024 14:35', terminal: 'Terminal T1', result: 'Success' },
    { date: '28-Dec-2024 08:15', terminal: 'Terminal T1', result: 'Success' },
    { date: '27-Dec-2024 18:45', terminal: 'Terminal T2', result: 'Failed' },
    { date: '27-Dec-2024 18:44', terminal: 'Terminal T2', result: 'Failed' }
  ];

  const posActions = [
    { date: '28-Dec-2024 14:35', action: 'Discount Applied', amount: 'AED 45', approvedBy: 'Manager' },
    { date: '28-Dec-2024 12:20', action: 'Order Void', amount: 'Order #TA-28-015', approvedBy: 'Supervisor' },
    { date: '27-Dec-2024 19:45', action: 'Refund', amount: 'AED 125', approvedBy: 'Manager' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right UserProfile */}
      <div className="relative bg-white h-full w-full max-w-xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-dd-info/10 text-dd-info flex items-center justify-center font-medium text-xl flex-shrink-0">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-1 gap-x-4 gap-y-2">
                <h2 className="text-lg text-dd-text font-semibold min-w-0">{user.name}</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-dd-muted" />
                </button>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(user.status)}`}>
                  {user.status}
                </span>
              </div>
              <p className="text-sm text-dd-muted">{user.role} • {user.terminals.join(', ')}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Edit
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Reset PIN
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Unlock
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-danger hover:bg-dd-danger/5 transition-colors whitespace-nowrap">
              Disable
            </button>
          </div>

          {/* Drawer/Tabs */}
          <div className="flex items-center gap-1 border-b border-dd-border -mb-px overflow-x-auto">
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-3 py-2 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                activeTab === 'profile'
                  ? 'text-dd-saffron border-dd-saffron'
                  : 'text-dd-muted border-transparent hover:text-dd-text'
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveTab('access')}
              className={`px-3 py-2 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                activeTab === 'access'
                  ? 'text-dd-saffron border-dd-saffron'
                  : 'text-dd-muted border-transparent hover:text-dd-text'
              }`}
            >
              Access
            </button>
            <button
              onClick={() => setActiveTab('permissions')}
              className={`px-3 py-2 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                activeTab === 'permissions'
                  ? 'text-dd-saffron border-dd-saffron'
                  : 'text-dd-muted border-transparent hover:text-dd-text'
              }`}
            >
              Permissions
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`px-3 py-2 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                activeTab === 'security'
                  ? 'text-dd-saffron border-dd-saffron'
                  : 'text-dd-muted border-transparent hover:text-dd-text'
              }`}
            >
              Security
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`px-3 py-2 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                activeTab === 'activity'
                  ? 'text-dd-saffron border-dd-saffron'
                  : 'text-dd-muted border-transparent hover:text-dd-text'
              }`}
            >
              Activity
            </button>
          </div>
        </div>

        {/* Drawer/Body */}
        <div className="p-4 sm:p-6 space-y-4 flex-1 overflow-y-auto">
          {/* Tab/Profile */}
          {activeTab === 'profile' && (
            <div>
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Profile Details</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Display Name</span>
                    <span className="text-sm text-dd-text">{user.name}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Username</span>
                    <span className="text-sm text-dd-text font-mono">{user.username}</span>
                  </div>
                  {user.mobile && (
                    <div className="flex items-center justify-between py-2 border-b border-dd-border">
                      <span className="text-sm text-dd-muted">Mobile</span>
                      <span className="text-sm text-dd-text">{user.mobile}</span>
                    </div>
                  )}
                  {user.linkedEmployee && (
                    <div className="flex items-center justify-between py-2 border-b border-dd-border">
                      <span className="text-sm text-dd-muted">Linked Employee</span>
                      <span className="px-2 py-1 bg-dd-teal/10 text-dd-teal rounded-full text-xs font-medium whitespace-nowrap">
                        {user.linkedEmployee}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-dd-muted">Created On</span>
                    <span className="text-sm text-dd-text">15-Jan-2024</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab/Access */}
          {activeTab === 'access' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Access Details</h3>
                <div className="space-y-3">
                  <div className="py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted block mb-2">Outlets</span>
                    <div className="flex flex-wrap gap-2">
                      {user.outlets.map((outlet, idx) => (
                        <span key={idx} className="px-2 py-1 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                          {outlet}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted block mb-2">Terminals</span>
                    <div className="flex flex-wrap gap-2">
                      {user.terminals.map((terminal, idx) => (
                        <span key={idx} className="px-2 py-1 bg-dd-teal/10 text-dd-teal rounded-full text-xs font-medium whitespace-nowrap">
                          {terminal}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="py-2">
                    <span className="text-sm text-dd-muted block mb-2">Service Modes</span>
                    <div className="flex flex-wrap gap-2">
                      {['Dine-In', 'Takeaway', 'Delivery'].map((mode, idx) => (
                        <span key={idx} className="px-2 py-1 bg-dd-saffron/10 text-dd-saffron rounded-full text-xs font-medium whitespace-nowrap">
                          {mode}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Restrictions</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Time Restrictions</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <div className="flex items-center justify-between py-2 border-t border-dd-border">
                    <span className="text-sm text-dd-muted">Allowed Hours</span>
                    <span className="text-sm text-dd-text">08:00 - 20:00</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Allowed Days</span>
                    <span className="text-sm text-dd-text">Mon - Sat</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab/Permissions */}
          {activeTab === 'permissions' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Role Permissions</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-muted">Role</span>
                    <span className="text-sm text-dd-text font-medium">{user.role}</span>
                  </div>
                  <button className="flex items-center gap-2 text-sm text-dd-info hover:underline">
                    <ExternalLink className="w-4 h-4" />
                    Open Roles & Permissions
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Overrides</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Max Discount %</label>
                    <input
                      type="number"
                      defaultValue="10"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <label className="flex items-center justify-between pt-2 border-t border-dd-border">
                    <span className="text-sm text-dd-text">Allow price override</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Allow void after KOT</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Allow refunds</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Require manager for high risk</span>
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
            </div>
          )}

          {/* Tab/Security */}
          {activeTab === 'security' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Login Methods</h3>
                <div className="space-y-3">
                  <div className="py-2 border-b border-dd-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-dd-muted">PIN Status</span>
                      <span className="px-2 py-0.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                        Enabled
                      </span>
                    </div>
                    <button className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                      Reset PIN
                    </button>
                  </div>
                  <label className="flex items-center justify-between py-2 border-b border-dd-border">
                    <span className="text-sm text-dd-text">Force PIN change on next login</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <div className="py-2 border-b border-dd-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-dd-muted">QR Badge Status</span>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium whitespace-nowrap">
                        Not Set
                      </span>
                    </div>
                    <button className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                      Generate QR Badge
                    </button>
                  </div>
                  <div className="py-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-dd-muted">Biometric Status</span>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium whitespace-nowrap">
                        Not Paired
                      </span>
                    </div>
                    <button className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                      Pair Device
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Lockout Policy</h3>
                <div className="p-3 bg-dd-info/5 rounded-lg mb-2">
                  <p className="text-sm text-dd-text">Locked after 5 failed attempts</p>
                </div>
                <button className="text-sm text-dd-info hover:underline">
                  View attempts
                </button>
              </div>
            </div>
          )}

          {/* Tab/Activity */}
          {activeTab === 'activity' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">Login History</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-dd-border">
                        <th className="text-left py-2 text-xs text-dd-muted font-medium">Date</th>
                        <th className="text-left py-2 text-xs text-dd-muted font-medium">Terminal</th>
                        <th className="text-left py-2 text-xs text-dd-muted font-medium">Result</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loginHistory.map((login, idx) => (
                        <tr key={idx} className="border-b border-dd-border last:border-0">
                          <td className="py-2 text-xs text-dd-muted">{login.date}</td>
                          <td className="py-2 text-xs text-dd-text">{login.terminal}</td>
                          <td className="py-2">
                            <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                              login.result === 'Success' 
                                ? 'bg-dd-success/10 text-dd-success' 
                                : 'bg-dd-danger/10 text-dd-danger'
                            }`}>
                              {login.result}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-dd-border p-4">
                <h3 className="text-dd-text font-medium mb-4">POS Actions</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm min-w-[560px]">
                    <thead>
                      <tr className="border-b border-dd-border">
                        <th className="text-left py-2 text-xs text-dd-muted font-medium">Date</th>
                        <th className="text-left py-2 text-xs text-dd-muted font-medium">Action</th>
                        <th className="text-left py-2 text-xs text-dd-muted font-medium">Amount</th>
                        <th className="text-left py-2 text-xs text-dd-muted font-medium">Approved By</th>
                      </tr>
                    </thead>
                    <tbody>
                      {posActions.map((action, idx) => (
                        <tr key={idx} className="border-b border-dd-border last:border-0">
                          <td className="py-2 text-xs text-dd-muted">{action.date}</td>
                          <td className="py-2 text-xs text-dd-text">{action.action}</td>
                          <td className="py-2 text-xs text-dd-text">{action.amount}</td>
                          <td className="py-2 text-xs text-dd-muted">{action.approvedBy}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end flex-shrink-0">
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
