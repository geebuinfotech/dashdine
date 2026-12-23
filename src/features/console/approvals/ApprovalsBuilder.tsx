import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  GripVertical,
  Edit2,
  Copy,
  Trash2,
  Plus
} from 'lucide-react';
import EditApprovalRuleModal from './EditApprovalRuleModal';
import AssignApproversModal from './AssignApproversModal';
import PublishApprovalsValidationModal from './PublishApprovalsValidationModal';
import ApprovalFlowPreviewDrawer from './ApprovalFlowPreviewDrawer';

interface ApprovalsBuilderProps {
  onBack: () => void;
}

export default function ApprovalsBuilder({ onBack }: ApprovalsBuilderProps) {
  const [scope, setScope] = useState<'all-outlets' | 'outlet'>('all-outlets');
  const [selectedPolicy, setSelectedPolicy] = useState('default-pos');
  const [showEditRuleModal, setShowEditRuleModal] = useState(false);
  const [showAssignApproversModal, setShowAssignApproversModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showFlowPreviewDrawer, setShowFlowPreviewDrawer] = useState(false);

  const policies = [
    {
      id: 'default-pos',
      name: 'Default POS Approvals',
      scope: 'Global',
      rulesCount: 8,
      updatedAt: 'Today',
      active: true
    },
    {
      id: 'high-value-refund',
      name: 'High Value Refund',
      scope: 'Outlet',
      rulesCount: 3,
      updatedAt: 'Yesterday',
      active: true
    },
    {
      id: 'late-night-override',
      name: 'Late Night Override',
      scope: 'Outlet',
      rulesCount: 5,
      updatedAt: '2 days ago',
      active: false
    }
  ];

  const approvalRules = [
    {
      id: 'rule-1',
      priority: 1,
      name: 'Discount > 10%',
      actionType: 'Discount',
      condition: '% > 10',
      requires: 'Manager (1)',
      method: 'PIN',
      active: true
    },
    {
      id: 'rule-2',
      priority: 2,
      name: 'Void Bill',
      actionType: 'Void Bill',
      condition: 'Always',
      requires: 'Manager (1)',
      method: 'PIN',
      active: true
    },
    {
      id: 'rule-3',
      priority: 3,
      name: 'Refund > AED 200',
      actionType: 'Refund/Return',
      condition: 'Amount > 200',
      requires: 'Admin (1)',
      method: 'Login Switch',
      active: true
    },
    {
      id: 'rule-4',
      priority: 4,
      name: 'Late Night Void',
      actionType: 'Void Item',
      condition: 'After 11 PM',
      requires: 'Supervisor (1)',
      method: 'PIN',
      active: false
    }
  ];

  return (
    <div className="size-full flex flex-col bg-dd-bg max-lg:block max-lg:overflow-y-auto">
      {/* Header/TopBar - Sticky */}
      <header className="bg-dd-card border-b border-dd-border px-4 sm:px-6 py-4 shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          {/* Breadcrumbs/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-dd-muted" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                ServePOS
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                Console
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <button onClick={onBack} className="text-dd-muted hover:text-dd-text transition-colors max-sm:hidden">
                People & Access
              </button>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Approvals</span>
            </div>
          </div>

          {/* Selector/Scope + Status/Chip + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Scope */}
            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setScope('all-outlets')}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  scope === 'all-outlets'
                    ? 'bg-white text-dd-text shadow-sm'
                    : 'text-dd-muted hover:text-dd-text'
                }`}
              >
                All Outlets
              </button>
              <button
                onClick={() => setScope('outlet')}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  scope === 'outlet'
                    ? 'bg-white text-dd-text shadow-sm'
                    : 'text-dd-muted hover:text-dd-text'
                }`}
              >
                Outlet
              </button>
            </div>

            {/* C/Select Outlet (visible when Outlet scope) */}
            {scope === 'outlet' && (
              <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                <option>Dubai Marina</option>
                <option>Downtown Outlet</option>
                <option>Mall Outlet</option>
              </select>
            )}

            {/* Status/Chip */}
            <div className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium">
              Draft
            </div>

            {/* Actions/ */}
            <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
              + New Policy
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
        {/* LeftPanel/Policies */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/PoliciesList */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Policies</h3>
              <div className="space-y-3">
                {policies.map((policy) => (
                  <div
                    key={policy.id}
                    onClick={() => setSelectedPolicy(policy.id)}
                    className={`p-3 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedPolicy === policy.id
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:border-dd-saffron/50'
                    }`}
                  >
                    {/* Row/Top */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-dd-text font-medium">{policy.name}</span>
                      <input
                        type="checkbox"
                        checked={policy.active}
                        onChange={() => {}}
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </div>

                    {/* Row/Meta */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-medium ${
                        policy.scope === 'Global'
                          ? 'bg-dd-info/10 text-dd-info'
                          : 'bg-dd-warning/10 text-dd-warning'
                      }`}>
                        {policy.scope}
                      </span>
                      <span className="px-2 py-0.5 bg-gray-100 text-dd-muted rounded-full text-xs whitespace-nowrap">
                        {policy.rulesCount} rules
                      </span>
                    </div>

                    {/* Row/Time */}
                    <div className="text-xs text-dd-muted">
                      Updated: {policy.updatedAt}
                    </div>

                    {/* Row/Actions */}
                    <button className="mt-2 p-1 hover:bg-gray-100 rounded transition-colors">
                      <MoreVertical className="w-3 h-3 text-dd-muted" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Card/QuickTemplates */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Quick Templates</h3>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                  Restaurant Standard
                </button>
                <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
                  Hotel Standard
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Center/PolicyEditor */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto min-w-0">
          <div className="p-4 sm:p-6 space-y-4">
            {/* Card/PolicyBasics */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Policy Basics</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Policy Name</label>
                  <input
                    type="text"
                    defaultValue="Default POS Approvals"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Scope</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Global</option>
                      <option>Outlet</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Apply to Terminals (optional)</label>
                    <select
                      multiple
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-10"
                    >
                      <option>All Terminals</option>
                      <option>Terminal 1</option>
                      <option>Terminal 2</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-dd-text">Enable Approvals</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-dd-text">Require reason note by default</span>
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

            {/* Card/ApprovalRules */}
            <div className="bg-white rounded-2xl border border-dd-border overflow-hidden">
              <div className="p-4 border-b border-dd-border flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-dd-text font-medium">Approval Rules</h3>
                <button
                  onClick={() => setShowEditRuleModal(true)}
                  className="px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl text-sm hover:bg-dd-saffron/20 transition-colors font-medium flex items-center gap-2 whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  Add Rule
                </button>
              </div>

              {/* Table/Rules */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-16"></th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Rule Name</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Action Type</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Condition</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Requires</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium">Method</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-20">Active</th>
                      <th className="px-4 py-3 text-left text-xs text-dd-muted font-medium w-32">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dd-border">
                    {approvalRules.map((rule) => (
                      <tr key={rule.id} className={!rule.active ? 'opacity-50' : ''}>
                        <td className="px-4 py-3">
                          <button className="cursor-grab active:cursor-grabbing">
                            <GripVertical className="w-4 h-4 text-dd-muted" />
                          </button>
                        </td>
                        <td className="px-4 py-3 text-sm text-dd-text font-medium">{rule.name}</td>
                        <td className="px-4 py-3 text-sm text-dd-text">{rule.actionType}</td>
                        <td className="px-4 py-3 text-sm text-dd-muted">{rule.condition}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 bg-dd-info/10 text-dd-info rounded-full text-xs font-medium whitespace-nowrap">
                            {rule.requires}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-dd-text">{rule.method}</td>
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={rule.active}
                            onChange={() => {}}
                            className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                              before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                              checked:before:translate-x-4"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setShowEditRuleModal(true)}
                              className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            >
                              <Edit2 className="w-4 h-4 text-dd-muted" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                              <Copy className="w-4 h-4 text-dd-muted" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                              <Trash2 className="w-4 h-4 text-dd-danger" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Card/ApproversRoles */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-x-4 gap-y-2">
                <h3 className="text-dd-text font-medium">Approvers & Roles</h3>
                <button
                  onClick={() => setShowAssignApproversModal(true)}
                  className="px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl text-sm hover:bg-dd-saffron/20 transition-colors font-medium whitespace-nowrap"
                >
                  Assign Approvers
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Allowed Approver Roles</label>
                    <select
                      multiple
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                    >
                      <option>Supervisor</option>
                      <option>Manager</option>
                      <option>Admin</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Minimum Approvers Count</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>1</option>
                      <option>2</option>
                      <option>3</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-dd-text">Allow same cashier to approve</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-dd-text">Emergency admin override</span>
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

            {/* Card/WorkflowSettings */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Workflow</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Approval Methods</label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                      <span className="text-sm text-dd-text">PIN</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                      <span className="text-sm text-dd-text">Manager Login Switch</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                      <span className="text-sm text-dd-text">QR Approve (future)</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                      />
                      <span className="text-sm text-dd-text">Remote Approve (future)</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-dd-muted mb-2">Approval Timeout (seconds)</label>
                  <input
                    type="number"
                    defaultValue="60"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-dd-text">Require reason note</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-dd-text">Require reason category</span>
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

            {/* Card/AuditNotifications */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Audit & Notifications</h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-dd-text">Log all approvals</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>

                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-dd-text">Notify on high-value refund</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>

                <div>
                  <label className="block text-sm text-dd-muted mb-2">Notification Channel</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>In-app only</option>
                    <option>Email</option>
                    <option>WhatsApp</option>
                  </select>
                </div>

                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-dd-text">Daily approvals summary</span>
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

        {/* RightPanel/PreviewAuditValidation */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/PolicyPreview */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Policy Preview</h3>
              <div className="space-y-3">
                <div className="p-3 bg-dd-info/5 border border-dd-info/20 rounded-xl">
                  <div className="text-xs text-dd-muted mb-1">When</div>
                  <div className="text-sm text-dd-text mb-2">Cashier applies 15% discount…</div>
                  <div className="text-xs text-dd-muted mb-1">Then</div>
                  <div className="text-sm text-dd-saffron font-medium">Requires Manager PIN</div>
                </div>

                <div className="p-3 bg-dd-info/5 border border-dd-info/20 rounded-xl">
                  <div className="text-xs text-dd-muted mb-1">When</div>
                  <div className="text-sm text-dd-text mb-2">Refund AED 300…</div>
                  <div className="text-xs text-dd-muted mb-1">Then</div>
                  <div className="text-sm text-dd-saffron font-medium">Requires Admin approval</div>
                </div>

                <button
                  onClick={() => setShowFlowPreviewDrawer(true)}
                  className="w-full px-4 py-2 bg-dd-saffron/10 text-dd-saffron rounded-xl text-sm hover:bg-dd-saffron/20 transition-colors font-medium"
                >
                  Open Flow Preview
                </button>
              </div>
            </div>

            {/* Card/AuditFields */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Audit Fields Logged</h3>
              <div className="space-y-2 text-sm">
                {['Cashier', 'Approver', 'Terminal', 'Order ID', 'Reason', 'Timestamp'].map((field) => (
                  <div key={field} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <div className="w-1.5 h-1.5 bg-dd-success rounded-full" />
                    <span className="text-dd-text">{field}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card/Validation */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Validation</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">Approvers assigned</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-success/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-dd-success" />
                  </div>
                  <span className="text-dd-text">Thresholds set</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-dd-warning/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-dd-warning" />
                  </div>
                  <span className="text-dd-text">Methods enabled</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals & Drawers */}
      {showEditRuleModal && (
        <EditApprovalRuleModal onClose={() => setShowEditRuleModal(false)} />
      )}
      {showAssignApproversModal && (
        <AssignApproversModal onClose={() => setShowAssignApproversModal(false)} />
      )}
      {showPublishModal && (
        <PublishApprovalsValidationModal onClose={() => setShowPublishModal(false)} />
      )}
      {showFlowPreviewDrawer && (
        <ApprovalFlowPreviewDrawer onClose={() => setShowFlowPreviewDrawer(false)} />
      )}
    </div>
  );
}
