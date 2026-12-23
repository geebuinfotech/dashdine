import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  GripVertical,
  Clock,
  DollarSign,
  Users,
  AlertCircle
} from 'lucide-react';
import AddNewShiftModal from './AddNewShiftModal';
import AddTipPolicyModal from './AddTipPolicyModal';
import PublishShiftsTipsModal from './PublishShiftsTipsModal';
import TipsDistributionPreviewDrawer from './TipsDistributionPreviewDrawer';

interface Shift {
  id: string;
  name: string;
  timeRange: string;
  roles: string;
  active: boolean;
}

interface TipPolicy {
  id: string;
  name: string;
  method: string;
  sources: string;
  active: boolean;
}

interface ShiftsTipsBuilderProps {
  onBack: () => void;
}

export default function ShiftsTipsBuilder({ onBack }: ShiftsTipsBuilderProps) {
  const [selectedShift, setSelectedShift] = useState<string>('morning');
  const [selectedPolicy, setSelectedPolicy] = useState<string>('default');
  const [showAddShiftModal, setShowAddShiftModal] = useState(false);
  const [showAddPolicyModal, setShowAddPolicyModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showPreviewDrawer, setShowPreviewDrawer] = useState(false);

  const shifts: Shift[] = [
    {
      id: 'morning',
      name: 'Morning Shift',
      timeRange: '08:00–16:00',
      roles: 'Cashier + Waiter',
      active: true
    },
    {
      id: 'evening',
      name: 'Evening Shift',
      timeRange: '16:00–00:00',
      roles: 'All roles',
      active: true
    },
    {
      id: 'split',
      name: 'Split Shift',
      timeRange: '11:00–15:00, 19:00–23:00',
      roles: 'Waiter only',
      active: false
    }
  ];

  const tipPolicies: TipPolicy[] = [
    {
      id: 'default',
      name: 'Default Tips Policy',
      method: 'Pooling — Hours',
      sources: 'Card + Cash',
      active: true
    },
    {
      id: 'no-tips',
      name: 'No Tips',
      method: 'Disabled',
      sources: 'None',
      active: false
    },
    {
      id: 'pool-points',
      name: 'Pool by Points',
      method: 'Pooling — Points',
      sources: 'All sources',
      active: false
    }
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
              <span className="text-dd-muted max-sm:hidden">Operations Setup</span>
              <ChevronRight className="w-4 h-4 text-dd-muted max-sm:hidden" />
              <span className="text-dd-text font-medium truncate">Shifts & Tips</span>
            </div>
          </div>

          {/* Selector/Outlet + Status/Chip + Actions/ */}
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            {/* Selector/Outlet */}
            <select className="px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
              <option>Main Branch</option>
              <option>Downtown Outlet</option>
              <option>Mall Outlet</option>
            </select>

            {/* Status/Chip */}
            <div className="px-3 py-1.5 bg-dd-warning/10 text-dd-warning rounded-full text-xs font-medium">
              Draft
            </div>

            {/* Actions/ */}
            <button
              onClick={() => setShowAddShiftModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Shift
            </button>
            <button
              onClick={() => setShowAddPolicyModal(true)}
              className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New Tip Policy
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
        {/* LeftPanel/Lists */}
        <aside className="w-full xl:w-80 bg-dd-card border-b xl:border-b-0 xl:border-r border-dd-border overflow-y-auto max-h-[50vh] xl:max-h-none flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/ShiftsList */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Shift Templates</h3>
              
              {/* List/ShiftItems */}
              <div className="space-y-3">
                {shifts.map((shift) => (
                  <div
                    key={shift.id}
                    onClick={() => setSelectedShift(shift.id)}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedShift === shift.id
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:border-dd-saffron/30'
                    }`}
                  >
                    {/* Row/Top */}
                    <div className="flex items-center justify-between mb-2 max-sm:flex-wrap gap-y-2">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <GripVertical className="w-4 h-4 text-dd-muted cursor-grab" />
                        <span className="text-dd-text font-medium">{shift.name}</span>
                      </div>
                      <input
                        type="checkbox"
                        defaultChecked={shift.active}
                        className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                          before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                          checked:before:translate-x-4"
                      />
                    </div>
                    
                    {/* Row/Meta */}
                    <div className="flex flex-col gap-1 ml-6">
                      <span className="px-2 py-0.5 bg-dd-muted/10 text-dd-muted rounded-full text-xs w-fit whitespace-nowrap">
                        {shift.timeRange}
                      </span>
                      <span className="px-2 py-0.5 bg-dd-muted/10 text-dd-muted rounded-full text-xs w-fit whitespace-nowrap">
                        {shift.roles}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider/Line */}
              <div className="border-t border-dd-border my-4" />

              {/* Hint */}
              <p className="text-xs text-dd-muted">
                Select a shift to edit rules.
              </p>
            </div>

            {/* Card/TipPoliciesList */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Tip Policies</h3>
              
              {/* List/PolicyItems */}
              <div className="space-y-3">
                {tipPolicies.map((policy) => (
                  <div
                    key={policy.id}
                    onClick={() => setSelectedPolicy(policy.id)}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedPolicy === policy.id
                        ? 'border-dd-saffron bg-dd-saffron/5'
                        : 'border-dd-border hover:border-dd-saffron/30'
                    }`}
                  >
                    {/* Row/Top */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-dd-text font-medium">{policy.name}</span>
                      {policy.active && (
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                            before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                            checked:before:translate-x-4"
                        />
                      )}
                    </div>
                    
                    {/* Row/Meta */}
                    <div className="flex flex-col gap-1">
                      <span className="px-2 py-0.5 bg-dd-muted/10 text-dd-muted rounded-full text-xs w-fit whitespace-nowrap">
                        {policy.method}
                      </span>
                      <span className="px-2 py-0.5 bg-dd-muted/10 text-dd-muted rounded-full text-xs w-fit whitespace-nowrap">
                        {policy.sources}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Center/ShiftEditor */}
        <div className="flex-none xl:flex-1 xl:overflow-y-auto p-4 space-y-4 min-w-0">
          {/* Card/ShiftBasics */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Shift Basics</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Shift Name</label>
                <input
                  type="text"
                  defaultValue="Morning Shift"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Start Time</label>
                  <input
                    type="time"
                    defaultValue="08:00"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">End Time</label>
                  <input
                    type="time"
                    defaultValue="16:00"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Day Rule</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>All days</option>
                  <option>Weekdays only</option>
                  <option>Weekends only</option>
                  <option>Custom days</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Grace Early (minutes)</label>
                  <input
                    type="number"
                    defaultValue="15"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Grace Late (minutes)</label>
                  <input
                    type="number"
                    defaultValue="10"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
              
              {/* Break Rules */}
              <div className="pt-3 border-t border-dd-border">
                <label className="flex items-center justify-between mb-3">
                  <span className="text-sm text-dd-text">Enable Break</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-dd-muted mb-1.5">Break Minutes</label>
                    <input
                      type="number"
                      defaultValue="30"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-dd-muted mb-1.5">Break Type</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>Paid</option>
                      <option>Unpaid</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card/POSSessionRules */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">POS Session Rules</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Require shift at start session</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Auto-open session at shift start</span>
                <input
                  type="checkbox"
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Allow multiple cashiers</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>

              {/* Cash Drawer Mapping */}
              <div className="pt-3 border-t border-dd-border">
                <h4 className="text-sm text-dd-muted mb-2">Cash Drawer Mapping</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="drawer" defaultChecked className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Drawer per terminal</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="drawer" className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron" />
                    <span className="text-sm text-dd-text">Drawer per shift (shared)</span>
                  </label>
                </div>
              </div>

              {/* Overtime */}
              <div className="pt-3 border-t border-dd-border">
                <label className="flex items-center justify-between mb-3">
                  <span className="text-sm text-dd-text">Enable overtime</span>
                  <input
                    type="checkbox"
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Overtime after (minutes)</label>
                  <input
                    type="number"
                    defaultValue="480"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card/ShiftAssignment */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Shift Assignment</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Eligible Roles</label>
                <select multiple className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24">
                  <option>Cashier</option>
                  <option>Waiter</option>
                  <option>Runner</option>
                  <option>Manager</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Eligible Employees (Optional)</label>
                <select multiple className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24">
                  <option>All employees</option>
                  <option>John Doe</option>
                  <option>Sarah Khan</option>
                  <option>Ahmed Ali</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-dd-muted mb-1.5">Min Staff Warning</label>
                <input
                  type="number"
                  defaultValue="2"
                  placeholder="Alert if below this number"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>
            </div>
          </div>

          {/* Card/ComplianceApprovals */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Approvals</h3>
            <div className="space-y-2">
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Manager for close variance</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Manager for edit shift time</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-dd-text">Manager for tip adjustments</span>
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

        {/* RightPanel/TipsPolicyEditor */}
        <aside className="w-full xl:w-96 bg-dd-card border-t xl:border-t-0 xl:border-l border-dd-border overflow-y-auto flex-shrink-0">
          <div className="p-4 space-y-4">
            {/* Card/TipSources */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Tip Sources</h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Enable Tips</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                
                <div className="pt-2 space-y-2">
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Cash tips</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Card tips</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <label className="flex items-center justify-between">
                    <span className="text-sm text-dd-text">Online tips</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                </div>

                <div className="pt-3 border-t border-dd-border">
                  <label className="flex items-center justify-between mb-2">
                    <span className="text-sm text-dd-text">Treat service charge as tips</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <div>
                    <label className="block text-xs text-dd-muted mb-1.5">Service Charge Rule</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>10% of subtotal</option>
                      <option>Fixed amount</option>
                      <option>Custom</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Card/PoolingDistribution */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Pooling & Distribution</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Distribution Method</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Direct (no pooling)</option>
                    <option>Pool by Hours</option>
                    <option>Pool by Points</option>
                    <option>Role Split</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Include Roles</label>
                  <select multiple className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-20">
                    <option>Waiter</option>
                    <option>Runner</option>
                    <option>Kitchen Staff</option>
                  </select>
                </div>

                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Exclude trainees</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>

                {/* Points Config Example */}
                <div className="pt-3 border-t border-dd-border">
                  <p className="text-xs text-dd-muted mb-2">Points per Role</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-dd-text flex-1 min-w-0">Waiter</span>
                      <input
                        type="number"
                        defaultValue="3"
                        className="w-20 px-2 py-1 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-dd-text flex-1 min-w-0">Kitchen</span>
                      <input
                        type="number"
                        defaultValue="2"
                        className="w-20 px-2 py-1 bg-white border border-dd-border rounded-lg text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Daily Cap (Optional)</label>
                  <input
                    type="number"
                    placeholder="Max per person"
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              </div>
            </div>

            {/* Card/SettlementRules */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-4">Settlement Rules</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Settlement Frequency</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Daily</option>
                    <option>Per shift</option>
                    <option>Weekly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-dd-muted mb-1.5">Payout Method</label>
                  <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                    <option>Cash payout</option>
                    <option>Payroll</option>
                    <option>Digital Wallet</option>
                  </select>
                </div>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Allow manager adjustment</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                      before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                      checked:before:translate-x-4"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-dd-text">Require notes for adjustments</span>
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

            {/* Card/PreviewMini */}
            <div className="bg-white rounded-2xl border border-dd-border p-4">
              <h3 className="text-dd-text font-medium mb-3">Preview</h3>
              <p className="text-xs text-dd-muted mb-3">Total tips: 500 AED • Eligible: 6</p>
              
              <div className="overflow-x-auto mb-3">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-dd-border">
                      <th className="text-left py-2 text-dd-muted font-medium">Name</th>
                      <th className="text-left py-2 text-dd-muted font-medium">Role</th>
                      <th className="text-right py-2 text-dd-muted font-medium">Share</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'John D.', role: 'Waiter', share: '95' },
                      { name: 'Sarah K.', role: 'Waiter', share: '95' },
                      { name: 'Ahmed A.', role: 'Runner', share: '63' }
                    ].map((staff, idx) => (
                      <tr key={idx} className="border-b border-dd-border last:border-0">
                        <td className="py-2 text-dd-text">{staff.name}</td>
                        <td className="py-2 text-dd-muted">{staff.role}</td>
                        <td className="py-2 text-dd-text text-right">{staff.share} AED</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                onClick={() => setShowPreviewDrawer(true)}
                className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors"
              >
                Open Distribution Preview
              </button>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      {showAddShiftModal && (
        <AddNewShiftModal onClose={() => setShowAddShiftModal(false)} />
      )}
      {showAddPolicyModal && (
        <AddTipPolicyModal onClose={() => setShowAddPolicyModal(false)} />
      )}
      {showPublishModal && (
        <PublishShiftsTipsModal onClose={() => setShowPublishModal(false)} />
      )}
      {showPreviewDrawer && (
        <TipsDistributionPreviewDrawer onClose={() => setShowPreviewDrawer(false)} />
      )}
    </div>
  );
}
