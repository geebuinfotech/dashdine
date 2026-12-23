import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  Copy,
  Trash2,
  ChevronDown,
  ChevronUp,
  Shield
} from 'lucide-react';
import AddRoleModal from './AddRoleModal';
import PublishRolesPermissionsModal from './PublishRolesPermissionsModal';
import PermissionPreviewDrawer from './PermissionPreviewDrawer';

interface Role {
  id: string;
  name: string;
  userCount: number;
  scope: string;
  isDefault?: boolean;
  isActive: boolean;
}

interface PermissionGroup {
  id: string;
  title: string;
  enabled: boolean;
  permissions: Permission[];
  expanded: boolean;
}

interface Permission {
  key: string;
  name: string;
  hint?: string;
  requiresApproval?: boolean;
  threshold?: number;
}

interface RolesPermissionsBuilderProps {
  onBack: () => void;
}

export default function RolesPermissionsBuilder({ onBack }: RolesPermissionsBuilderProps) {
  const [selectedRole, setSelectedRole] = useState<string>('cashier');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showPreviewDrawer, setShowPreviewDrawer] = useState(false);

  const roles: Role[] = [
    { id: 'cashier', name: 'Cashier', userCount: 12, scope: 'POS only', isDefault: true, isActive: true },
    { id: 'waiter', name: 'Waiter', userCount: 18, scope: 'POS only', isDefault: true, isActive: true },
    { id: 'supervisor', name: 'Supervisor', userCount: 5, scope: 'POS + Console', isDefault: true, isActive: true },
    { id: 'manager', name: 'Manager', userCount: 3, scope: 'Full access', isDefault: true, isActive: true },
    { id: 'admin', name: 'Admin', userCount: 2, scope: 'Full access', isDefault: true, isActive: true }
  ];

  const [permissionGroups, setPermissionGroups] = useState<PermissionGroup[]>([
    {
      id: 'pos-access',
      title: 'POS Access',
      enabled: true,
      expanded: true,
      permissions: [
        { key: 'open-pos', name: 'Open POS' },
        { key: 'live-orders', name: 'View Live Orders' },
        { key: 'table-map', name: 'Access Table Map' },
        { key: 'create-dinein', name: 'Create Dine-In Order' },
        { key: 'create-takeaway', name: 'Create Takeaway Order' },
        { key: 'create-delivery', name: 'Create Delivery Order' },
        { key: 'create-online', name: 'Create Online Order' }
      ]
    },
    {
      id: 'order-editing',
      title: 'Order Editing',
      enabled: true,
      expanded: false,
      permissions: [
        { key: 'modify-order', name: 'Modify Order Items' },
        { key: 'void-item', name: 'Void Order Items', requiresApproval: true },
        { key: 'void-order', name: 'Void Entire Order', requiresApproval: true },
        { key: 'cancel-kot', name: 'Cancel KOT', requiresApproval: true }
      ]
    },
    {
      id: 'discounts-promos',
      title: 'Discounts & Promos',
      enabled: true,
      expanded: false,
      permissions: [
        { key: 'apply-discount', name: 'Apply Discount', threshold: 10 },
        { key: 'apply-promo', name: 'Apply Promo Code' },
        { key: 'loyalty-points', name: 'Redeem Loyalty Points' }
      ]
    },
    {
      id: 'payments',
      title: 'Payments',
      enabled: true,
      expanded: false,
      permissions: [
        { key: 'accept-cash', name: 'Accept Cash Payment' },
        { key: 'accept-card', name: 'Accept Card Payment' },
        { key: 'split-payment', name: 'Split Payment' },
        { key: 'custom-tip', name: 'Accept Custom Tip' }
      ]
    },
    {
      id: 'cash-handling',
      title: 'Cash Handling',
      enabled: true,
      expanded: false,
      permissions: [
        { key: 'cash-drop', name: 'Perform Cash Drop', requiresApproval: true },
        { key: 'open-drawer', name: 'Open Cash Drawer' },
        { key: 'view-cash-summary', name: 'View Cash Summary' },
        { key: 'close-shift', name: 'Close Shift', requiresApproval: true }
      ]
    },
    {
      id: 'customers',
      title: 'Customers',
      enabled: false,
      expanded: false,
      permissions: [
        { key: 'view-customers', name: 'View Customer List' },
        { key: 'create-customer', name: 'Create New Customer' },
        { key: 'edit-customer', name: 'Edit Customer Details' }
      ]
    },
    {
      id: 'reports',
      title: 'Reports',
      enabled: false,
      expanded: false,
      permissions: [
        { key: 'view-sales', name: 'View Sales Reports' },
        { key: 'view-items', name: 'View Item Reports' },
        { key: 'export-reports', name: 'Export Reports' }
      ]
    },
    {
      id: 'console-setup',
      title: 'Console Setup',
      enabled: false,
      expanded: false,
      permissions: [
        { key: 'manage-menu', name: 'Manage Menu Items' },
        { key: 'manage-floors', name: 'Manage Floors & Tables' },
        { key: 'manage-users', name: 'Manage Users & Roles' },
        { key: 'manage-settings', name: 'System Settings' }
      ]
    }
  ]);

  const toggleGroup = (groupId: string) => {
    setPermissionGroups(groups =>
      groups.map(g =>
        g.id === groupId ? { ...g, expanded: !g.expanded } : g
      )
    );
  };

  const toggleGroupEnabled = (groupId: string) => {
    setPermissionGroups(groups =>
      groups.map(g =>
        g.id === groupId ? { ...g, enabled: !g.enabled } : g
      )
    );
  };

  const affectedUsers = [
    { id: '1', name: 'Hanan S.' },
    { id: '2', name: 'Amal R.' },
    { id: '3', name: 'Sarah K.' }
  ];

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
              <span className="text-dd-text font-medium truncate">Roles & Permissions</span>
            </div>
          </div>

          {/* Selector/Scope + Status/Chip + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Scope */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>All outlets</option>
              <option>Specific outlet</option>
            </select>

            {/* Status/Chip */}
            <div className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium">
              Draft
            </div>

            {/* Actions/ */}
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Role
            </button>
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              Duplicate
            </button>
            <button
              onClick={() => setShowPublishModal(true)}
              className="px-4 py-2 bg-dd-saffron text-dd-navy rounded-xl text-sm hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
            >
              Publish Changes
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>
      </header>

      {/* Body/Content */}
      <main className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* LeftPanel/RolesList */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4">
            {/* Card/Roles */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Roles</h3>
              
              {/* List/RoleItems */}
              <div className="space-y-3">
                {roles.map((role) => (
                  <div
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedRole === role.id
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:border-dd-saffron/30'
                    }`}
                  >
                    {/* Row/Top */}
                    <div className="flex items-center justify-between mb-2 max-sm:flex-wrap gap-y-2">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Shield className="w-4 h-4 text-dd-muted" />
                        <span className="text-sm text-dd-text font-medium">{role.name}</span>
                        {role.isDefault && (
                          <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                            Default
                          </span>
                        )}
                      </div>
                      <input
                        type="checkbox"
                        checked={role.isActive}
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </div>
                    
                    {/* Row/Meta */}
                    <div className="flex items-center justify-between ml-6">
                      <span className="text-xs text-dd-muted">{role.userCount} users</span>
                      <span className="px-2 py-0.5 bg-dd-muted/10 text-dd-muted rounded-full text-xs whitespace-nowrap">
                        {role.scope}
                      </span>
                    </div>

                    {/* Row/Actions */}
                    {!role.isDefault && (
                      <div className="flex items-center gap-2 mt-2 ml-6 max-2xl:flex-wrap">
                        <button className="p-1 hover:bg-dd-info/10 rounded transition-colors">
                          <Copy className="w-3 h-3 text-dd-info" />
                        </button>
                        <button className="p-1 hover:bg-dd-danger/10 rounded transition-colors">
                          <Trash2 className="w-3 h-3 text-dd-danger" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Divider/Line */}
              <div className="border-t border-dd-border my-4" />

              {/* Hint */}
              <p className="text-xs text-dd-muted">
                Select a role to edit permissions.
              </p>
            </div>
          </div>
        </aside>

        {/* Center/PermissionEditor */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Card/RoleBasics */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Role Basics</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Role Name</label>
                <input
                  type="text"
                  defaultValue="Cashier"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Description</label>
                <textarea
                  defaultValue="Handles order taking and payment processing at the counter."
                  rows={3}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Role Scope</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>All outlets</option>
                    <option>Selected outlets</option>
                  </select>
                </div>
              </div>
              <div className="pt-3 border-t border-dd-border space-y-2">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Can access POS</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Can access Console</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Requires PIN login</span>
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

          {/* Card/PermissionGroups */}
          <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
            {/* Accordion/Groups */}
            <div>
              {permissionGroups.map((group) => (
                <div key={group.id} className="border-b border-dd-border last:border-0">
                  {/* GroupHeader/ */}
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors max-sm:flex-wrap gap-y-2">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <button
                        onClick={() => toggleGroup(group.id)}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                      >
                        {group.expanded ? (
                          <ChevronUp className="w-4 h-4 text-dd-muted" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-dd-muted" />
                        )}
                      </button>
                      <h4 className="text-sm text-dd-text font-medium">{group.title}</h4>
                    </div>
                    <input
                      type="checkbox"
                      checked={group.enabled}
                      onChange={() => toggleGroupEnabled(group.id)}
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </div>

                  {/* GroupBody/ */}
                  {group.expanded && (
                    <div className="px-4 pb-4 space-y-2">
                      {group.permissions.map((perm) => (
                        <div key={perm.key} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg max-sm:flex-wrap gap-y-2">
                          <label className="flex items-center gap-2 flex-1 cursor-pointer min-w-0">
                            <input
                              type="checkbox"
                              defaultChecked={group.enabled}
                              disabled={!group.enabled}
                              className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron disabled:opacity-50"
                            />
                            <div>
                              <span className="text-sm text-dd-text">{perm.name}</span>
                              {perm.hint && (
                                <p className="text-xs text-dd-muted">{perm.hint}</p>
                              )}
                            </div>
                          </label>
                          {perm.requiresApproval && (
                            <span className="px-2 py-0.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium whitespace-nowrap">
                              Approval
                            </span>
                          )}
                          {perm.threshold !== undefined && (
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                defaultValue={perm.threshold}
                                className="w-16 px-2 py-1 bg-white border border-dd-border rounded text-xs text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                              />
                              <span className="text-xs text-dd-muted">%</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Card/ApprovalsOverrides */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Approvals & Overrides</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[560px]">
                <thead>
                  <tr className="border-b border-dd-border">
                    <th className="text-left py-2 text-xs text-dd-muted font-medium">Action</th>
                    <th className="text-left py-2 text-xs text-dd-muted font-medium">Allowed</th>
                    <th className="text-left py-2 text-xs text-dd-muted font-medium">Requires PIN</th>
                    <th className="text-left py-2 text-xs text-dd-muted font-medium">Threshold</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-dd-border">
                    <td className="py-2 text-dd-text">Discount</td>
                    <td className="py-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron" />
                    </td>
                    <td className="py-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron" />
                    </td>
                    <td className="py-2">
                      <input type="number" defaultValue="10" className="w-16 px-2 py-1 bg-white border border-dd-border rounded text-xs" />
                      <span className="text-xs text-dd-muted ml-1">%</span>
                    </td>
                  </tr>
                  <tr className="border-b border-dd-border">
                    <td className="py-2 text-dd-text">Refund</td>
                    <td className="py-2">
                      <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron" />
                    </td>
                    <td className="py-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron" />
                    </td>
                    <td className="py-2">
                      <input type="number" defaultValue="50" className="w-16 px-2 py-1 bg-white border border-dd-border rounded text-xs" />
                      <span className="text-xs text-dd-muted ml-1">AED</span>
                    </td>
                  </tr>
                  <tr className="border-b border-dd-border">
                    <td className="py-2 text-dd-text">Price Override</td>
                    <td className="py-2">
                      <input type="checkbox" className="w-4 h-4 rounded border-dd-border text-dd-saffron" />
                    </td>
                    <td className="py-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron" />
                    </td>
                    <td className="py-2">
                      <span className="text-xs text-dd-muted">-</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 text-dd-text">Void after KOT</td>
                    <td className="py-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron" />
                    </td>
                    <td className="py-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-dd-border text-dd-saffron" />
                    </td>
                    <td className="py-2">
                      <span className="text-xs text-dd-muted">-</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RightPanel/PreviewAudit */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/RoleSummary */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Summary</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-dd-success/10 text-dd-success rounded-full text-xs font-medium whitespace-nowrap">
                  Can sell
                </span>
                <span className="px-2 py-1 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium whitespace-nowrap">
                  Discount ≤10%
                </span>
                <span className="px-2 py-1 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                  Refund ≤50
                </span>
                <span className="px-2 py-1 bg-dd-danger/10 text-dd-danger rounded-full text-xs font-medium whitespace-nowrap">
                  No Console
                </span>
              </div>
              <button
                onClick={() => setShowPreviewDrawer(true)}
                className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
              >
                Open Permission Preview
              </button>
            </div>

            {/* Card/AffectedUsers */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-2">Affected Users</h3>
              <p className="text-sm text-dd-muted mb-3">Assigned users: 12</p>
              <div className="space-y-2 mb-3">
                {affectedUsers.map((user) => (
                  <div key={user.id} className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-dd-info/10 text-dd-info flex items-center justify-center text-xs font-medium">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-sm text-dd-text">{user.name}</span>
                  </div>
                ))}
              </div>
              <button className="text-sm text-dd-info hover:underline">
                View all users
              </button>
            </div>

            {/* Card/AuditLogging */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Audit & Logging</h3>
              <label className="flex items-center justify-between mb-3">
                <span className="text-sm text-dd-text">Log high-risk actions</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <div className="space-y-2 mb-3">
                {['Discounts', 'Voids', 'Refunds', 'Cash Drop'].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="text-dd-text">{item}</span>
                    <span className="text-dd-success text-xs">Logged</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-dd-muted">
                All high-risk actions are recorded with approver.
              </p>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showAddModal && (
        <AddRoleModal onClose={() => setShowAddModal(false)} />
      )}
      {showPublishModal && (
        <PublishRolesPermissionsModal onClose={() => setShowPublishModal(false)} />
      )}
      {showPreviewDrawer && (
        <PermissionPreviewDrawer onClose={() => setShowPreviewDrawer(false)} />
      )}
    </div>
  );
}
