import { X } from 'lucide-react';
import { useState } from 'react';

interface EditApprovalRuleModalProps {
  onClose: () => void;
}

export default function EditApprovalRuleModal({ onClose }: EditApprovalRuleModalProps) {
  const [conditionType, setConditionType] = useState<'percent' | 'amount' | 'time' | 'staff'>('percent');
  const [approvalMethod, setApprovalMethod] = useState<'pin' | 'login-switch' | 'remote'>('pin');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal EditRule */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Approval Rule</h2>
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
          {/* Card/RuleBasics */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Rule Basics</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Rule Name *</label>
                <input
                  type="text"
                  placeholder="e.g., Discount > 10%"
                  defaultValue="Discount > 10%"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text font-medium block">Active</span>
                  <span className="text-xs text-dd-muted">Rule will be applied</span>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Action Type *</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Discount</option>
                  <option>Price Override</option>
                  <option>Void Item</option>
                  <option>Void Bill</option>
                  <option>Refund/Return</option>
                  <option>Re-open Bill</option>
                  <option>Cash Drop / Cash Out</option>
                  <option>Change Payment Method</option>
                  <option>Complimentary Item</option>
                  <option>Merge/Split Bill</option>
                </select>
              </div>
            </div>
          </div>

          {/* Card/Conditions */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Conditions</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Condition Type</label>
                <select
                  value={conditionType}
                  onChange={(e) => setConditionType(e.target.value as any)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="percent">Percentage threshold</option>
                  <option value="amount">Amount threshold</option>
                  <option value="time">Time-based</option>
                  <option value="staff">Staff-based</option>
                </select>
              </div>

              {/* Group/Percent */}
              {conditionType === 'percent' && (
                <div>
                  <label className="block text-sm text-dd-muted mb-2">Percentage Greater Than</label>
                  <div className="flex items-center gap-2 max-2xl:flex-wrap">
                    <input
                      type="number"
                      defaultValue="10"
                      className="flex-1 px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron max-sm:basis-full min-w-0"
                    />
                    <span className="text-sm text-dd-muted">%</span>
                  </div>
                </div>
              )}

              {/* Group/Amount */}
              {conditionType === 'amount' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Amount Greater Than</label>
                    <input
                      type="number"
                      defaultValue="200"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Currency</label>
                    <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                      <option>AED</option>
                      <option>USD</option>
                      <option>EUR</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Group/Time */}
              {conditionType === 'time' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">After Time</label>
                    <input
                      type="time"
                      defaultValue="23:00"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Before Time</label>
                    <input
                      type="time"
                      defaultValue="06:00"
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    />
                  </div>
                </div>
              )}

              {/* Group/Staff */}
              {conditionType === 'staff' && (
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-dd-text">New cashier only (&lt; 30 days)</span>
                    <input
                      type="checkbox"
                      className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                        before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                        checked:before:translate-x-4"
                    />
                  </label>
                  <div>
                    <label className="block text-sm text-dd-muted mb-2">Roles Affected</label>
                    <select
                      multiple
                      className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron h-24"
                    >
                      <option>Cashier</option>
                      <option>Waiter</option>
                      <option>Bartender</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Card/ApprovalRequirements */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Requires</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Approver Roles *</label>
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

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text font-medium block">Different person than cashier</span>
                  <span className="text-xs text-dd-muted">Approver cannot be the same as cashier</span>
                </div>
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

          {/* Card/ApprovalMethod */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Method</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
                  <input
                    type="radio"
                    name="method"
                    value="pin"
                    checked={approvalMethod === 'pin'}
                    onChange={() => setApprovalMethod('pin')}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">PIN</div>
                    <div className="text-xs text-dd-muted">Approver enters their PIN code</div>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
                  <input
                    type="radio"
                    name="method"
                    value="login-switch"
                    checked={approvalMethod === 'login-switch'}
                    onChange={() => setApprovalMethod('login-switch')}
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">Manager Login Switch</div>
                    <div className="text-xs text-dd-muted">Switch to manager account temporarily</div>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer opacity-50">
                  <input
                    type="radio"
                    name="method"
                    value="remote"
                    disabled
                    className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                  />
                  <div>
                    <div className="text-sm text-dd-text font-medium">Remote Approve (future)</div>
                    <div className="text-xs text-dd-muted">Approve via mobile app or WhatsApp</div>
                  </div>
                </label>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Timeout (seconds)</label>
                <input
                  type="number"
                  defaultValue="60"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                />
              </div>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <span className="text-sm text-dd-text font-medium block">Require reason note</span>
                  <span className="text-xs text-dd-muted">Override default policy setting</span>
                </div>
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

          {/* Card/Notes */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Notes</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Help Text to Cashier (optional)</label>
                <textarea
                  rows={3}
                  placeholder="This message will be shown to cashier when approval is required"
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                />
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Reason Category Required (optional)</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>None</option>
                  <option>Customer Complaint</option>
                  <option>Price Adjustment</option>
                  <option>Manager Request</option>
                  <option>System Error</option>
                </select>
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
          <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap">
            Save Draft
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors font-medium whitespace-nowrap"
          >
            Save Rule
          </button>
        </div>
      </div>
    </div>
  );
}