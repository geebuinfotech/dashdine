import { X } from 'lucide-react';
import { useState } from 'react';

interface PriceOverrideModalProps {
  onClose: () => void;
  onApply: (override: any) => void;
  onRequestPIN: () => void;
}

export default function PriceOverrideModal({ onClose, onApply, onRequestPIN }: PriceOverrideModalProps) {
  const [selectedItem] = useState({ name: 'Grilled Chicken', currentPrice: 65.00 });
  const [newPrice, setNewPrice] = useState('');
  const [applyToRoundOnly, setApplyToRoundOnly] = useState(false);
  const [reasonNote, setReasonNote] = useState('');

  const requiresApproval = true; // Price overrides always require manager approval

  const handleApply = () => {
    if (!newPrice || parseFloat(newPrice) <= 0) {
      alert('Please enter a valid price');
      return;
    }

    if (!reasonNote.trim()) {
      alert('Please provide a reason for the price override');
      return;
    }

    if (requiresApproval) {
      onRequestPIN();
    } else {
      onApply({
        item: selectedItem.name,
        oldPrice: selectedItem.currentPrice,
        newPrice: parseFloat(newPrice),
        applyToRoundOnly,
        reason: reasonNote
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal PriceOverride */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[calc(100dvh-2rem)] overflow-y-auto">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-dd-border">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Price Override</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4">
          {/* Card/ItemInfo */}
          <div className="p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-dd-muted mb-1">Item</div>
                <div className="text-dd-text font-semibold">{selectedItem.name}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-dd-muted mb-1">Current Price</div>
                <div className="text-dd-text font-semibold">AED {selectedItem.currentPrice.toFixed(2)}</div>
              </div>
            </div>
          </div>

          {/* Card/NewPrice */}
          <div>
            <label className="block text-sm text-dd-text font-medium mb-2">
              New Price <span className="text-dd-danger">*</span>
            </label>
            <div className="relative">
              <input
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="Enter new price..."
                className="w-full px-3 py-2.5 bg-gray-50 border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                min="0"
                step="0.01"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-dd-muted">AED</span>
            </div>

            {newPrice && parseFloat(newPrice) !== selectedItem.currentPrice && (
              <div className="mt-2 flex items-center gap-2">
                <span className="text-xs text-dd-muted">Change:</span>
                <span className={`text-xs font-medium ${
                  parseFloat(newPrice) > selectedItem.currentPrice ? 'text-dd-danger' : 'text-dd-success'
                }`}>
                  {parseFloat(newPrice) > selectedItem.currentPrice ? '+' : ''}
                  {(parseFloat(newPrice) - selectedItem.currentPrice).toFixed(2)} AED
                  ({((parseFloat(newPrice) - selectedItem.currentPrice) / selectedItem.currentPrice * 100).toFixed(1)}%)
                </span>
              </div>
            )}
          </div>

          {/* F/Toggle ApplyToThisRoundOnly */}
          <div>
            <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={applyToRoundOnly}
                onChange={(e) => setApplyToRoundOnly(e.target.checked)}
                className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron rounded"
              />
              <div className="flex-1">
                <div className="text-sm text-dd-text font-medium">Apply to this round only</div>
                <div className="text-xs text-dd-muted">Price will not change for future orders</div>
              </div>
            </label>
          </div>

          {/* F/Textarea ReasonNote */}
          <div>
            <label className="block text-sm text-dd-text font-medium mb-2">
              Reason <span className="text-dd-danger">*</span>
            </label>
            <textarea
              value={reasonNote}
              onChange={(e) => setReasonNote(e.target.value)}
              placeholder="Enter reason for price override..."
              className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
              rows={3}
            />
          </div>

          {/* Card/ApprovalGate */}
          {requiresApproval && (
            <div className="p-4 bg-dd-danger/10 border border-dd-danger/20 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-dd-danger/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-dd-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 0h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-dd-text font-medium mb-1">Manager approval required</div>
                  <div className="text-xs text-dd-muted mb-3">
                    Price overrides require manager authorization for audit compliance
                  </div>
                  <button
                    onClick={onRequestPIN}
                    className="px-4 py-2 bg-dd-danger text-white rounded-lg text-sm font-medium hover:bg-[#dc2626] transition-colors whitespace-nowrap"
                  >
                    Enter Manager PIN
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-4 bg-gray-50 border-t border-dd-border flex items-center justify-end gap-2 max-2xl:flex-wrap">
          <button
            onClick={onClose}
            className="px-4 py-2 text-dd-muted hover:text-dd-text transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-lg font-medium hover:bg-[#e6940a] transition-colors whitespace-nowrap"
          >
            Update Price
          </button>
        </div>
      </div>
    </div>
  );
}
