import { X } from 'lucide-react';
import { useState } from 'react';

interface RequestVoidModalProps {
  itemId: string;
  onClose: () => void;
}

export default function RequestVoidModal({ itemId, onClose }: RequestVoidModalProps) {
  const [approvalMethod, setApprovalMethod] = useState<'pin' | 'login'>('pin');
  const [reason, setReason] = useState('');
  const [reasonNote, setReasonNote] = useState('');
  const [managerPin, setManagerPin] = useState('');

  // Mock item data
  const itemData = {
    name: 'Grilled Chicken',
    round: 2,
    sentAt: '7:52 PM',
    waiter: 'Arun',
    station: 'Kitchen',
    status: 'In Prep'
  };

  const handleSubmit = () => {
    // Handle void request submission
    console.log('Void request:', { itemId, reason, reasonNote, approvalMethod, managerPin });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal RequestVoid */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal/Header */}
        <div className="px-4 sm:px-6 py-5 border-b border-dd-border flex-shrink-0">
          <div className="flex items-start justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-xl text-dd-text font-semibold mb-1">Request Void</h2>
              <p className="text-sm text-dd-muted">
                This item is locked because it is already in kitchen.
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
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
          {/* Card/ItemInfo */}
          <div className="bg-dd-warning/5 border border-dd-warning/20 rounded-xl p-4">
            <h3 className="text-dd-text font-semibold mb-3">{itemData.name}</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">KOT Round:</span>
                <span className="text-dd-text font-medium">KOT {itemData.round}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Sent:</span>
                <span className="text-dd-text font-medium">{itemData.sentAt}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Waiter:</span>
                <span className="text-dd-text font-medium">{itemData.waiter}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dd-muted">Station:</span>
                <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded text-xs font-medium whitespace-nowrap">
                  {itemData.station}
                </span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-dd-warning/20">
              <div className="flex items-center justify-between">
                <span className="text-dd-muted text-sm">Current Status:</span>
                <span className="px-2 py-1 bg-dd-warning/10 text-dd-warning rounded-lg text-xs font-medium whitespace-nowrap">
                  {itemData.status}
                </span>
              </div>
            </div>
          </div>

          {/* Card/Reason */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Reason for Void</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Category *</label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="">Select reason...</option>
                  <option value="wrong-order">Wrong Order</option>
                  <option value="customer-cancel">Customer Cancellation</option>
                  <option value="out-of-stock">Out of Stock</option>
                  <option value="quality-issue">Quality Issue</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-dd-muted mb-2">Additional Notes *</label>
                <textarea
                  value={reasonNote}
                  onChange={(e) => setReasonNote(e.target.value)}
                  placeholder="Provide detailed reason for voiding this item..."
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Card/Approval */}
          <div className="bg-white rounded-xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Manager Approval</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
                <input
                  type="radio"
                  name="approvalMethod"
                  checked={approvalMethod === 'pin'}
                  onChange={() => setApprovalMethod('pin')}
                  className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <div>
                  <div className="text-sm text-dd-text font-medium">Manager PIN</div>
                  <div className="text-xs text-dd-muted">Enter manager PIN to approve</div>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
                <input
                  type="radio"
                  name="approvalMethod"
                  checked={approvalMethod === 'login'}
                  onChange={() => setApprovalMethod('login')}
                  className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <div>
                  <div className="text-sm text-dd-text font-medium">Manager Login</div>
                  <div className="text-xs text-dd-muted">Switch to manager account</div>
                </div>
              </label>

              {approvalMethod === 'pin' && (
                <div className="mt-3">
                  <label className="block text-sm text-dd-muted mb-2">Manager PIN *</label>
                  <input
                    type="password"
                    value={managerPin}
                    onChange={(e) => setManagerPin(e.target.value)}
                    placeholder="Enter 4-digit PIN"
                    maxLength={4}
                    className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                  />
                </div>
              )}
            </div>

            <div className="mt-4 p-3 bg-dd-info/5 border border-dd-info/20 rounded-xl">
              <p className="text-xs text-dd-muted">
                ℹ️ Approval will be logged and recorded in the audit trail.
              </p>
            </div>
          </div>
        </div>

        {/* Modal/Footer */}
        <div className="flex items-center justify-end gap-3 px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex-shrink-0 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-6 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!reason || !reasonNote || (approvalMethod === 'pin' && !managerPin)}
            className={`whitespace-nowrap px-6 py-2 rounded-xl font-medium transition-colors ${
              reason && reasonNote && (approvalMethod === 'login' || managerPin)
                ? 'bg-dd-danger text-white hover:bg-red-600'
                : 'bg-gray-200 text-dd-muted cursor-not-allowed'
            }`}
          >
            Submit Request
          </button>
        </div>
      </div>
    </div>
  );
}
