import { X, Percent, DollarSign } from 'lucide-react';
import { useState } from 'react';

interface DiscountModalProps {
  onClose: () => void;
  onApply: (discount: any) => void;
  onRequestPIN: () => void;
}

export default function DiscountModal({ onClose, onApply, onRequestPIN }: DiscountModalProps) {
  const [discountType, setDiscountType] = useState<'bill' | 'item'>('bill');
  const [mode, setMode] = useState<'percentage' | 'amount'>('percentage');
  const [value, setValue] = useState('');
  const [reason, setReason] = useState('');

  const requiresApproval = parseFloat(value) > 10; // Example: >10% or >10 AED requires approval

  const handleApply = () => {
    if (!value || parseFloat(value) <= 0) {
      alert('Please enter a valid discount value');
      return;
    }

    if (!reason.trim()) {
      alert('Please provide a reason for the discount');
      return;
    }

    if (requiresApproval) {
      onRequestPIN();
    } else {
      onApply({ type: discountType, mode, value: parseFloat(value), reason });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Overlay/Modal Discount */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[calc(100dvh-2rem)] overflow-y-auto">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-dd-border">
          <div className="flex items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-xl text-dd-text font-semibold min-w-0">Apply Discount</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4">
          {/* Card/Type */}
          <div>
            <label className="block text-sm text-dd-text font-medium mb-2">Discount Type</label>
            <div className="grid grid-cols-2 gap-2">
              <label className={`flex items-center gap-2 p-3 border-2 rounded-xl cursor-pointer transition-all ${
                discountType === 'bill' ? 'border-dd-saffron bg-dd-saffron/5' : 'border-dd-border hover:bg-gray-50'
              }`}>
                <input
                  type="radio"
                  name="discountType"
                  checked={discountType === 'bill'}
                  onChange={() => setDiscountType('bill')}
                  className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text font-medium">Bill Discount</span>
              </label>

              <label className={`flex items-center gap-2 p-3 border-2 rounded-xl cursor-pointer transition-all ${
                discountType === 'item' ? 'border-dd-saffron bg-dd-saffron/5' : 'border-dd-border hover:bg-gray-50'
              }`}>
                <input
                  type="radio"
                  name="discountType"
                  checked={discountType === 'item'}
                  onChange={() => setDiscountType('item')}
                  className="w-4 h-4 text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text font-medium">Item Discount</span>
              </label>
            </div>
          </div>

          {/* Card/Value */}
          <div>
            <label className="block text-sm text-dd-text font-medium mb-2">Discount Value</label>
            
            {/* F/Segment Mode */}
            <div className="flex gap-2 mb-3 max-sm:flex-wrap">
              <button
                onClick={() => setMode('percentage')}
                className={`whitespace-nowrap flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  mode === 'percentage'
                    ? 'bg-dd-saffron text-dd-navy'
                    : 'bg-gray-50 text-dd-text border border-dd-border hover:bg-gray-100'
                }`}
              >
                <Percent className="w-4 h-4 inline mr-1" />
                Percentage
              </button>
              <button
                onClick={() => setMode('amount')}
                className={`whitespace-nowrap flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  mode === 'amount'
                    ? 'bg-dd-saffron text-dd-navy'
                    : 'bg-gray-50 text-dd-text border border-dd-border hover:bg-gray-100'
                }`}
              >
                <DollarSign className="w-4 h-4 inline mr-1" />
                Amount
              </button>
            </div>

            {/* F/Number Value */}
            <div className="relative">
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={mode === 'percentage' ? 'Enter percentage (e.g., 10)' : 'Enter amount (e.g., 50)'}
                className="w-full px-3 py-2.5 bg-gray-50 border border-dd-border rounded-xl text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                min="0"
                max={mode === 'percentage' ? '100' : undefined}
                step="0.01"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-dd-muted">
                {mode === 'percentage' ? '%' : 'AED'}
              </span>
            </div>
          </div>

          {/* F/Text Reason */}
          <div>
            <label className="block text-sm text-dd-text font-medium mb-2">
              Reason <span className="text-dd-danger">*</span>
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Enter reason for discount..."
              className="w-full px-3 py-2 bg-gray-50 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
              rows={3}
            />
          </div>

          {/* Card/ApprovalGate */}
          {requiresApproval && (
            <div className="p-4 bg-dd-warning/10 border border-dd-warning/20 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-dd-warning/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-dd-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-dd-text font-medium mb-1">Manager approval required</div>
                  <div className="text-xs text-dd-muted mb-3">
                    This discount exceeds the allowed limit and requires manager authorization
                  </div>
                  <button
                    onClick={onRequestPIN}
                    className="px-4 py-2 bg-dd-warning text-white rounded-lg text-sm font-medium hover:bg-[#d97706] transition-colors whitespace-nowrap"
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
            Apply Discount
          </button>
        </div>
      </div>
    </div>
  );
}
