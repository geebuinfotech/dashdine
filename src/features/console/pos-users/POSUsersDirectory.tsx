import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  Upload,
  Download,
  Search,
  Eye,
  Edit,
  Shield
} from 'lucide-react';
import CreatePOSUserModal from './CreatePOSUserModal';
import POSUserProfileDrawer from './POSUserProfileDrawer';
import ImportPOSUsersModal from './ImportPOSUsersModal';
import BulkPOSUserConfirmModal from './BulkPOSUserConfirmModal';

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

interface POSUsersDirectoryProps {
  onBack: () => void;
}

export default function POSUsersDirectory({ onBack }: POSUsersDirectoryProps) {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showBulkConfirm, setShowBulkConfirm] = useState(false);
  const [selectedUser, setSelectedUser] = useState<POSUser | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const users: POSUser[] = [
    {
      id: '1',
      name: 'Hanan S.',
      username: 'hanan.s',
      linkedEmployee: 'Hanan Shaheed',
      role: 'Cashier',
      outlets: ['Main Branch'],
      terminals: ['T1', 'T2'],
      loginMethod: 'PIN',
      status: 'locked',
      mobile: '+971 50 123 4567'
    },
    {
      id: '2',
      name: 'Amal R.',
      username: 'amal.r',
      linkedEmployee: 'Amal Rashid',
      role: 'Waiter',
      outlets: ['Main Branch', 'Mall Outlet'],
      terminals: ['All'],
      loginMethod: 'QR Badge',
      status: 'active',
      mobile: '+971 50 234 5678'
    },
    {
      id: '3',
      name: 'Rizwan K.',
      username: 'rizwan.k',
      role: 'Supervisor',
      outlets: ['All'],
      terminals: ['All'],
      loginMethod: 'PIN + Bio',
      status: 'active'
    },
    {
      id: '4',
      name: 'Jiya P.',
      username: 'jiya.p',
      linkedEmployee: 'Jiya Patel',
      role: 'Manager',
      outlets: ['All'],
      terminals: ['All'],
      loginMethod: 'PIN',
      status: 'active',
      mobile: '+971 50 456 7890'
    },
    {
      id: '5',
      name: 'Admin User',
      username: 'admin',
      role: 'Admin',
      outlets: ['All'],
      terminals: ['All'],
      loginMethod: 'PIN',
      status: 'active'
    }
  ];

  const handleSelectUser = (id: string) => {
    setSelectedUsers(prev =>
      prev.includes(id) ? prev.filter(userId => userId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === users.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(users.map(user => user.id));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-dd-success/10 text-dd-success';
      case 'disabled': return 'bg-gray-100 text-gray-600';
      case 'locked': return 'bg-dd-danger/10 text-dd-danger';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getRoleColor = (role: string) => {
    const colors: { [key: string]: string } = {
      'Admin': 'bg-dd-danger/10 text-dd-danger',
      'Manager': 'bg-dd-saffron/10 text-dd-saffron',
      'Supervisor': 'bg-dd-warning/10 text-dd-warning',
      'Cashier': 'bg-dd-info/10 text-dd-info',
      'Waiter': 'bg-dd-teal/10 text-dd-teal'
    };
    return colors[role] || 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Header/TopBar - Sticky */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Breadcrumbs/ */}
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-dd-muted max-sm:hidden">ServePOS</span>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-muted max-sm:hidden">Console</span>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-muted max-sm:hidden">People & Access</span>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">POS Users</span>
            </div>
          </div>

          {/* Selector/Outlet + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Outlet */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>All Outlets</option>
              <option>Main Branch</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
              <option>Dubai Marina</option>
            </select>

            {/* Actions/ */}
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Create POS User
            </button>
            <button
              onClick={() => setShowImportModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Import
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Export
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/Filters */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/Search */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Name / Username / Mobile / Code"
                  className="w-full pl-10 pr-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>

            {/* Card/Status */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Status</h3>
              <div className="flex flex-wrap gap-2">
                <button className="px-3 py-1.5 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium hover:bg-dd-success/20 transition-colors whitespace-nowrap">
                  Active
                </button>
                <button className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium hover:bg-gray-200 transition-colors whitespace-nowrap">
                  Disabled
                </button>
                <button className="px-3 py-1.5 bg-dd-danger/10 text-dd-danger rounded-full text-xs font-medium hover:bg-dd-danger/20 transition-colors whitespace-nowrap">
                  Locked
                </button>
              </div>
            </div>

            {/* Card/Roles */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Role</h3>
              <div className="space-y-2">
                {['Cashier', 'Waiter', 'Supervisor', 'Manager', 'Admin'].map((role) => (
                  <label key={role} className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">{role}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Card/Access */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Access Filters</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Outlet Access</label>
                  <select multiple className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-20">
                    <option>Main Branch</option>
                    <option>Downtown Outlet</option>
                    <option>Mall Outlet</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Terminal Access</label>
                  <select multiple className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-20">
                    <option>Terminal T1</option>
                    <option>Terminal T2</option>
                    <option>Terminal T3</option>
                    <option>All Terminals</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Service Modes</label>
                  <select multiple className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-16">
                    <option>Dine-In</option>
                    <option>Takeaway</option>
                    <option>Delivery</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Card/LoginMethod */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Login Method</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                  <span className="text-sm text-dd-text">PIN</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                  <span className="text-sm text-dd-text">QR Badge</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                  <span className="text-sm text-dd-text">Biometric</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        {/* Center/UsersList */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Card/ListHeader */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <div className="flex items-center justify-between mb-3 max-2xl:flex-wrap gap-x-4 gap-y-2">
              <div className="flex items-center gap-3">
                <h2 className="text-lg text-dd-text font-semibold">POS Users</h2>
                <span className="text-sm text-dd-muted">42 users</span>
              </div>
              <div className="flex items-center gap-3 max-2xl:flex-wrap">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="name">Sort by Name</option>
                  <option value="recent">Recent</option>
                  <option value="role">Role</option>
                  <option value="status">Status</option>
                </select>
                <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Bulk Actions
                </button>
              </div>
            </div>

            {/* Row/BulkBar */}
            {selectedUsers.length > 0 && (
              <div className="flex items-center gap-3 p-3 bg-dd-info/5 border border-dd-info/20 rounded-xl mb-3 max-2xl:flex-wrap">
                <span className="text-sm text-dd-text font-medium">
                  {selectedUsers.length} selected
                </span>
                <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-xs text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Assign Role
                </button>
                <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-xs text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Assign Outlets/Terminals
                </button>
                <button
                  onClick={() => setShowBulkConfirm(true)}
                  className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-xs text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Reset PIN
                </button>
                <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-xs text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Unlock
                </button>
                <button className="px-3 py-1.5 bg-white border border-dd-border rounded-lg text-xs text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Disable
                </button>
                <button
                  onClick={() => setSelectedUsers([])}
                  className="ml-auto px-3 py-1.5 text-xs text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          {/* Card/UsersTable */}
          <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px]">
                <thead>
                  <tr className="border-b border-dd-border bg-gray-50">
                    <th className="px-4 py-3 text-left">
                      <input
                        type="checkbox"
                        checked={selectedUsers.length === users.length}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">User</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Username</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Linked Employee</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Role</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Outlets</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Terminals</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Login Method</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Status</th>
                    <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-dd-border last:border-0 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedUsers.includes(user.id)}
                          onChange={() => handleSelectUser(user.id)}
                          className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-dd-info/10 text-dd-info flex items-center justify-center font-medium text-sm">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="text-sm text-dd-text font-medium">{user.name}</div>
                            {user.mobile && (
                              <div className="text-xs text-dd-muted">{user.mobile}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-dd-text font-mono">{user.username}</span>
                      </td>
                      <td className="px-4 py-3">
                        {user.linkedEmployee ? (
                          <span className="px-2 py-1 bg-dd-teal/10 text-dd-teal rounded-full text-xs font-medium whitespace-nowrap">
                            {user.linkedEmployee}
                          </span>
                        ) : (
                          <span className="text-xs text-dd-muted">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`whitespace-nowrap px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {user.outlets.slice(0, 2).map((outlet, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs whitespace-nowrap">
                              {outlet}
                            </span>
                          ))}
                          {user.outlets.length > 2 && (
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs whitespace-nowrap">
                              +{user.outlets.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {user.terminals.slice(0, 2).map((terminal, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs whitespace-nowrap">
                              {terminal}
                            </span>
                          ))}
                          {user.terminals.length > 2 && (
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs whitespace-nowrap">
                              +{user.terminals.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                          {user.loginMethod}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`whitespace-nowrap px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(user.status)}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="p-1.5 hover:bg-dd-info/10 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4 text-dd-info" />
                          </button>
                          <button className="p-1.5 hover:bg-dd-saffron/10 rounded-lg transition-colors">
                            <Edit className="w-4 h-4 text-dd-saffron" />
                          </button>
                          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                            <MoreVertical className="w-4 h-4 text-dd-muted" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RightPanel/QuickStats */}
        <aside className="w-full xl:w-80 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/Stats */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Security Snapshot</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-dd-success/5 rounded-lg">
                  <span className="text-sm text-dd-muted">Active</span>
                  <span className="text-lg text-dd-success font-semibold">38</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-dd-danger/5 rounded-lg">
                  <span className="text-sm text-dd-muted">Locked</span>
                  <span className="text-lg text-dd-danger font-semibold">1</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-dd-muted">Disabled</span>
                  <span className="text-lg text-gray-600 font-semibold">3</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-dd-info/5 rounded-lg">
                  <span className="text-sm text-dd-muted">PIN Users</span>
                  <span className="text-lg text-dd-info font-semibold">32</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-dd-teal/5 rounded-lg">
                  <span className="text-sm text-dd-muted">QR Users</span>
                  <span className="text-lg text-dd-teal font-semibold">10</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showCreateModal && (
        <CreatePOSUserModal onClose={() => setShowCreateModal(false)} />
      )}
      {showImportModal && (
        <ImportPOSUsersModal onClose={() => setShowImportModal(false)} />
      )}
      {showBulkConfirm && (
        <BulkPOSUserConfirmModal
          action="reset-pin"
          selectedCount={selectedUsers.length}
          onClose={() => setShowBulkConfirm(false)}
        />
      )}
      {selectedUser && (
        <POSUserProfileDrawer
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}
